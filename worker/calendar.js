import { requireSession, hasGuestSession, deriveKey, timingSafeStringEqual } from '../lib/verify-session.js';
import { buildIcs } from '../lib/calendar-ics.js';
import { holidaysInRange } from '../lib/calendar-holidays.js';
import * as D from '../public/cal/dates.js';

const MAX_BODY_BYTES = 64 * 1024;

const VIRTUAL_BILLS = { id: 'virtual:bills', name: 'Bills', color: '#ffb84d', virtual: true, ownerOnly: true };
const VIRTUAL_HOLIDAYS = { id: 'virtual:holidays', name: 'Holidays', color: '#aa8cff', virtual: true };

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } });
}

// 'owner' (full access), 'guest' (shared calendars only) or null.
async function roleOf(request, env) {
  if (await requireSession(request, env)) return 'owner';
  if (await hasGuestSession(request, env)) return 'guest';
  return null;
}

async function callStore(env, path, body) {
  const stub = env.CALENDAR_STORE.get(env.CALENDAR_STORE.idFromName('main'));
  const res = await stub.fetch(`https://calendar.internal${path}`, { method: 'POST', body: JSON.stringify(body) });
  return { status: res.status, data: await res.json() };
}

/* ---------- virtual calendars ---------- */

async function billOccurrences(env, from, to) {
  if (!env.FINANCE_STORE) return [];
  const res = await env.FINANCE_STORE.get(env.FINANCE_STORE.idFromName('main')).fetch('https://finance.internal/list');
  const subs = (await res.json()).subscriptions || [];
  const out = [];
  for (let month = D.monthStart(from); month <= to; month = D.addMonths(month, 1)) {
    const { y, m } = D.parseDate(month);
    for (const sub of subs) {
      // A charge day that a short month lacks falls on that month's last day.
      const date = D.fmtDate({ y, m, d: Math.min(Number(sub.chargeDay), D.daysInMonth(y, m)) });
      if (date < from || date > to) continue;
      out.push({
        key: `bill:${sub.id}:${date}`, id: `bill:${sub.id}`, masterId: null, recurrenceId: null, isOverride: false,
        rrule: null, seriesStart: null, calendarId: VIRTUAL_BILLS.id, title: `${sub.name} · $${Number(sub.amount).toFixed(2)}`,
        location: '', description: 'Subscription charge, from your Finances page.', allDay: true, color: null, reminders: [],
        start: date, end: date, readOnly: true, virtual: true, link: '/finance'
      });
    }
  }
  return out;
}

function holidayOccurrences(from, to) {
  return holidaysInRange(from, to).map((h) => ({
    key: `hol:${h.date}:${h.title}`, id: `hol:${h.date}`, masterId: null, recurrenceId: null, isOverride: false,
    rrule: null, seriesStart: null, calendarId: VIRTUAL_HOLIDAYS.id, title: h.title, location: '', description: '',
    allDay: true, color: null, reminders: [], start: h.date, end: h.date, readOnly: true, virtual: true
  }));
}

/* ---------- feeds ---------- */

async function feedTokens(env) {
  if (!env.SESSION_SECRET) return { owner: null, shared: null };
  return {
    owner: await deriveKey(env.SESSION_SECRET, 'calendar-ics-owner-v1'),
    // Tied to the guest code, so changing it also retires her old feed link.
    shared: env.GUEST_PASSWORD ? await deriveKey(env.SESSION_SECRET, `calendar-ics-shared-v1|${env.GUEST_PASSWORD}`) : null
  };
}

function publicOrigin(request) {
  const u = new URL(request.url);
  return u.hostname === 'localhost' || u.hostname === '127.0.0.1' ? u.origin : `https://${u.host}`;
}

export async function handleIcsFeed(request, env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
  const match = /^\/ical\/([0-9a-f]{64})\.ics$/.exec(new URL(request.url).pathname);
  if (!match || !env.CALENDAR_STORE) return new Response('Not found', { status: 404 });

  const tokens = await feedTokens(env);
  // Both comparisons always run.
  const isOwner = tokens.owner ? await timingSafeStringEqual(match[1], tokens.owner) : false;
  const isShared = tokens.shared ? await timingSafeStringEqual(match[1], tokens.shared) : false;
  if (!isOwner && !isShared) return new Response('Not found', { status: 404 });

  const { data } = await callStore(env, '/ics', { role: isOwner ? 'owner' : 'guest' });
  const body = buildIcs({
    name: isOwner ? 'Cosmik Calendar' : 'Cosmik Shared Calendar',
    tz: data.tz,
    calendars: data.calendars,
    records: data.records
  });
  return new Response(request.method === 'HEAD' ? null : body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="cosmik.ics"',
      'Cache-Control': 'private, max-age=300',
      'X-Robots-Tag': 'noindex'
    }
  });
}

/* ---------- reminders ---------- */

function describeMinutes(minutes) {
  const plural = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'}`;
  if (minutes < 60) return plural(minutes, 'minute');
  if (minutes < 1440) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${plural(h, 'hour')} ${plural(m, 'minute')}` : plural(h, 'hour');
  }
  const d = Math.floor(minutes / 1440);
  const rest = minutes % 1440;
  return rest ? `${plural(d, 'day')} ${describeMinutes(rest)}` : plural(d, 'day');
}

export function formatReminder(r, tz, nowMs) {
  const today = D.todayIn(tz, nowMs);
  const date = r.start.slice(0, 10);
  const diff = D.diffDays(date, today);
  const day = diff === 0 ? 'today' : diff === 1 ? 'tomorrow' : D.formatDateLong(date);
  const extras = `${r.location ? ` @ ${r.location}` : ''}${r.calendar ? ` · ${r.calendar}` : ''}`;
  if (r.allDay) return `📅 **${r.title}** — ${day} (all day)${extras}`;
  const time = D.formatTime(D.splitLocal(r.start).minutes);
  const rel = r.offset > 0 ? ` (in ${describeMinutes(r.offset)})` : r.offset === 0 ? ' (starting now)' : ` (started ${describeMinutes(-r.offset)} ago)`;
  return `⏰ **${r.title}** — ${day} at ${time}${rel}${extras}`;
}

async function postToDiscord(env, text) {
  const res = await fetch(env.DISCORD_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // allowed_mentions stops an event title like "@everyone" from pinging anyone.
    body: JSON.stringify({ content: text.slice(0, 1900), allowed_mentions: { parse: [] } })
  });
  return res;
}

// Runs every minute from the cron trigger.
export async function runCalendarReminders(env) {
  if (!env.CALENDAR_STORE) return;
  const { data } = await callStore(env, '/reminders/due', { now: Date.now() });
  const due = (data.reminders || []).slice(0, 10);
  if (!due.length) return;

  const nowMs = Date.now();
  if (!env.DISCORD_WEBHOOK_URL) {
    await callStore(env, '/reminders/mark', { keys: [], status: { at: nowMs, ok: false, detail: 'No Discord webhook is set up, so reminders cannot be delivered.' } });
    return;
  }

  const sent = [];
  let failure = null;
  for (const r of due) {
    try {
      const res = await postToDiscord(env, formatReminder(r, data.tz, nowMs));
      if (res.ok) sent.push(r.key);
      else failure = `Discord answered HTTP ${res.status}`;
    } catch (err) {
      failure = `Could not reach Discord (${String(err).slice(0, 80)})`;
    }
  }
  await callStore(env, '/reminders/mark', {
    keys: sent,
    status: failure ? { at: nowMs, ok: false, detail: failure } : { at: nowMs, ok: true, detail: `Sent ${sent.length} reminder${sent.length === 1 ? '' : 's'}` }
  });
}

/* ---------- API ---------- */

async function readJson(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return { error: json({ error: 'bad_request', message: 'JSON expected' }, 415) };
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return { error: json({ error: 'too_large' }, 413) };
  try {
    const body = JSON.parse(text || '{}');
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('shape');
    return { body };
  } catch {
    return { error: json({ error: 'bad_request', message: 'Invalid JSON' }, 400) };
  }
}

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

export async function handleCalendarApi(request, env) {
  const role = await roleOf(request, env);
  if (!role) return json({ error: 'unauthorized' }, 401);
  if (!env.CALENDAR_STORE) return json({ error: 'not configured' }, 500);

  const url = new URL(request.url);
  const path = url.pathname.slice('/api/calendar'.length);
  const isGet = request.method === 'GET';
  const GET_ROUTES = new Set(['/bootstrap', '/events', '/search', '/feeds']);
  if (GET_ROUTES.has(path) ? !isGet : request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);

  const forward = async (storePath, payload) => {
    const { status, data } = await callStore(env, storePath, { ...payload, role });
    return json(data, status);
  };

  if (path === '/bootstrap') {
    const { status, data } = await callStore(env, '/bootstrap', { role });
    if (status !== 200) return json(data, status);
    const calendars = [...data.calendars, ...(role === 'owner' ? [VIRTUAL_BILLS] : []), VIRTUAL_HOLIDAYS];
    return json({
      role,
      calendars,
      tz: data.tz,
      effectiveTz: data.effectiveTz,
      now: data.now,
      reminders: role === 'owner' ? { webhookConfigured: Boolean(env.DISCORD_WEBHOOK_URL), last: data.reminderStatus } : null
    });
  }

  if (path === '/events') {
    const from = url.searchParams.get('from') || '';
    const to = url.searchParams.get('to') || '';
    const { status, data } = await callStore(env, '/events', { role, from, to });
    if (status !== 200) return json(data, status);
    const extra = [...holidayOccurrences(from, to), ...(role === 'owner' ? await billOccurrences(env, from, to) : [])];
    return json({ occurrences: [...data.occurrences, ...extra] });
  }

  if (path === '/search') return forward('/search', { q: (url.searchParams.get('q') || '').slice(0, 100) });

  if (path === '/feeds') {
    const tokens = await feedTokens(env);
    const origin = publicOrigin(request);
    return json({
      all: role === 'owner' && tokens.owner ? `${origin}/ical/${tokens.owner}.ics` : null,
      shared: tokens.shared ? `${origin}/ical/${tokens.shared}.ics` : null
    });
  }

  const parsed = await readJson(request);
  if (parsed.error) return parsed.error;
  const body = parsed.body;

  switch (path) {
    case '/event/create':
      return forward('/event/create', { fields: body.fields });
    case '/event/update':
      return forward('/event/update', pick(body, ['id', 'recurrenceId', 'scope', 'fields']));
    case '/event/delete':
      return forward('/event/delete', pick(body, ['id', 'recurrenceId', 'scope']));
    case '/undo':
      return forward('/undo', { token: body.token });
    case '/calendars/create':
      return forward('/calendars/create', pick(body, ['name', 'color', 'shared']));
    case '/calendars/update':
      return forward('/calendars/update', pick(body, ['id', 'name', 'color', 'shared']));
    case '/calendars/delete':
      return forward('/calendars/delete', pick(body, ['id']));
    case '/settings':
      return forward('/settings/tz', { tz: body.tz });
    case '/reminders/test': {
      if (role !== 'owner') return json({ error: 'forbidden' }, 403);
      if (!env.DISCORD_WEBHOOK_URL) return json({ ok: false, detail: 'No Discord webhook is set up.' });
      let detail;
      let ok = false;
      try {
        const res = await postToDiscord(env, '✅ Test reminder from your Cosmik calendar. If you can read this, reminders will reach you here.');
        ok = res.ok;
        detail = res.ok ? 'Sent. Check your Discord channel.' : `Discord answered HTTP ${res.status}.`;
      } catch (err) {
        detail = `Could not reach Discord (${String(err).slice(0, 80)}).`;
      }
      await callStore(env, '/reminders/mark', { keys: [], status: { at: Date.now(), ok, detail: ok ? 'Test message sent' : detail } });
      return json({ ok, detail });
    }
    default:
      return json({ error: 'not_found' }, 404);
  }
}
