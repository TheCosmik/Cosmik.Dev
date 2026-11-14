// Calendar date/time helpers shared by the Worker and the browser.
//
// Events use "floating" local times: a date is "YYYY-MM-DD", a timed value is
// "YYYY-MM-DDTHH:mm", and both mean wall-clock time in the calendar's time
// zone. All arithmetic here is on plain civil dates (days since 1970-01-01),
// never on JavaScript local-time Dates, so daylight-saving changes can't
// shift an event ("7 PM every Friday" stays 7 PM).

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DATETIME_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
const MS_DAY = 86400000;

export function isLeap(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

export function daysInMonth(y, m) {
  return [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
}

const pad = (n, w = 2) => String(n).padStart(w, '0');

export function isValidDate(str) {
  if (typeof str !== 'string') return false;
  const m = DATE_RE.exec(str);
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  return y >= 1900 && y <= 2200 && mo >= 1 && mo <= 12 && d >= 1 && d <= daysInMonth(y, mo);
}

export function isValidDateTime(str) {
  if (typeof str !== 'string') return false;
  const m = DATETIME_RE.exec(str);
  if (!m) return false;
  const h = Number(m[4]);
  const min = Number(m[5]);
  return isValidDate(str.slice(0, 10)) && h <= 23 && min <= 59;
}

export function parseDate(str) {
  const m = DATE_RE.exec(str);
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
}

export function fmtDate({ y, m, d }) {
  return `${pad(y, 4)}-${pad(m)}-${pad(d)}`;
}

export function toDays(str) {
  const { y, m, d } = parseDate(str);
  return Math.round(Date.UTC(y, m - 1, d) / MS_DAY);
}

export function fromDays(n) {
  const dt = new Date(n * MS_DAY);
  return fmtDate({ y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() });
}

export const addDays = (str, n) => fromDays(toDays(str) + n);
export const diffDays = (a, b) => toDays(a) - toDays(b);

// 0 = Sunday ... 6 = Saturday
export function dow(str) {
  return (((toDays(str) + 4) % 7) + 7) % 7;
}

export function startOfWeek(str, weekStart = 0) {
  return addDays(str, -((dow(str) - weekStart + 7) % 7));
}

export const monthStart = (str) => `${str.slice(0, 7)}-01`;

export function monthEnd(str) {
  const { y, m } = parseDate(str);
  return fmtDate({ y, m, d: daysInMonth(y, m) });
}

// Adds whole months, clamping the day ("Jan 31" + 1 month = "Feb 28").
export function addMonths(str, n) {
  const { y, m, d } = parseDate(str);
  const idx = y * 12 + (m - 1) + n;
  const ny = Math.floor(idx / 12);
  const nm = (idx % 12) + 1;
  return fmtDate({ y: ny, m: nm, d: Math.min(d, daysInMonth(ny, nm)) });
}

// The nth (1-4) or last (-1) given weekday of a month, as a date string.
export function nthWeekdayOfMonth(y, m, weekday, n) {
  if (n > 0) {
    const first = dow(fmtDate({ y, m, d: 1 }));
    return fmtDate({ y, m, d: 1 + ((weekday - first + 7) % 7) + (n - 1) * 7 });
  }
  const dim = daysInMonth(y, m);
  const last = dow(fmtDate({ y, m, d: dim }));
  return fmtDate({ y, m, d: dim - ((last - weekday + 7) % 7) });
}

/* ---------- date + time-of-day values ---------- */

export const splitLocal = (str) => (str.length > 10 ? { date: str.slice(0, 10), minutes: Number(str.slice(11, 13)) * 60 + Number(str.slice(14, 16)) } : { date: str, minutes: null });

export function joinLocal(date, minutes) {
  if (minutes == null) return date;
  return `${date}T${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

// Shifts a local value by whole days, keeping its time of day.
export const shiftLocal = (str, days) => (days ? addDays(str.slice(0, 10), days) + str.slice(10) : str);

// Minutes between two timed local values (end - start).
export function minutesBetween(startStr, endStr) {
  const a = splitLocal(startStr);
  const b = splitLocal(endStr);
  return diffDays(b.date, a.date) * 1440 + (b.minutes - a.minutes);
}

export function addMinutesLocal(str, minutes) {
  const { date, minutes: mins } = splitLocal(str);
  const total = mins + minutes;
  const dayShift = Math.floor(total / 1440);
  return joinLocal(addDays(date, dayShift), ((total % 1440) + 1440) % 1440);
}

/* ---------- time zones ---------- */

const formatters = new Map();
function zoneParts(ms, tz) {
  let f = formatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    formatters.set(tz, f);
  }
  const p = {};
  for (const part of f.formatToParts(new Date(ms))) p[part.type] = part.value;
  return { y: Number(p.year), m: Number(p.month), d: Number(p.day), h: Number(p.hour) % 24, min: Number(p.minute), s: Number(p.second) };
}

export function isValidTimeZone(tz) {
  if (typeof tz !== 'string' || !tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

// Offset (zone minus UTC) in ms at the given instant.
function offsetAt(ms, tz) {
  const p = zoneParts(ms, tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(ms / 1000) * 1000;
}

// The UTC instant (ms) at which the wall clock in `tz` reads date + minutes.
// Times skipped by a spring-forward resolve to just after the gap; repeated
// fall-back times resolve to the first occurrence.
export function localToUtcMs(date, minutes, tz) {
  const { y, m, d } = parseDate(date);
  const wall = Date.UTC(y, m - 1, d, 0, minutes || 0);
  // The zone's offset a day earlier and a day later bracket any transition
  // near this wall time; try both and keep whichever really produces it.
  const before = offsetAt(wall - MS_DAY, tz);
  const after = offsetAt(wall + MS_DAY, tz);
  const c1 = wall - before;
  const c2 = wall - after;
  const ok1 = offsetAt(c1, tz) === before;
  const ok2 = offsetAt(c2, tz) === after;
  if (ok1 && ok2) return Math.min(c1, c2); // repeated hour: the first one
  if (ok1) return c1;
  if (ok2) return c2;
  return c1; // skipped hour: lands just after the gap
}

export function utcMsToLocal(ms, tz) {
  const p = zoneParts(ms, tz);
  return { date: fmtDate({ y: p.y, m: p.m, d: p.d }), minutes: p.h * 60 + p.min };
}

export function todayIn(tz, nowMs = Date.now()) {
  return utcMsToLocal(nowMs, tz).date;
}

/* ---------- display ---------- */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const monthName = (m, short = false) => (short ? MONTHS[m - 1].slice(0, 3) : MONTHS[m - 1]);
export const dayName = (d, short = false) => (short ? DAYS[d].slice(0, 3) : DAYS[d]);

export function formatTime(minutes, hour12 = true) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!hour12) return `${pad(h)}:${pad(m)}`;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${pad(m)} ${suffix}` : `${h12} ${suffix}`;
}

export function formatDateLong(str) {
  const { y, m, d } = parseDate(str);
  return `${dayName(dow(str), true)}, ${monthName(m, true)} ${d}, ${y}`;
}
