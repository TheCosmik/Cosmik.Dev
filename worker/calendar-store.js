import { CalendarModel, CalError } from '../lib/calendar-model.js';
import { isValidTimeZone, todayIn } from '../public/cal/dates.js';

const SENT_TTL_MS = 3 * 24 * 3600 * 1000;
const CHUNK = 100; // storage writes are limited to 128 keys per call

// Holds every event, calendar and setting. The rules live in
// lib/calendar-model.js; this class only loads, saves and routes requests.
export class CalendarStore {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    state.blockConcurrencyWhile(async () => {
      const storage = state.storage;
      const [events, calendars, settings, sent, status] = await Promise.all([
        storage.list({ prefix: 'e:' }),
        storage.get('calendars'),
        storage.get('settings'),
        storage.list({ prefix: 'sent:' }),
        storage.get('reminderStatus')
      ]);
      this.model = new CalendarModel({ events: [...events.values()], calendars, settings });
      this.sent = new Map([...sent.entries()].map(([k, v]) => [k.slice(5), v]));
      this.reminderStatus = status || null;
    });
  }

  json(data, status = 200) {
    return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
  }

  async persist() {
    const ch = this.model.takeChanges();
    const storage = this.state.storage;
    const ops = [];
    for (let i = 0; i < ch.puts.length; i += CHUNK) {
      const batch = {};
      for (const rec of ch.puts.slice(i, i + CHUNK)) batch[`e:${rec.id}`] = rec;
      ops.push(storage.put(batch));
    }
    for (let i = 0; i < ch.dels.length; i += CHUNK) ops.push(storage.delete(ch.dels.slice(i, i + CHUNK).map((id) => `e:${id}`)));
    if (ch.calendars) ops.push(storage.put('calendars', ch.calendars));
    if (ch.settings) ops.push(storage.put('settings', ch.settings));
    await Promise.all(ops);
  }

  tz() {
    return this.model.settings.tz && isValidTimeZone(this.model.settings.tz) ? this.model.settings.tz : 'UTC';
  }

  async fetch(request) {
    const url = new URL(request.url);
    let body = {};
    if (request.method === 'POST') {
      try {
        body = await request.json();
      } catch {
        body = {};
      }
    }
    const actor = { role: body.role === 'owner' ? 'owner' : 'guest' };
    const m = this.model;

    try {
      switch (url.pathname) {
        case '/bootstrap':
          return this.json({
            calendars: m.visibleCalendars(actor),
            tz: m.settings.tz,
            effectiveTz: this.tz(),
            reminderStatus: actor.role === 'owner' ? this.reminderStatus : null,
            now: Date.now()
          });

        case '/events':
          return this.json({ occurrences: m.occurrences(body.from, body.to, actor) });

        case '/event/create': {
          const { result, undo } = m.createEvent(body.fields, actor);
          await this.persist();
          return this.json({ id: result.id, undo });
        }
        case '/event/update': {
          const { result, undo } = m.updateEvent(body, actor);
          await this.persist();
          return this.json({ id: result.id, undo });
        }
        case '/event/delete': {
          const { result, undo } = m.deleteEvent(body, actor);
          await this.persist();
          return this.json({ ...result, undo });
        }
        case '/undo': {
          m.undo(String(body.token || ''), actor);
          await this.persist();
          return this.json({ ok: true });
        }
        case '/search':
          return this.json({ results: m.search(body.q, actor, todayIn(this.tz())) });

        case '/calendars/create': {
          const cal = m.createCalendar(body, actor);
          await this.persist();
          return this.json(cal);
        }
        case '/calendars/update': {
          const cal = m.updateCalendar(body, actor);
          await this.persist();
          return this.json(cal);
        }
        case '/calendars/delete': {
          const { result } = m.deleteCalendar(body, actor);
          await this.persist();
          return this.json(result);
        }
        case '/settings/tz': {
          if (actor.role !== 'owner') throw new CalError('forbidden', 'Not allowed', 403);
          if (!isValidTimeZone(body.tz)) throw new CalError('bad_input', 'Unknown time zone');
          m.setTimeZone(body.tz);
          await this.persist();
          return this.json({ tz: body.tz });
        }

        case '/ics':
          return this.json({ records: m.recordsFor(actor), calendars: m.visibleCalendars(actor), tz: this.tz() });

        case '/reminders/due': {
          const now = Number(body.now) || Date.now();
          const due = m.dueReminders(now, this.tz(), new Set(this.sent.keys()));
          const calName = new Map(m.calendars.map((c) => [c.id, c.name]));
          return this.json({
            tz: this.tz(),
            reminders: due.map((d) => ({
              key: d.key,
              offset: d.offset,
              startMs: d.startMs,
              title: d.occurrence.title,
              location: d.occurrence.location,
              allDay: d.occurrence.allDay,
              start: d.occurrence.start,
              calendar: calName.get(d.occurrence.calendarId) || ''
            }))
          });
        }
        case '/reminders/mark': {
          const now = Date.now();
          const puts = {};
          for (const key of Array.isArray(body.keys) ? body.keys : []) {
            this.sent.set(String(key), now);
            puts[`sent:${key}`] = now;
          }
          const expired = [...this.sent.entries()].filter(([, at]) => at < now - SENT_TTL_MS).map(([k]) => k);
          for (const k of expired) this.sent.delete(k);
          if (body.status) {
            this.reminderStatus = body.status;
            puts.reminderStatus = body.status;
          }
          const keys = Object.keys(puts);
          for (let i = 0; i < keys.length; i += CHUNK) {
            const batch = {};
            for (const k of keys.slice(i, i + CHUNK)) batch[k] = puts[k];
            await this.state.storage.put(batch);
          }
          for (let i = 0; i < expired.length; i += CHUNK) await this.state.storage.delete(expired.slice(i, i + CHUNK).map((k) => `sent:${k}`));
          return this.json({ ok: true });
        }

        default:
          return new Response('not found', { status: 404 });
      }
    } catch (err) {
      if (err instanceof CalError) return this.json({ error: err.code, message: err.message }, err.status);
      console.error('calendar store error', err && err.stack ? err.stack : err);
      return this.json({ error: 'server_error', message: 'Something went wrong' }, 500);
    }
  }
}
