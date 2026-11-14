// The calendar's data model and rules, with no storage or network code so it
// can be tested on its own. The Durable Object (worker/calendar-store.js)
// persists whatever this reports as changed.
//
// Event records (all times are floating local times in the calendar's zone):
//   single / series master:
//     { id, calendarId, title, location, description, allDay, start, end,
//       color, reminders, rrule, exdates, createdBy, createdAt, updatedAt }
//   one edited occurrence of a series ("override"):
//     the same fields, plus masterId and recurrenceId (the date that
//     occurrence originally fell on), and no rrule.
// For all-day events `end` is the INCLUSIVE last date.

import * as D from '../public/cal/dates.js';

export const COLORS = ['#3fe066', '#ff78aa', '#6eaaff', '#ffb84d', '#aa8cff', '#ff5c45', '#3fd9d0', '#c8d95c'];

export const LIMITS = {
  events: 5000,
  calendars: 20,
  title: 200,
  location: 200,
  description: 5000,
  reminders: 5,
  maxReminderMinutes: 7 * 24 * 60,
  minReminderMinutes: -24 * 60,
  maxSpanDays: 400
};

const FREQS = new Set(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']);
const MONTHLY_MODES = new Set(['date', 'nth', 'lastnth', 'lastday']);
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first, matching RFC 5545's default week start
const COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const MAX_ITERATIONS = 20000;

export class CalError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

export const defaultCalendars = () => [
  { id: 'personal', name: 'Personal', color: COLORS[0], shared: false, builtin: true },
  { id: 'us', name: 'Us', color: COLORS[1], shared: true, builtin: true }
];

const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

/* ---------- input validation ---------- */

function cleanText(value, max, { multiline = false, required = false, label }) {
  let s = value == null ? '' : String(value);
  // eslint-disable-next-line no-control-regex
  s = s.replace(multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, '');
  s = s.trim();
  if (required && !s) throw new CalError('bad_input', `${label} is required`);
  if (s.length > max) throw new CalError('bad_input', `${label} is too long (max ${max})`);
  return s;
}

export function normalizeRrule(raw, startDate) {
  if (raw == null) return null;
  if (typeof raw !== 'object' || Array.isArray(raw)) throw new CalError('bad_rrule', 'Invalid repeat rule');
  if (!FREQS.has(raw.freq)) throw new CalError('bad_rrule', 'Invalid repeat frequency');

  const interval = raw.interval == null ? 1 : Number(raw.interval);
  if (!Number.isInteger(interval) || interval < 1 || interval > 99) throw new CalError('bad_rrule', 'Repeat interval must be 1-99');
  const out = { freq: raw.freq, interval };

  if (raw.freq === 'WEEKLY') {
    let by = Array.isArray(raw.byDay) ? raw.byDay.map(Number) : [D.dow(startDate)];
    if (!by.length) by = [D.dow(startDate)];
    if (by.some((d) => !Number.isInteger(d) || d < 0 || d > 6)) throw new CalError('bad_rrule', 'Invalid weekday');
    out.byDay = [...new Set(by)].sort((a, b) => WEEK_ORDER.indexOf(a) - WEEK_ORDER.indexOf(b));
  }

  if (raw.freq === 'MONTHLY') {
    const mode = raw.monthlyMode == null ? 'date' : raw.monthlyMode;
    if (!MONTHLY_MODES.has(mode)) throw new CalError('bad_rrule', 'Invalid monthly pattern');
    const { y, m, d } = D.parseDate(startDate);
    if (mode === 'nth' && d > 28) throw new CalError('bad_rrule', 'That day has no "nth weekday" pattern every month');
    if (mode === 'lastnth' && d + 7 <= D.daysInMonth(y, m)) throw new CalError('bad_rrule', 'This date is not the last of its weekday in the month');
    out.monthlyMode = mode;
  }

  const count = raw.count == null ? null : Number(raw.count);
  if (count !== null && (!Number.isInteger(count) || count < 1 || count > 999)) throw new CalError('bad_rrule', 'Repeat count must be 1-999');
  const until = raw.until == null ? null : raw.until;
  if (until !== null && (!D.isValidDate(until) || until < startDate)) throw new CalError('bad_rrule', 'The repeat end date must be on or after the start');
  if (count !== null && until !== null) throw new CalError('bad_rrule', 'Choose an end date or a count, not both');
  if (until !== null) out.until = until;
  if (count !== null) out.count = count;
  return out;
}

// Validates the editable fields of an event. Returns a normalized object.
export function normalizeFields(raw, calendars) {
  if (!raw || typeof raw !== 'object') throw new CalError('bad_input', 'Missing event');
  const title = cleanText(raw.title, LIMITS.title, { required: true, label: 'Title' });
  const location = cleanText(raw.location, LIMITS.location, { label: 'Location' });
  const description = cleanText(raw.description, LIMITS.description, { multiline: true, label: 'Description' });

  const calendarId = String(raw.calendarId || '');
  if (!calendars.some((c) => c.id === calendarId)) throw new CalError('bad_input', 'Unknown calendar');

  const allDay = Boolean(raw.allDay);
  let { start, end } = raw;
  if (allDay) {
    if (!D.isValidDate(start)) throw new CalError('bad_input', 'Invalid start date');
    if (end == null) end = start;
    if (!D.isValidDate(end)) throw new CalError('bad_input', 'Invalid end date');
    if (end < start) throw new CalError('bad_input', 'The end must not be before the start');
    if (D.diffDays(end, start) > LIMITS.maxSpanDays) throw new CalError('bad_input', 'That event is too long');
  } else {
    if (!D.isValidDateTime(start)) throw new CalError('bad_input', 'Invalid start time');
    if (end == null) end = start;
    if (!D.isValidDateTime(end)) throw new CalError('bad_input', 'Invalid end time');
    if (end < start) throw new CalError('bad_input', 'The end must not be before the start');
    if (D.diffDays(end.slice(0, 10), start.slice(0, 10)) > LIMITS.maxSpanDays) throw new CalError('bad_input', 'That event is too long');
  }

  let color = null;
  if (raw.color != null && raw.color !== '') {
    if (typeof raw.color !== 'string' || !COLOR_RE.test(raw.color)) throw new CalError('bad_input', 'Invalid color');
    color = raw.color.toLowerCase();
  }

  const remindersIn = raw.reminders == null ? [] : raw.reminders;
  if (!Array.isArray(remindersIn) || remindersIn.length > LIMITS.reminders) throw new CalError('bad_input', 'Too many reminders');
  const reminders = [...new Set(remindersIn.map(Number))];
  if (reminders.some((m) => !Number.isInteger(m) || m > LIMITS.maxReminderMinutes || m < LIMITS.minReminderMinutes)) {
    throw new CalError('bad_input', 'Invalid reminder time');
  }
  reminders.sort((a, b) => b - a);

  const startDate = start.slice(0, 10);
  let rrule = normalizeRrule(raw.rrule, startDate);

  // A weekly series starts on its first matching weekday.
  if (rrule && rrule.freq === 'WEEKLY' && !rrule.byDay.includes(D.dow(startDate))) {
    const shift = Math.min(...rrule.byDay.map((d) => (d - D.dow(startDate) + 7) % 7));
    start = D.shiftLocal(start, shift);
    end = D.shiftLocal(end, shift);
    if (rrule.until && rrule.until < start.slice(0, 10)) throw new CalError('bad_rrule', 'The repeat ends before the first occurrence');
  }

  return { calendarId, title, location, description, allDay, start, end, color, reminders, rrule };
}

/* ---------- expansion ---------- */

const startDateOf = (ev) => ev.start.slice(0, 10);

// Last date an event actually touches (a timed event ending at midnight does
// not occupy the following day).
export function effectiveEndDate(ev) {
  const sd = ev.start.slice(0, 10);
  const ed = ev.end.slice(0, 10);
  if (ev.allDay) return ed;
  return ev.end.slice(11) === '00:00' && ed > sd ? D.addDays(ed, -1) : ed;
}

const overlaps = (ev, from, to) => startDateOf(ev) <= to && effectiveEndDate(ev) >= from;

// Occurrence dates of a series in ascending order. `skipTo` only lets
// open-ended series jump close to the range being asked for.
function* seriesDates(master, skipTo) {
  const r = master.rrule;
  const startDate = startDateOf(master);
  const jump = r.count == null && skipTo > startDate ? skipTo : startDate;
  const { y: sy, m: sm, d: sd } = D.parseDate(startDate);
  const startDow = D.dow(startDate);

  if (r.freq === 'DAILY') {
    for (let k = Math.max(0, Math.floor(D.diffDays(jump, startDate) / r.interval)); ; k++) yield D.addDays(startDate, k * r.interval);
  } else if (r.freq === 'WEEKLY') {
    const weekStart = D.startOfWeek(startDate, 1);
    const w0 = Math.max(0, Math.floor(D.diffDays(jump, weekStart) / (7 * r.interval)) - 1);
    for (let w = w0; ; w++) {
      const base = D.addDays(weekStart, 7 * r.interval * w);
      for (const d of r.byDay) {
        const date = D.addDays(base, (d + 6) % 7);
        if (date >= startDate) yield date;
      }
    }
  } else if (r.freq === 'MONTHLY') {
    const jm = D.parseDate(jump);
    const monthsGone = (jm.y - sy) * 12 + (jm.m - sm);
    const nth = Math.ceil(sd / 7);
    for (let k = Math.max(0, Math.floor(monthsGone / r.interval) - 1); ; k++) {
      const idx = sy * 12 + (sm - 1) + k * r.interval;
      const y = Math.floor(idx / 12);
      const m = (idx % 12) + 1;
      let date = null;
      if (r.monthlyMode === 'date') date = sd <= D.daysInMonth(y, m) ? D.fmtDate({ y, m, d: sd }) : null;
      else if (r.monthlyMode === 'nth') date = D.nthWeekdayOfMonth(y, m, startDow, nth);
      else if (r.monthlyMode === 'lastnth') date = D.nthWeekdayOfMonth(y, m, startDow, -1);
      else date = D.fmtDate({ y, m, d: D.daysInMonth(y, m) });
      if (date && date >= startDate) yield date;
    }
  } else {
    const jy = D.parseDate(jump).y;
    for (let k = Math.max(0, Math.floor((jy - sy) / r.interval) - 1); ; k++) {
      const y = sy + k * r.interval;
      if (sm === 2 && sd === 29 && !D.isLeap(y)) {
        if (y > 2200) return;
        continue;
      }
      yield D.fmtDate({ y, m: sm, d: sd });
    }
  }
}

function occurrenceAt(master, date) {
  const start = master.start.slice(10) ? `${date}${master.start.slice(10)}` : date;
  if (master.allDay) return { start, end: D.addDays(date, D.diffDays(master.end, master.start.slice(0, 10))) };
  return { start, end: D.addMinutesLocal(start, D.minutesBetween(master.start, master.end)) };
}

// Every occurrence of a series that touches [from, to] (dates, inclusive).
export function expandMaster(master, from, to) {
  const spanDays = Math.max(0, D.diffDays(master.end.slice(0, 10), startDateOf(master)));
  const skipTo = D.addDays(from, -(spanDays + 1));
  const out = [];
  let count = 0;
  let guard = 0;
  for (const date of seriesDates(master, skipTo)) {
    if (++guard > MAX_ITERATIONS) break;
    const r = master.rrule;
    if (r.until && date > r.until) break;
    if (r.count != null && ++count > r.count) break;
    if (date > to) break;
    const occ = occurrenceAt(master, date);
    if (overlaps({ ...master, ...occ }, from, to)) out.push({ recurrenceId: date, ...occ });
  }
  return out;
}

const occurrenceFields = (ev) => ({
  calendarId: ev.calendarId,
  title: ev.title,
  location: ev.location,
  description: ev.description,
  allDay: ev.allDay,
  color: ev.color,
  reminders: ev.reminders,
  createdBy: ev.createdBy
});

// All occurrences (singles, series occurrences, edited occurrences) touching
// [from, to]. `events` is any iterable of event records.
export function expandAll(events, from, to) {
  const list = [...events];
  const byId = new Map(list.map((e) => [e.id, e]));
  const overridden = new Map();
  for (const e of list) {
    if (!e.masterId) continue;
    if (!overridden.has(e.masterId)) overridden.set(e.masterId, new Set());
    overridden.get(e.masterId).add(e.recurrenceId);
  }

  const out = [];
  for (const e of list) {
    if (e.masterId) {
      const master = byId.get(e.masterId);
      if (!master || !overlaps(e, from, to)) continue;
      out.push({
        key: `${master.id}@${e.recurrenceId}`,
        id: e.id,
        masterId: master.id,
        recurrenceId: e.recurrenceId,
        isOverride: true,
        rrule: master.rrule,
        seriesStart: master.start,
        ...occurrenceFields(e),
        start: e.start,
        end: e.end
      });
    } else if (e.rrule) {
      const skip = new Set(e.exdates || []);
      const edited = overridden.get(e.id);
      for (const o of expandMaster(e, from, to)) {
        if (skip.has(o.recurrenceId) || (edited && edited.has(o.recurrenceId))) continue;
        out.push({
          key: `${e.id}@${o.recurrenceId}`,
          id: e.id,
          masterId: e.id,
          recurrenceId: o.recurrenceId,
          isOverride: false,
          rrule: e.rrule,
          seriesStart: e.start,
          ...occurrenceFields(e),
          start: o.start,
          end: o.end
        });
      }
    } else if (overlaps(e, from, to)) {
      out.push({
        key: e.id,
        id: e.id,
        masterId: null,
        recurrenceId: null,
        isOverride: false,
        rrule: null,
        seriesStart: null,
        ...occurrenceFields(e),
        start: e.start,
        end: e.end
      });
    }
  }
  return out.sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : a.key < b.key ? -1 : 1));
}

/* ---------- the model ---------- */

const sameRule = (a, b) => {
  const strip = (r) => (r ? { ...r, until: undefined, count: undefined } : null);
  return JSON.stringify(strip(a)) === JSON.stringify(strip(b));
};

export class CalendarModel {
  constructor({ events = [], calendars = null, settings = null } = {}) {
    this.events = new Map(events.map((e) => [e.id, e]));
    this.calendars = calendars && calendars.length ? calendars : defaultCalendars();
    this.settings = { tz: null, ...(settings || {}) };
    this.changed = new Set();
    this.calendarsChanged = false;
    this.settingsChanged = false;
    this._before = new Map();
    this._undo = new Map();
  }

  /* -- change tracking and undo -- */

  _touch(id) {
    if (!this._before.has(id)) this._before.set(id, clone(this.events.get(id)) || null);
    this.changed.add(id);
  }

  _put(record) {
    this._touch(record.id);
    this.events.set(record.id, record);
    return record;
  }

  _remove(id) {
    if (!this.events.has(id)) return;
    this._touch(id);
    this.events.delete(id);
  }

  // Wraps a mutation: returns { result, undo } where `undo` is a token that
  // restores everything the mutation touched.
  _run(fn) {
    this._before = new Map();
    const priorChanged = new Set(this.changed);
    let result;
    try {
      result = fn();
    } catch (err) {
      // A failed operation must not leave half of its changes behind.
      for (const [id, rec] of this._before) {
        if (rec) this.events.set(id, rec);
        else this.events.delete(id);
      }
      this.changed = priorChanged;
      this._before = new Map();
      throw err;
    }
    const before = [...this._before.entries()];
    this._before = new Map();
    let undo = null;
    if (before.length) {
      undo = crypto.randomUUID();
      this._undo.set(undo, { before, at: Date.now() });
      if (this._undo.size > 30) this._undo.delete(this._undo.keys().next().value);
    }
    return { result, undo };
  }

  undo(token, actor) {
    const snap = this._undo.get(token);
    if (!snap) throw new CalError('gone', 'That can no longer be undone', 410);
    for (const [id, rec] of snap.before) {
      const now = this.events.get(id);
      if (now) this._assertCalendar(actor, now.calendarId);
      if (rec) this._assertCalendar(actor, rec.calendarId);
    }
    this._undo.delete(token);
    for (const [id, rec] of snap.before) {
      this.changed.add(id);
      if (rec) this.events.set(id, rec);
      else this.events.delete(id);
    }
    return { ok: true };
  }

  takeChanges() {
    const puts = [];
    const dels = [];
    for (const id of this.changed) {
      if (this.events.has(id)) puts.push(this.events.get(id));
      else dels.push(id);
    }
    const out = { puts, dels, calendars: this.calendarsChanged ? this.calendars : null, settings: this.settingsChanged ? this.settings : null };
    this.changed = new Set();
    this.calendarsChanged = false;
    this.settingsChanged = false;
    return out;
  }

  /* -- access rules -- */

  _calendar(id) {
    const cal = this.calendars.find((c) => c.id === id);
    if (!cal) throw new CalError('no_calendar', 'Unknown calendar', 404);
    return cal;
  }

  _assertCalendar(actor, calendarId) {
    const cal = this._calendar(calendarId);
    if (actor.role !== 'owner' && !cal.shared) throw new CalError('forbidden', 'Not allowed', 403);
    return cal;
  }

  visibleCalendars(actor) {
    return this.calendars.filter((c) => actor.role === 'owner' || c.shared);
  }

  /* -- reading -- */

  occurrences(from, to, actor) {
    if (!D.isValidDate(from) || !D.isValidDate(to) || to < from) throw new CalError('bad_input', 'Invalid date range');
    if (D.diffDays(to, from) > 800) throw new CalError('bad_input', 'That range is too large');
    const allowed = new Set(this.visibleCalendars(actor).map((c) => c.id));
    return expandAll(this.events.values(), from, to).filter((o) => allowed.has(o.calendarId));
  }

  search(query, actor, today, limit = 40) {
    const norm = (s) => String(s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const tokens = norm(query).split(/\s+/).filter(Boolean).slice(0, 6);
    if (!tokens.length) return [];
    const allowed = new Set(this.visibleCalendars(actor).map((c) => c.id));
    const byId = new Map([...this.events.values()].map((e) => [e.id, e]));
    const hits = [];
    for (const e of this.events.values()) {
      if (!allowed.has(e.calendarId)) continue;
      if (e.masterId && !byId.has(e.masterId)) continue;
      const hay = norm(`${e.title} ${e.location} ${e.description}`);
      if (!tokens.every((t) => hay.includes(t))) continue;
      let start = e.start;
      let recurrenceId = e.recurrenceId || null;
      if (e.rrule) {
        const next = expandMaster(e, today, D.addDays(today, 800)).find((o) => !(e.exdates || []).includes(o.recurrenceId));
        if (next) {
          start = next.start;
          recurrenceId = next.recurrenceId;
        }
      }
      hits.push({
        key: e.rrule || e.masterId ? `${e.masterId || e.id}@${recurrenceId}` : e.id,
        id: e.masterId || e.id,
        calendarId: e.calendarId,
        title: e.title,
        location: e.location,
        allDay: e.allDay,
        start,
        recurrenceId,
        recurring: Boolean(e.rrule || e.masterId)
      });
    }
    // Upcoming first, then most recent past.
    hits.sort((a, b) => {
      const af = a.start.slice(0, 10) >= today;
      const bf = b.start.slice(0, 10) >= today;
      if (af !== bf) return af ? -1 : 1;
      return af ? (a.start < b.start ? -1 : 1) : a.start < b.start ? 1 : -1;
    });
    const seen = new Set();
    return hits.filter((h) => (seen.has(h.key) ? false : seen.add(h.key))).slice(0, limit);
  }

  /* -- writing events -- */

  _meta(actor, extra = {}) {
    const now = Date.now();
    return { createdBy: actor.role === 'owner' ? 'owner' : 'guest', createdAt: now, updatedAt: now, ...extra };
  }

  _countEvents() {
    return this.events.size;
  }

  createEvent(input, actor) {
    const fields = normalizeFields(input, this.calendars);
    this._assertCalendar(actor, fields.calendarId);
    if (this._countEvents() >= LIMITS.events) throw new CalError('limit', 'The calendar is full', 409);
    return this._run(() =>
      this._put({ id: crypto.randomUUID(), ...fields, exdates: [], ...this._meta(actor) })
    );
  }

  _override(masterId, recurrenceId) {
    for (const e of this.events.values()) if (e.masterId === masterId && e.recurrenceId === recurrenceId) return e;
    return null;
  }

  _overridesOf(masterId) {
    return [...this.events.values()].filter((e) => e.masterId === masterId);
  }

  _requireMaster(id) {
    const ev = this.events.get(id);
    if (!ev || ev.masterId) throw new CalError('not_found', 'Event not found', 404);
    return ev;
  }

  // Is `date` really one of the series' occurrences?
  _isOccurrence(master, date) {
    return expandMaster(master, date, date).some((o) => o.recurrenceId === date);
  }

  updateEvent({ id, recurrenceId = null, scope = 'all', fields: input }, actor) {
    const ev = this._requireMaster(id);
    this._assertCalendar(actor, ev.calendarId);
    const fields = normalizeFields(input, this.calendars);
    this._assertCalendar(actor, fields.calendarId);
    if (!['this', 'following', 'all'].includes(scope)) throw new CalError('bad_input', 'Invalid scope');

    return this._run(() => {
      // Plain (non-repeating) event.
      if (!ev.rrule) {
        return this._put({ ...ev, ...fields, exdates: [], updatedAt: Date.now() });
      }

      const first = startDateOf(ev);
      const date = recurrenceId || first;
      if (!D.isValidDate(date) || !this._isOccurrence(ev, date)) throw new CalError('not_found', 'That occurrence does not exist', 404);

      if (scope === 'this') {
        const existing = this._override(ev.id, date);
        // Editing an occurrence brings it back if it had been deleted: an
        // occurrence is never both deleted and edited.
        if ((ev.exdates || []).includes(date)) {
          this._put({ ...ev, exdates: ev.exdates.filter((d) => d !== date), updatedAt: Date.now() });
        }
        const record = {
          id: existing ? existing.id : crypto.randomUUID(),
          ...fields,
          rrule: null,
          exdates: [],
          masterId: ev.id,
          recurrenceId: date,
          createdBy: ev.createdBy,
          createdAt: existing ? existing.createdAt : Date.now(),
          updatedAt: Date.now()
        };
        return this._put(record);
      }

      if (scope === 'following' && date > first) return this._splitSeries(ev, date, fields, actor);
      return this._updateWholeSeries(ev, date, fields);
    });
  }

  // Applies edits to every occurrence. The edited occurrence's new date/time
  // is turned into a shift of the whole series.
  _updateWholeSeries(master, date, fields) {
    const oldStartDate = startDateOf(master);
    const dayDelta = D.diffDays(fields.start.slice(0, 10), date);
    const newStartDate = D.addDays(oldStartDate, dayDelta);
    const startMinutes = fields.allDay ? null : D.splitLocal(fields.start).minutes;
    const newStart = D.joinLocal(newStartDate, startMinutes);
    const newEnd = fields.allDay
      ? D.addDays(newStartDate, D.diffDays(fields.end, fields.start))
      : D.addMinutesLocal(newStart, D.minutesBetween(fields.start, fields.end));

    // Re-normalize against the shifted start so weekday rules stay consistent.
    const merged = normalizeFields({ ...fields, start: newStart, end: newEnd }, this.calendars);
    const patternChanged = dayDelta !== 0 || !sameRule(merged.rrule, master.rrule) || merged.start.slice(0, 10) !== newStartDate;

    if (!merged.rrule) {
      for (const o of this._overridesOf(master.id)) this._remove(o.id);
      return this._put({ ...master, ...merged, exdates: [], updatedAt: Date.now() });
    }
    if (patternChanged) for (const o of this._overridesOf(master.id)) this._remove(o.id);
    return this._put({
      ...master,
      ...merged,
      exdates: patternChanged ? [] : master.exdates || [],
      updatedAt: Date.now()
    });
  }

  // "This and following": the old series ends the day before, and a new
  // series begins at the edited occurrence.
  _splitSeries(master, date, fields) {
    const before = expandMaster(master, startDateOf(master), D.addDays(date, -1)).length;
    const oldRule = master.rrule;
    const dayDelta = D.diffDays(fields.start.slice(0, 10), date);
    const samePattern = sameRule(fields.rrule, oldRule) && dayDelta === 0;

    // If only the pattern is unchanged (not the end), the new series inherits
    // the old end, with a count reduced by the occurrences already passed.
    const endChanged = (fields.rrule && fields.rrule.until) !== oldRule.until || ((fields.rrule && fields.rrule.count) ?? null) !== (oldRule.count ?? null);
    let newRule = fields.rrule;
    if (newRule && sameRule(newRule, oldRule) && dayDelta === 0 && !endChanged) {
      newRule = { ...newRule };
      delete newRule.until;
      delete newRule.count;
      if (oldRule.until) newRule.until = oldRule.until;
      if (oldRule.count != null) newRule.count = oldRule.count - before;
      if (newRule.count != null && newRule.count < 1) throw new CalError('not_found', 'That occurrence does not exist', 404);
    }

    const movedOverrides = samePattern ? this._overridesOf(master.id).filter((o) => o.recurrenceId > date) : [];
    for (const o of this._overridesOf(master.id)) if (o.recurrenceId >= date) this._remove(o.id);

    const oldExdates = master.exdates || [];
    const keptRule = { ...oldRule, until: D.addDays(date, -1) };
    delete keptRule.count;
    this._put({ ...master, rrule: keptRule, exdates: oldExdates.filter((d) => d < date), updatedAt: Date.now() });

    const created = this._put({
      id: crypto.randomUUID(),
      ...fields,
      rrule: newRule,
      exdates: samePattern ? oldExdates.filter((d) => d > date) : [],
      createdBy: master.createdBy,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    // A rule that ended up not repeating at all becomes a plain event.
    if (!created.rrule) created.exdates = [];
    for (const o of movedOverrides) this._put({ ...o, masterId: created.id });
    return created;
  }

  deleteEvent({ id, recurrenceId = null, scope = 'all' }, actor) {
    const ev = this._requireMaster(id);
    this._assertCalendar(actor, ev.calendarId);
    if (!['this', 'following', 'all'].includes(scope)) throw new CalError('bad_input', 'Invalid scope');

    return this._run(() => {
      if (!ev.rrule) {
        this._remove(ev.id);
        return { deleted: 1 };
      }
      const first = startDateOf(ev);
      const date = recurrenceId || first;
      if (!D.isValidDate(date) || !this._isOccurrence(ev, date)) throw new CalError('not_found', 'That occurrence does not exist', 404);

      if (scope === 'all' || (scope === 'following' && date <= first)) {
        for (const o of this._overridesOf(ev.id)) this._remove(o.id);
        this._remove(ev.id);
        return { deleted: 'all' };
      }
      if (scope === 'this') {
        const o = this._override(ev.id, date);
        if (o) this._remove(o.id);
        const ex = new Set(ev.exdates || []);
        ex.add(date);
        this._put({ ...ev, exdates: [...ex].sort(), updatedAt: Date.now() });
        return { deleted: 'this' };
      }
      // following
      for (const o of this._overridesOf(ev.id)) if (o.recurrenceId >= date) this._remove(o.id);
      const rule = { ...ev.rrule, until: D.addDays(date, -1) };
      delete rule.count;
      this._put({ ...ev, rrule: rule, exdates: (ev.exdates || []).filter((d) => d < date), updatedAt: Date.now() });
      return { deleted: 'following' };
    });
  }

  /* -- calendars -- */

  createCalendar({ name, color, shared }, actor) {
    if (actor.role !== 'owner') throw new CalError('forbidden', 'Not allowed', 403);
    if (this.calendars.length >= LIMITS.calendars) throw new CalError('limit', 'Too many calendars', 409);
    const clean = cleanText(name, 40, { required: true, label: 'Name' });
    if (!COLOR_RE.test(String(color))) throw new CalError('bad_input', 'Invalid color');
    const cal = { id: `c_${crypto.randomUUID().slice(0, 8)}`, name: clean, color: String(color).toLowerCase(), shared: Boolean(shared), builtin: false };
    this.calendars = [...this.calendars, cal];
    this.calendarsChanged = true;
    return cal;
  }

  updateCalendar({ id, name, color, shared }, actor) {
    if (actor.role !== 'owner') throw new CalError('forbidden', 'Not allowed', 403);
    const cal = this._calendar(id);
    const next = { ...cal };
    if (name !== undefined) next.name = cleanText(name, 40, { required: true, label: 'Name' });
    if (color !== undefined) {
      if (!COLOR_RE.test(String(color))) throw new CalError('bad_input', 'Invalid color');
      next.color = String(color).toLowerCase();
    }
    if (shared !== undefined) next.shared = Boolean(shared);
    this.calendars = this.calendars.map((c) => (c.id === id ? next : c));
    this.calendarsChanged = true;
    return next;
  }

  // Deletes a calendar and its events. Occurrences edited into this calendar
  // from a series elsewhere are removed from that series.
  deleteCalendar({ id }, actor) {
    if (actor.role !== 'owner') throw new CalError('forbidden', 'Not allowed', 403);
    const cal = this._calendar(id);
    if (cal.builtin) throw new CalError('bad_input', 'The built-in calendars cannot be deleted');
    return this._run(() => {
      let removed = 0;
      const doomed = new Set([...this.events.values()].filter((e) => !e.masterId && e.calendarId === id).map((e) => e.id));
      for (const e of [...this.events.values()]) {
        if (e.masterId && doomed.has(e.masterId)) {
          this._remove(e.id);
        } else if (e.masterId && e.calendarId === id) {
          const master = this.events.get(e.masterId);
          this._remove(e.id);
          if (master) this._put({ ...master, exdates: [...new Set([...(master.exdates || []), e.recurrenceId])].sort() });
          removed++;
        }
      }
      for (const eid of doomed) {
        this._remove(eid);
        removed++;
      }
      this.calendars = this.calendars.filter((c) => c.id !== id);
      this.calendarsChanged = true;
      return { removed };
    });
  }

  setTimeZone(tz) {
    this.settings = { ...this.settings, tz };
    this.settingsChanged = true;
  }

  /* -- exports and reminders -- */

  // Raw records visible to `actor`, for building an .ics feed.
  recordsFor(actor) {
    const allowed = new Set(this.visibleCalendars(actor).map((c) => c.id));
    const ids = new Set([...this.events.values()].filter((e) => !e.masterId && allowed.has(e.calendarId)).map((e) => e.id));
    return [...this.events.values()].filter((e) => (e.masterId ? ids.has(e.masterId) && allowed.has(e.calendarId) : ids.has(e.id)));
  }

  // Reminders that should fire now. `sent` is a Set of already-sent keys.
  dueReminders(nowMs, tz, sent, graceMs = 15 * 60000) {
    const today = D.todayIn(tz, nowMs);
    const occs = expandAll(this.events.values(), D.addDays(today, -1), D.addDays(today, LIMITS.maxReminderMinutes / 1440 + 1));
    const due = [];
    for (const o of occs) {
      if (!o.reminders || !o.reminders.length) continue;
      const startMs = D.localToUtcMs(o.start.slice(0, 10), o.allDay ? 0 : D.splitLocal(o.start).minutes, tz);
      for (const offset of o.reminders) {
        const at = startMs - offset * 60000;
        const key = `${o.key}|${o.start}|${offset}`;
        if (at <= nowMs && at > nowMs - graceMs && !sent.has(key)) due.push({ key, at, offset, startMs, occurrence: o });
      }
    }
    return due;
  }
}
