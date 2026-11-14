// "Dinner with Sam friday 7pm for 2 hours every week" -> an event.
// Recognized pieces are removed from the text; what remains is the title.
import * as D from './dates.js';

const DAY_WORDS = { sun: 0, sunday: 0, mon: 1, monday: 1, tue: 2, tues: 2, tuesday: 2, wed: 3, weds: 3, wednesday: 3, thu: 4, thur: 4, thurs: 4, thursday: 4, fri: 5, friday: 5, sat: 6, saturday: 6 };
const DAY_RE = 'sun(?:day)?|mon(?:day)?|tue(?:s|sday)?|wed(?:s|nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?';
const MONTH_WORDS = { jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4, may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12 };
const MONTH_RE = 'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';

export function parseQuickAdd(input, { today, nowMinutes = 12 * 60, defaultMinutes = 60 } = {}) {
  let text = ` ${String(input || '')} `;
  if (!text.trim()) return null;

  // Removes the first match of a pattern and returns its capture groups.
  const take = (re, accept) => {
    const m = re.exec(text);
    if (!m || (accept && !accept(m))) return null;
    text = `${text.slice(0, m.index)} ${text.slice(m.index + m[0].length)}`;
    return m;
  };

  let rrule = null;
  let date = null;
  let startMin = null;
  let endMin = null;
  let durationMin = null;
  let allDay = false;
  let tonight = false;
  let weekdayWord = false;

  /* repeat */
  let m;
  if ((m = take(/\bevery\s+weekday\b/i))) rrule = { freq: 'WEEKLY', interval: 1, byDay: [1, 2, 3, 4, 5] };
  else if ((m = take(new RegExp(`\\bevery\\s+((?:(?:${DAY_RE})(?:\\s*(?:,|and|&)\\s*)?)+)\\b`, 'i')))) {
    const days = [...m[1].toLowerCase().matchAll(new RegExp(DAY_RE, 'g'))].map((x) => DAY_WORDS[x[0]]).filter((x) => x !== undefined);
    rrule = { freq: 'WEEKLY', interval: 1, byDay: [...new Set(days)] };
    date = nextWeekday(today, rrule.byDay);
  } else if ((m = take(/\bevery\s+(other\s+|\d+\s+)?(day|week|month|year)s?\b/i))) {
    const word = (m[1] || '').trim().toLowerCase();
    const interval = word === 'other' ? 2 : word ? Number(word) : 1;
    rrule = { freq: { day: 'DAILY', week: 'WEEKLY', month: 'MONTHLY', year: 'YEARLY' }[m[2].toLowerCase()], interval: Math.min(Math.max(interval, 1), 99) };
  } else if ((m = take(/\b(daily|weekly|monthly|yearly|annually)\b/i))) {
    rrule = { freq: { daily: 'DAILY', weekly: 'WEEKLY', monthly: 'MONTHLY', yearly: 'YEARLY', annually: 'YEARLY' }[m[1].toLowerCase()], interval: 1 };
  }

  /* duration: "for 2 hours" */
  if ((m = take(/\bfor\s+(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|m|days?|weeks?)\b/i))) {
    const n = Number(m[1]);
    const unit = m[2].toLowerCase();
    durationMin = Math.round(unit.startsWith('d') ? n * 1440 : unit.startsWith('w') ? n * 10080 : unit.startsWith('h') ? n * 60 : n);
    if (durationMin >= 1440) allDay = true; // "for 3 days" is a multi-day event
  }

  /* all day */
  if (take(/\ball[\s-]?day\b/i)) allDay = true;

  /* time range: "2-3pm", "10am to 2pm", "from 2 to 3:30 pm" */
  const clock = (h, min, mer) => {
    let hour = Number(h);
    if (mer) {
      mer = mer.toLowerCase();
      if (hour === 12) hour = mer === 'am' ? 0 : 12;
      else if (mer === 'pm') hour += 12;
    }
    return hour * 60 + Number(min || 0);
  };
  if ((m = take(/\b(?:from\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:-|–|—|to|until|till)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i))) {
    const endMer = m[6];
    const startMer = m[3] || (Number(m[1]) <= Number(m[4]) || Number(m[1]) === 12 ? endMer : endMer.toLowerCase() === 'pm' ? 'am' : 'pm');
    startMin = clock(m[1], m[2], startMer);
    endMin = clock(m[4], m[5], endMer);
    if (endMin <= startMin) endMin += 1440; // "10pm - 2am" runs overnight
  } else if ((m = take(/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i))) {
    startMin = clock(m[1], m[2], m[3]);
  } else if ((m = take(/\bat\s+(\d{1,2})(?::(\d{2}))?\b/i)) || (m = take(/\b(\d{1,2}):(\d{2})\b/))) {
    let hour = Number(m[1]);
    const hasAt = /^\s*at/i.test(m[0]);
    // "at 7" means 7 PM; "at 9" means 9 AM; "19:30" is taken literally.
    if (hasAt && !m[2] && hour >= 1 && hour <= 7) hour += 12;
    else if (hasAt && m[2] && hour >= 1 && hour <= 7) hour += 12;
    startMin = hour * 60 + Number(m[2] || 0);
  } else if (take(/\bnoon\b/i)) startMin = 12 * 60;
  else if (take(/\bmidnight\b/i)) startMin = 0;
  if (startMin != null && (startMin < 0 || startMin >= 1440)) startMin = null;

  /* date */
  const today0 = today;
  if (take(/\btonight\b/i)) {
    date = today0;
    tonight = true;
  } else if (take(/\btoday\b/i)) date = today0;
  else if (take(/\btomorrow\b/i)) date = D.addDays(today0, 1);
  else if ((m = take(/\bin\s+(\d+)\s*(days?|weeks?|months?)\b/i))) {
    const n = Number(m[1]);
    const unit = m[2].toLowerCase();
    date = unit.startsWith('day') ? D.addDays(today0, n) : unit.startsWith('week') ? D.addDays(today0, 7 * n) : D.addMonths(today0, n);
  } else if (take(/\bnext\s+week\b/i)) date = D.addDays(today0, 7);
  else if (take(/\bnext\s+month\b/i)) date = D.addMonths(today0, 1);
  else if ((m = take(new RegExp(`\\b(?:on\\s+)?(next\\s+|this\\s+)?(${DAY_RE})\\b`, 'i')))) {
    const target = DAY_WORDS[m[2].toLowerCase()];
    const next = /^next/i.test(m[1] || '');
    let ahead = (target - D.dow(today0) + 7) % 7;
    if (next && ahead === 0) ahead = 7;
    date = D.addDays(today0, ahead);
    weekdayWord = !next && !(m[1] || '').trim();
  } else if ((m = take(new RegExp(`\\b(?:on\\s+)?(${MONTH_RE})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?\\b`, 'i'), (x) => monthDay(x[1], x[2], x[3], today0)))) {
    date = monthDay(m[1], m[2], m[3], today0);
  } else if ((m = take(new RegExp(`\\b(?:on\\s+)?(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${MONTH_RE})\\b(?:,?\\s*(\\d{4}))?`, 'i'), (x) => monthDay(x[2], x[1], x[3], today0)))) {
    date = monthDay(m[2], m[1], m[3], today0);
  } else if ((m = take(/\b(?:on\s+)?(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/, (x) => numericDate(x, today0)))) {
    date = numericDate(m, today0);
  }

  // Loose connecting words left behind by the pieces above.
  let title = text
    .replace(/\b(on|at|from|for|every|starting|each)\b\s*$/i, ' ')
    .replace(/^\s*\b(on|at|from)\b/i, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s,.;:-]+|[\s,.;:-]+$/g, '')
    .replace(/\b(on|at|from|for)\s*$/i, '')
    .trim();
  title = title.replace(/\s{2,}/g, ' ');
  if (!title) title = 'New event';

  if (tonight && startMin == null) startMin = 19 * 60;
  if (rrule && rrule.freq === 'WEEKLY' && rrule.byDay && !date) date = nextWeekday(today0, rrule.byDay);

  // Pick the day when only a time was given.
  if (!date) {
    date = startMin != null && startMin <= nowMinutes ? D.addDays(today0, 1) : today0;
    if (startMin == null) allDay = true;
  }
  if (startMin == null) allDay = true;
  // "saturday 11am" said on Saturday afternoon means next Saturday.
  if (weekdayWord && date === today0 && startMin != null && startMin <= nowMinutes) date = D.addDays(date, 7);
  if (rrule && rrule.freq === 'WEEKLY' && !rrule.byDay) rrule.byDay = [D.dow(date)];
  if (rrule && rrule.freq === 'WEEKLY' && rrule.byDay && !rrule.byDay.includes(D.dow(date))) date = nextWeekday(date, rrule.byDay);

  if (allDay) {
    const span = durationMin && durationMin >= 1440 ? Math.floor(durationMin / 1440) - 1 : 0;
    return { title, allDay: true, start: date, end: D.addDays(date, span), rrule, startMinutes: null };
  }
  const length = endMin != null ? endMin - startMin : durationMin || defaultMinutes;
  const start = D.joinLocal(date, startMin);
  return { title, allDay: false, start, end: D.addMinutesLocal(start, length), rrule, startMinutes: startMin };
}

function nextWeekday(from, days) {
  for (let i = 0; i < 7; i++) {
    const d = D.addDays(from, i);
    if (days.includes(D.dow(d))) return d;
  }
  return from;
}

const monthDay = (word, day, year, today) => resolveMonthDay(MONTH_WORDS[String(word).toLowerCase().replace(/\.$/, '')], Number(day), year && Number(year), today);
const numericDate = (m, today) => resolveMonthDay(Number(m[1]), Number(m[2]), m[3] ? (m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])) : null, today);

// A month/day without a year means the next time it comes around.
function resolveMonthDay(month, day, year, today) {
  if (!month || month < 1 || month > 12 || !day || day < 1) return null;
  const y0 = year || D.parseDate(today).y;
  const make = (y) => (day <= D.daysInMonth(y, month) ? D.fmtDate({ y, m: month, d: day }) : null);
  let date = make(y0);
  if (!year && date && date < today) date = make(y0 + 1);
  return date;
}
