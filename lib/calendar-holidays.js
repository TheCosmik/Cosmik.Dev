// US holidays, computed from the rules that define them (no outside service).
// Dates are the day each holiday actually falls on; a holiday that lands on a
// weekend is not shifted to the observed weekday.

import * as D from '../public/cal/dates.js';

// Gregorian Easter Sunday (the "anonymous" computus).
export function easter(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return D.fmtDate({ y: year, m: month, d: day });
}

export function holidaysForYear(y) {
  const fixed = (m, d, title) => ({ date: D.fmtDate({ y, m, d }), title });
  const nth = (m, weekday, n, title) => ({ date: D.nthWeekdayOfMonth(y, m, weekday, n), title });
  return [
    fixed(1, 1, "New Year's Day"),
    nth(1, 1, 3, 'Martin Luther King Jr. Day'),
    fixed(2, 14, "Valentine's Day"),
    nth(2, 1, 3, "Presidents' Day"),
    fixed(3, 17, "St. Patrick's Day"),
    { date: easter(y), title: 'Easter Sunday' },
    nth(5, 0, 2, "Mother's Day"),
    nth(5, 1, -1, 'Memorial Day'),
    nth(6, 0, 3, "Father's Day"),
    fixed(6, 19, 'Juneteenth'),
    fixed(7, 4, 'Independence Day'),
    nth(9, 1, 1, 'Labor Day'),
    nth(10, 1, 2, "Columbus Day / Indigenous Peoples' Day"),
    fixed(10, 31, 'Halloween'),
    fixed(11, 11, 'Veterans Day'),
    nth(11, 4, 4, 'Thanksgiving'),
    fixed(12, 24, 'Christmas Eve'),
    fixed(12, 25, 'Christmas Day'),
    fixed(12, 31, "New Year's Eve")
  ];
}

export function holidaysInRange(from, to) {
  const out = [];
  for (let y = D.parseDate(from).y; y <= D.parseDate(to).y; y++) {
    for (const h of holidaysForYear(y)) if (h.date >= from && h.date <= to) out.push(h);
  }
  return out.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
