// Builds an iCalendar (.ics) feed that Google, Apple and Outlook calendars can
// subscribe to. Repeating events are exported as real recurrence rules (with
// exceptions and edited occurrences) so the phone shows exactly what the site
// does, including reminders.

import * as D from '../public/cal/dates.js';

const CRLF = '\r\n';
const DOW_CODES = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

// Zones with a fixed daylight-saving rule we can describe exactly.
const US_ZONES = {
  'America/New_York': { std: ['-0500', 'EST'], dst: ['-0400', 'EDT'] },
  'America/Chicago': { std: ['-0600', 'CST'], dst: ['-0500', 'CDT'] },
  'America/Denver': { std: ['-0700', 'MST'], dst: ['-0600', 'MDT'] },
  'America/Los_Angeles': { std: ['-0800', 'PST'], dst: ['-0700', 'PDT'] },
  'America/Anchorage': { std: ['-0900', 'AKST'], dst: ['-0800', 'AKDT'] },
  'America/Phoenix': { std: ['-0700', 'MST'], dst: null },
  'Pacific/Honolulu': { std: ['-1000', 'HST'], dst: null }
};

function vtimezone(tz) {
  const z = US_ZONES[tz];
  if (!z) return [];
  const lines = ['BEGIN:VTIMEZONE', `TZID:${tz}`];
  if (z.dst) {
    lines.push(
      'BEGIN:DAYLIGHT', `TZOFFSETFROM:${z.std[0]}`, `TZOFFSETTO:${z.dst[0]}`, `TZNAME:${z.dst[1]}`,
      'DTSTART:19700308T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'END:DAYLIGHT',
      'BEGIN:STANDARD', `TZOFFSETFROM:${z.dst[0]}`, `TZOFFSETTO:${z.std[0]}`, `TZNAME:${z.std[1]}`,
      'DTSTART:19701101T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'END:STANDARD'
    );
  } else {
    lines.push('BEGIN:STANDARD', `TZOFFSETFROM:${z.std[0]}`, `TZOFFSETTO:${z.std[0]}`, `TZNAME:${z.std[1]}`, 'DTSTART:19700101T000000', 'END:STANDARD');
  }
  lines.push('END:VTIMEZONE');
  return lines;
}

export function escapeText(value) {
  return String(value ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

// Lines longer than 75 bytes are folded; never split inside a character.
export function foldLine(line) {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const parts = [];
  let current = '';
  let bytes = 0;
  let limit = 75;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    if (bytes + size > limit) {
      parts.push(current);
      current = '';
      bytes = 0;
      limit = 74;
    }
    current += ch;
    bytes += size;
  }
  parts.push(current);
  return parts.join(`${CRLF} `);
}

const compact = (date) => date.replace(/-/g, '');
const compactLocal = (local) => `${compact(local.slice(0, 10))}T${local.slice(11, 13)}${local.slice(14, 16)}00`;

function utcStamp(ms) {
  const d = new Date(ms);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}T${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}Z`;
}

function duration(minutes) {
  const abs = Math.abs(minutes);
  const days = Math.floor(abs / 1440);
  const hours = Math.floor((abs % 1440) / 60);
  const mins = abs % 60;
  let out = 'P';
  if (days) out += `${days}D`;
  if (hours || mins || !days) out += `T${hours ? `${hours}H` : ''}${mins || (!hours && !days) ? `${mins}M` : ''}`;
  return (minutes > 0 ? '-' : '') + out;
}

function dateProp(name, value, allDay, tz, extra = '') {
  if (allDay) return `${name}${extra};VALUE=DATE:${compact(value.slice(0, 10))}`;
  return `${name}${extra};TZID=${tz}:${compactLocal(value)}`;
}

function rrule(ev, tz) {
  const r = ev.rrule;
  const parts = [`FREQ=${r.freq}`];
  if (r.interval > 1) parts.push(`INTERVAL=${r.interval}`);
  const start = ev.start.slice(0, 10);
  const { d } = D.parseDate(start);
  if (r.freq === 'WEEKLY') {
    parts.push(`BYDAY=${r.byDay.map((x) => DOW_CODES[x]).join(',')}`, 'WKST=MO');
  } else if (r.freq === 'MONTHLY') {
    if (r.monthlyMode === 'date') parts.push(`BYMONTHDAY=${d}`);
    else if (r.monthlyMode === 'nth') parts.push(`BYDAY=${Math.ceil(d / 7)}${DOW_CODES[D.dow(start)]}`);
    else if (r.monthlyMode === 'lastnth') parts.push(`BYDAY=-1${DOW_CODES[D.dow(start)]}`);
    else parts.push('BYMONTHDAY=-1');
  }
  if (r.count != null) parts.push(`COUNT=${r.count}`);
  else if (r.until) {
    // UNTIL is a date for all-day series, otherwise a UTC instant.
    parts.push(`UNTIL=${ev.allDay ? compact(r.until) : utcStamp(D.localToUtcMs(r.until, 23 * 60 + 59, tz) + 59000)}`);
  }
  return `RRULE:${parts.join(';')}`;
}

function alarm(minutes, title) {
  return ['BEGIN:VALARM', `TRIGGER:${duration(minutes)}`, 'ACTION:DISPLAY', `DESCRIPTION:${escapeText(title)}`, 'END:VALARM'];
}

function vevent(ev, ctx) {
  const { tz, calById, byId, stamp } = ctx;
  const isOverride = Boolean(ev.masterId);
  const master = isOverride ? byId.get(ev.masterId) : ev;
  const lines = ['BEGIN:VEVENT', `UID:${master.id}@cosmik.dev`, `DTSTAMP:${stamp}`];
  if (ev.updatedAt) lines.push(`LAST-MODIFIED:${utcStamp(ev.updatedAt)}`);
  if (isOverride) {
    // RECURRENCE-ID names the occurrence this one replaces, in the master's own format.
    const originalStart = master.allDay ? ev.recurrenceId : `${ev.recurrenceId}${master.start.slice(10)}`;
    lines.push(dateProp('RECURRENCE-ID', originalStart, master.allDay, tz));
  }
  lines.push(dateProp('DTSTART', ev.start, ev.allDay, tz));
  if (ev.allDay) lines.push(`DTEND;VALUE=DATE:${compact(D.addDays(ev.end, 1))}`);
  else lines.push(dateProp('DTEND', ev.end, false, tz));

  lines.push(`SUMMARY:${escapeText(ev.title)}`);
  if (ev.location) lines.push(`LOCATION:${escapeText(ev.location)}`);
  if (ev.description) lines.push(`DESCRIPTION:${escapeText(ev.description)}`);
  const cal = calById.get(ev.calendarId);
  if (cal) lines.push(`CATEGORIES:${escapeText(cal.name)}`);
  if (!isOverride && ev.rrule) {
    lines.push(rrule(ev, tz));
    const ex = (ev.exdates || []).slice().sort();
    if (ex.length) {
      if (ev.allDay) lines.push(`EXDATE;VALUE=DATE:${ex.map(compact).join(',')}`);
      else lines.push(`EXDATE;TZID=${tz}:${ex.map((d) => compactLocal(`${d}${ev.start.slice(10)}`)).join(',')}`);
    }
  }
  for (const m of ev.reminders || []) lines.push(...alarm(m, ev.title));
  lines.push('END:VEVENT');
  return lines;
}

export function buildIcs({ name, tz, calendars, records, now = Date.now() }) {
  const calById = new Map(calendars.map((c) => [c.id, c]));
  const byId = new Map(records.map((r) => [r.id, r]));
  const ctx = { tz, calById, byId, stamp: utcStamp(now) };
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cosmik//Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(name)}`,
    `X-WR-TIMEZONE:${tz}`,
    'REFRESH-INTERVAL;VALUE=DURATION:PT1H',
    'X-PUBLISHED-TTL:PT1H',
    ...vtimezone(tz)
  ];
  // Masters first so every override's master precedes it.
  const ordered = [...records].sort((a, b) => Number(Boolean(a.masterId)) - Number(Boolean(b.masterId)));
  for (const ev of ordered) {
    if (ev.masterId && !byId.has(ev.masterId)) continue;
    lines.push(...vevent(ev, ctx));
  }
  lines.push('END:VCALENDAR');
  return lines.map(foldLine).join(CRLF) + CRLF;
}
