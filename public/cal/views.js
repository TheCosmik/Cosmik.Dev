// Renders the calendar views. Each function draws into a container and calls
// the handlers in `ctx.on` for everything the user does; it never talks to the
// server itself.
import * as D from './dates.js';
import { h, clear, hexToRgb } from './util.js';
import { assignLanes, layoutColumns, snap } from './layout.js';

export const HOUR_H = 48;
const DRAG_START_PX = 5;
const MAX_MONTH_LANES = 4;

/* ---------- shared helpers ---------- */

export function colorOf(o, ctx) {
  const cal = ctx.calById.get(o.calendarId);
  return hexToRgb(o.color || (cal && cal.color));
}

// First and last date an occurrence touches (a timed event ending at exactly
// midnight does not touch the next day).
export function span(o) {
  const s = o.start.slice(0, 10);
  const ed = o.end.slice(0, 10);
  const e = !o.allDay && o.end.slice(11) === '00:00' && ed > s ? D.addDays(ed, -1) : ed;
  return { s, e };
}

// Month view draws anything that crosses midnight as a bar across the days.
export const isBlock = (o) => o.allDay || span(o).s !== span(o).e;

// Week/day views only pull events out of the hourly grid when they are
// all-day or last a full day or more; an overnight shift stays in the grid.
export const isAllDayLane = (o) => o.allDay || D.minutesBetween(o.start, o.end) >= 1440;

function timeLabel(o, ctx) {
  return o.allDay ? '' : D.formatTime(D.splitLocal(o.start).minutes, ctx.prefs.hour12).replace(' AM', 'a').replace(' PM', 'p');
}

export function visibleDays(weekStart, showWeekends) {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const date = D.addDays(weekStart, i);
    const dow = D.dow(date);
    if (!showWeekends && (dow === 0 || dow === 6)) continue;
    out.push(date);
  }
  return out;
}

const dowShort = (date) => D.dayName(D.dow(date), true);

function barContent(o, ctx) {
  const parts = [];
  if (!isBlock(o)) parts.push(h('span', { class: 'dot' }), h('span', { class: 't' }, timeLabel(o, ctx)));
  parts.push(h('span', { class: 'txt' }, `${o.rrule || o.masterId ? '↻ ' : ''}${o.title}`));
  return parts;
}

// Pointer helpers: drag only with a mouse or pen. Touch uses taps.
const isMouse = (e) => (e.pointerType === 'mouse' || e.pointerType === 'pen') && e.button === 0;

function cellAt(root, x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.classList && el.classList.contains('cal-cell') && root.contains(el)) return el;
  }
  return null;
}

/* ---------- month ---------- */

export function renderMonth(root, ctx, occs) {
  clear(root);
  const { anchor, prefs, today, narrow } = ctx;
  const first = D.monthStart(anchor);
  const gridStart = D.startOfWeek(first, prefs.weekStart);
  const lastWeek = D.startOfWeek(D.monthEnd(anchor), prefs.weekStart);
  const sample = visibleDays(gridStart, prefs.showWeekends);
  const maxLanes = narrow ? 0 : MAX_MONTH_LANES;

  const month = h('div', { class: 'cal-month', style: { '--cols': sample.length } });
  month.append(h('div', { class: 'cal-dow-row' }, sample.map((d) => h('div', { class: 'cal-dow' }, narrow ? dowShort(d).slice(0, 1) : dowShort(d)))));

  for (let ws = gridStart; ws <= lastWeek; ws = D.addDays(ws, 7)) {
    const cols = visibleDays(ws, prefs.showWeekends);
    const week = h('div', { class: 'cal-week', style: { '--lanes': maxLanes } });

    // events touching this week -> bars
    const items = [];
    for (const o of occs) {
      const { s, e } = span(o);
      let startCol = cols.findIndex((d) => d >= s);
      let endCol = -1;
      cols.forEach((d, i) => {
        if (d <= e) endCol = i;
      });
      if (startCol === -1 || endCol === -1 || endCol < startCol || s > cols[cols.length - 1] || e < cols[0]) continue;
      items.push({
        occ: o,
        startCol,
        endCol,
        cutLeft: s < cols[startCol],
        cutRight: e > cols[endCol],
        order: isBlock(o) ? 0 : 1 + D.splitLocal(o.start).minutes / 1440
      });
    }
    assignLanes(items);

    const hidden = new Array(cols.length).fill(0);
    cols.forEach((date, c) => {
      const dayEvents = items.filter((it) => it.startCol <= c && c <= it.endCol);
      const cell = h(
        'div',
        {
          class: ['cal-cell', D.monthStart(date) !== first ? 'other' : '', date === today ? 'today' : '', date === ctx.selected ? 'selected' : ''].filter(Boolean).join(' '),
          dataset: { date },
          style: { gridColumn: String(c + 1) }
        },
        h(
          'button',
          { class: 'cal-daynum', type: 'button', 'aria-label': D.formatDateLong(date), onclick: (ev) => { ev.stopPropagation(); ctx.on.dayNumber(date); } },
          date.slice(8) === '01' ? `${D.monthName(Number(date.slice(5, 7)), true)} ${Number(date.slice(8))}` : String(Number(date.slice(8)))
        ),
        narrow ? h('span', { class: 'cal-dots' }, [...new Set(dayEvents.map((it) => colorOf(it.occ, ctx)))].slice(0, 4).map((rgb) => h('i', { style: { '--c': rgb } }))) : null
      );
      week.append(cell);
      dayEvents.forEach((it) => {
        if (it.lane >= maxLanes) hidden[c]++;
      });
    });

    if (!narrow) {
      for (const it of items) {
        if (it.lane >= maxLanes) continue;
        const o = it.occ;
        const bar = h(
          'button',
          {
            type: 'button',
            class: ['cal-bar', isBlock(o) ? 'block' : '', it.cutLeft ? 'cut-left' : '', it.cutRight ? 'cut-right' : ''].filter(Boolean).join(' '),
            dataset: { key: o.key },
            title: o.title,
            style: { gridColumn: `${it.startCol + 1} / ${it.endCol + 2}`, gridRow: String(it.lane + 2), '--c': colorOf(o, ctx) }
          },
          barContent(o, ctx)
        );
        bar.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (ctx.consumeClick()) return;
          ctx.on.open(o, bar);
        });
        week.append(bar);
      }
      hidden.forEach((n, c) => {
        if (!n) return;
        const more = h('button', { type: 'button', class: 'cal-more', style: { gridColumn: String(c + 1), gridRow: String(maxLanes + 2) } }, `+${n} more`);
        more.addEventListener('click', (ev) => {
          ev.stopPropagation();
          ctx.on.dayNumber(cols[c]);
        });
        week.append(more);
      });
    }
    month.append(week);
  }
  root.append(month);
  attachMonthPointer(root, month, ctx, occs);
}

function attachMonthPointer(root, month, ctx, occs) {
  month.addEventListener('pointerdown', (down) => {
    if (!isMouse(down) || ctx.narrow) return;
    const bar = down.target.closest('.cal-bar');
    const cell0 = cellAt(month, down.clientX, down.clientY);
    if (!cell0) return;
    if (down.target.closest('.cal-daynum') || down.target.closest('.cal-more')) return;

    const occ = bar ? occs.find((o) => o.key === bar.dataset.key) : null;
    if (bar && (!occ || occ.readOnly)) return;
    const originDate = cell0.dataset.date;
    let dragging = false;
    let targetDate = originDate;

    const mark = () => {
      month.querySelectorAll('.drop-target, .in-selection').forEach((el) => el.classList.remove('drop-target', 'in-selection'));
      if (!dragging) return;
      if (occ) {
        const cell = month.querySelector(`.cal-cell[data-date="${targetDate}"]`);
        if (cell) cell.classList.add('drop-target');
      } else {
        const [a, b] = originDate <= targetDate ? [originDate, targetDate] : [targetDate, originDate];
        month.querySelectorAll('.cal-cell').forEach((el) => {
          if (el.dataset.date >= a && el.dataset.date <= b) el.classList.add('in-selection');
        });
      }
    };

    const move = (ev) => {
      if (!dragging && Math.hypot(ev.clientX - down.clientX, ev.clientY - down.clientY) < DRAG_START_PX) return;
      dragging = true;
      const cell = cellAt(month, ev.clientX, ev.clientY);
      if (cell) targetDate = cell.dataset.date;
      if (bar) bar.classList.add('is-ghost');
      document.body.style.cursor = occ ? 'grabbing' : 'crosshair';
      mark();
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', cancel);
      document.body.style.cursor = '';
      month.querySelectorAll('.drop-target, .in-selection').forEach((el) => el.classList.remove('drop-target', 'in-selection'));
      if (bar) bar.classList.remove('is-ghost');
      ctx.swallowNextClick();
      if (occ) {
        if (dragging && targetDate !== originDate) ctx.on.moveDays(occ, D.diffDays(targetDate, originDate));
        else if (!dragging) ctx.on.open(occ, bar);
      } else if (dragging && targetDate !== originDate) {
        const [a, b] = originDate <= targetDate ? [originDate, targetDate] : [targetDate, originDate];
        ctx.on.createRange({ allDay: true, start: a, end: b });
      } else {
        ctx.on.createDay(originDate);
      }
    };
    const cancel = () => {
      dragging = false;
      targetDate = originDate;
      up();
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', cancel);
  });

  // touch / keyboard: tapping a day selects it (phones) or starts a new event
  month.addEventListener('click', (ev) => {
    if (ctx.consumeClick()) return;
    const cell = ev.target.closest('.cal-cell');
    if (!cell || ev.target.closest('.cal-bar') || ev.target.closest('.cal-more')) return;
    if (ctx.narrow) ctx.on.selectDay(cell.dataset.date);
    else ctx.on.createDay(cell.dataset.date);
  });
}

// The list of events under the month grid on narrow screens.
export function renderDayList(root, ctx, occs, date) {
  clear(root);
  const dayEvents = occs.filter((o) => {
    const { s, e } = span(o);
    return s <= date && e >= date;
  }).sort((a, b) => (a.allDay === b.allDay ? (a.start < b.start ? -1 : 1) : a.allDay ? -1 : 1));
  root.append(
    h(
      'div',
      { class: 'cal-daylist-head' },
      h('span', null, D.formatDateLong(date)),
      h('button', { type: 'button', class: 'cal-btn', onclick: () => ctx.on.createDay(date) }, '+ Add')
    )
  );
  if (!dayEvents.length) root.append(h('div', { class: 'cal-empty-note' }, 'Nothing planned.'));
  for (const o of dayEvents) root.append(eventRow(o, ctx, date));
}

function eventRow(o, ctx, forDate) {
  const { s, e } = span(o);
  let when = 'All day';
  if (!o.allDay) {
    const st = D.splitLocal(o.start).minutes;
    when = forDate && forDate > s ? 'Continues' : D.formatTime(st, ctx.prefs.hour12);
    if (forDate && forDate === e && e > s) when = `Until ${D.formatTime(D.splitLocal(o.end).minutes, ctx.prefs.hour12)}`;
  }
  const cal = ctx.calById.get(o.calendarId);
  const row = h(
    'button',
    { type: 'button', class: 'cal-row', style: { '--c': colorOf(o, ctx) } },
    h('span', { class: 'when' }, when),
    h('span', { class: 'what' }, h('strong', null, `${o.rrule || o.masterId ? '↻ ' : ''}${o.title}`), h('span', null, [o.location, cal && cal.name].filter(Boolean).join(' · ')))
  );
  row.addEventListener('click', () => ctx.on.open(o, row));
  return row;
}

/* ---------- week / day time grid ---------- */

export function renderTimeGrid(root, ctx, occs, dates) {
  clear(root);
  const { today, prefs } = ctx;
  const n = dates.length;
  const grid = h('div', { class: 'cal-time', style: { '--cols': n, '--hour': `${HOUR_H}px` } });

  /* header */
  const head = h('div', { class: 'cal-time-head' }, h('div'));
  for (const date of dates) {
    head.append(
      h(
        'div',
        { class: `cal-col-head${date === today ? ' today' : ''}` },
        h('span', { class: 'dow' }, dowShort(date)),
        h('button', { type: 'button', 'aria-label': D.formatDateLong(date), onclick: () => ctx.on.dayNumber(date) }, String(Number(date.slice(8))))
      )
    );
  }

  /* all-day / multi-day lane */
  const items = [];
  for (const o of occs) {
    if (!isAllDayLane(o)) continue;
    const { s, e } = span(o);
    const startCol = dates.findIndex((d) => d >= s);
    let endCol = -1;
    dates.forEach((d, i) => {
      if (d <= e) endCol = i;
    });
    if (startCol === -1 || endCol === -1 || endCol < startCol || s > dates[n - 1] || e < dates[0]) continue;
    items.push({ occ: o, startCol, endCol, cutLeft: s < dates[startCol], cutRight: e > dates[endCol], order: o.allDay ? 0 : 1 });
  }
  assignLanes(items);
  const lanes = items.length ? Math.max(...items.map((i) => i.lane)) + 1 : 1;
  const alldayGrid = h('div', { class: 'cal-allday-grid', style: { gridTemplateRows: `repeat(${lanes}, 24px)` } });
  dates.forEach((date, c) => alldayGrid.append(h('div', { class: 'cal-allday-cell', dataset: { date }, style: { gridColumn: String(c + 1) } })));
  for (const it of items) {
    const o = it.occ;
    const bar = h(
      'button',
      {
        type: 'button',
        class: ['cal-bar', 'block', it.cutLeft ? 'cut-left' : '', it.cutRight ? 'cut-right' : ''].filter(Boolean).join(' '),
        title: o.title,
        style: { gridColumn: `${it.startCol + 1} / ${it.endCol + 2}`, gridRow: String(it.lane + 1), '--c': colorOf(o, ctx) }
      },
      barContent(o, ctx)
    );
    bar.addEventListener('click', () => ctx.on.open(o, bar));
    alldayGrid.append(bar);
  }
  alldayGrid.addEventListener('click', (ev) => {
    const cell = ev.target.closest('.cal-allday-cell');
    if (cell && !ev.target.closest('.cal-bar')) ctx.on.createRange({ allDay: true, start: cell.dataset.date, end: cell.dataset.date });
  });
  const allday = h('div', { class: 'cal-allday' }, h('div', { class: 'cal-allday-label' }, 'all-day'), alldayGrid);
  grid.append(h('div', { class: 'cal-time-sticky' }, head, allday));

  /* hour gutter + day columns */
  const hours = h('div', { class: 'cal-hours', style: { height: `${24 * HOUR_H}px` } });
  for (let hr = 1; hr < 24; hr++) hours.append(h('div', { class: 'cal-hour-label', style: { top: `${hr * HOUR_H}px` } }, D.formatTime(hr * 60, prefs.hour12)));
  const body = h('div', { class: 'cal-time-body' }, hours);

  const cols = [];
  for (const date of dates) {
    const col = h('div', { class: `cal-col${date === today ? ' today' : ''}`, dataset: { date } });
    cols.push(col);
    body.append(col);

    const segs = [];
    for (const o of occs) {
      if (isAllDayLane(o)) continue;
      const { s, e } = span(o);
      if (date < s || date > e) continue;
      const startMin = date === s ? D.splitLocal(o.start).minutes : 0;
      const endMin = date === e ? (o.end.slice(0, 10) === date ? D.splitLocal(o.end).minutes : 1440) : 1440;
      segs.push({ occ: o, startMin, endMin: Math.max(endMin, startMin), isEnd: date === o.end.slice(0, 10) || (date === e && o.end.slice(11) === '00:00') });
    }
    for (const { item, col: c, cols: total } of layoutColumns(segs)) {
      const o = item.occ;
      const height = Math.max(((item.endMin - item.startMin) / 60) * HOUR_H - 1, 18);
      const showTime = height >= 34;
      const el = h(
        'button',
        {
          type: 'button',
          class: 'cal-event',
          dataset: { key: o.key },
          style: {
            top: `${(item.startMin / 60) * HOUR_H}px`,
            height: `${height}px`,
            ...placement(c, total),
            '--c': colorOf(o, ctx)
          }
        },
        h('span', { class: 'ev-title' }, `${o.rrule || o.masterId ? '↻ ' : ''}${o.title}`),
        showTime ? h('span', { class: 'ev-meta' }, `${D.formatTime(D.splitLocal(o.start).minutes, prefs.hour12)} – ${D.formatTime(D.splitLocal(o.end).minutes, prefs.hour12)}`) : null,
        height >= 62 && o.location ? h('span', { class: 'ev-meta' }, o.location) : null,
        !o.readOnly && item.isEnd ? h('span', { class: 'cal-resize', dataset: { resize: '1' } }) : null
      );
      el._seg = { date, startMin: item.startMin, endMin: item.endMin, occ: o };
      col.append(el);
    }
  }

  /* now line */
  const todayCol = cols.find((c) => c.dataset.date === today);
  if (todayCol) {
    const line = h('div', { class: 'cal-now' });
    const place = () => {
      if (!line.isConnected) return clearInterval(timer);
      line.style.top = `${(ctx.nowMinutes() / 60) * HOUR_H}px`;
    };
    const timer = setInterval(place, 30000);
    todayCol.append(line);
    place();
  }

  grid.append(body);
  root.append(grid);
  attachTimePointer(grid, body, cols, ctx, occs);
  return grid;
}

// One or two overlapping events share the width; three or more cascade, each
// shifted right of the one before, so titles stay readable.
function placement(col, total) {
  if (total <= 2) return { left: `calc(${(col / total) * 100}% + 1px)`, width: `calc(${100 / total}% - 3px)`, zIndex: '2' };
  const shift = 34 / (total - 1);
  return { left: `calc(${col * shift}% + 1px)`, width: `calc(66% - 3px)`, zIndex: String(2 + col) };
}

export function scrollTimeGrid(grid, ctx, dates) {
  const showsToday = dates.includes(ctx.today);
  const minutes = showsToday ? Math.max(0, ctx.nowMinutes() - 120) : 7 * 60;
  grid.scrollTop = (minutes / 60) * HOUR_H;
}

function attachTimePointer(grid, body, cols, ctx, occs) {
  const colAt = (x) => {
    let best = cols[0];
    for (const col of cols) {
      const r = col.getBoundingClientRect();
      if (x >= r.left) best = col;
    }
    return best;
  };
  const minutesAt = (col, y) => ((y - col.getBoundingClientRect().top) / HOUR_H) * 60;
  const toLocal = (date, minutes) => (minutes >= 1440 ? D.joinLocal(D.addDays(date, 1), minutes - 1440) : D.joinLocal(date, minutes));
  const label = (a, b) => `${D.formatTime(a % 1440, ctx.prefs.hour12)} – ${D.formatTime(b % 1440 === 0 && b > 0 ? 0 : b % 1440, ctx.prefs.hour12)}`;

  body.addEventListener('pointerdown', (down) => {
    if (!isMouse(down)) return;
    const evEl = down.target.closest('.cal-event');
    const handle = down.target.closest('.cal-resize');
    const col0 = evEl ? evEl.parentElement : down.target.closest('.cal-col');
    if (!col0) return;

    /* ----- empty space: drag to create ----- */
    if (!evEl) {
      const date = col0.dataset.date;
      const anchorMin = snap(Math.floor(minutesAt(col0, down.clientY) / 15) * 15, 15);
      let dragging = false;
      let box = null;
      let curMin = anchorMin;
      const move = (ev) => {
        if (!dragging && Math.hypot(ev.clientX - down.clientX, ev.clientY - down.clientY) < DRAG_START_PX) return;
        if (!dragging) {
          dragging = true;
          box = h('div', { class: 'cal-selecting' });
          col0.append(box);
        }
        curMin = Math.min(1440, Math.max(0, snap(minutesAt(col0, ev.clientY), 15)));
        const a = Math.min(anchorMin, curMin);
        const b = Math.max(anchorMin, curMin, a + 15);
        box.style.top = `${(a / 60) * HOUR_H}px`;
        box.style.height = `${((b - a) / 60) * HOUR_H}px`;
        box.textContent = label(a, b);
      };
      const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        if (box) box.remove();
        ctx.swallowNextClick();
        if (dragging) {
          const a = Math.min(anchorMin, curMin);
          const b = Math.max(anchorMin, curMin, a + 15);
          ctx.on.createRange({ allDay: false, start: toLocal(date, a), end: toLocal(date, b) });
        } else {
          const start = Math.min(1380, Math.floor(anchorMin / 30) * 30);
          ctx.on.createRange({ allDay: false, start: toLocal(date, start), end: toLocal(date, start + ctx.prefs.defaultDuration) });
        }
      };
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
      return;
    }

    /* ----- an event: move or resize ----- */
    const seg = evEl._seg;
    const occ = seg && seg.occ;
    if (!occ || occ.readOnly) return;
    const duration = D.minutesBetween(occ.start, occ.end);
    const grabOffset = minutesAt(col0, down.clientY) - seg.startMin; // minutes from the segment's top
    let dragging = false;
    let ghost = null;
    let target = { date: seg.date, start: seg.startMin, end: seg.endMin };

    const move = (ev) => {
      if (!dragging && Math.hypot(ev.clientX - down.clientX, ev.clientY - down.clientY) < DRAG_START_PX) return;
      if (!dragging) {
        dragging = true;
        ghost = evEl.cloneNode(true);
        ghost.classList.add('is-dragging');
        evEl.classList.add('is-ghost');
        document.body.style.cursor = handle ? 'ns-resize' : 'grabbing';
      }
      if (handle) {
        const end = Math.max(seg.startMin + 15, Math.min(1440, snap(minutesAt(col0, ev.clientY), 15)));
        target = { date: seg.date, start: seg.startMin, end };
        col0.append(ghost);
        ghost.style.top = evEl.style.top;
        ghost.style.left = evEl.style.left;
        ghost.style.width = evEl.style.width;
        ghost.style.height = `${((end - seg.startMin) / 60) * HOUR_H - 1}px`;
      } else {
        const col = colAt(ev.clientX);
        const startMin = Math.max(0, Math.min(1440 - 15, snap(minutesAt(col, ev.clientY) - grabOffset, 15)));
        target = { date: col.dataset.date, start: startMin, end: startMin + Math.min(duration, 1440 - startMin) };
        col.append(ghost);
        ghost.style.top = `${(startMin / 60) * HOUR_H}px`;
        ghost.style.left = '1px';
        ghost.style.width = 'calc(100% - 3px)';
        ghost.style.height = `${(Math.min(duration, 1440 - startMin) / 60) * HOUR_H - 1}px`;
      }
      const meta = ghost.querySelector('.ev-meta');
      if (meta) meta.textContent = handle ? label(target.start, target.end) : label(target.start, target.start + duration);
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.body.style.cursor = '';
      if (ghost) ghost.remove();
      evEl.classList.remove('is-ghost');
      ctx.swallowNextClick();
      if (!dragging) return ctx.on.open(occ, evEl);
      if (handle) {
        if (target.end !== seg.endMin) ctx.on.resize(occ, toLocal(seg.date, target.end));
      } else if (target.date !== seg.date || target.start !== seg.startMin) {
        // moved by the same amount the dragged segment moved
        const dayDelta = D.diffDays(target.date, seg.date);
        const minuteDelta = target.start - seg.startMin;
        const newStart = D.addMinutesLocal(D.shiftLocal(occ.start, dayDelta), minuteDelta);
        ctx.on.move(occ, newStart, D.addMinutesLocal(newStart, duration));
      }
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  });

  // touch and keyboard: tap an event to open it, tap empty space to add one
  body.addEventListener('click', (ev) => {
    if (ctx.consumeClick()) return;
    const evEl = ev.target.closest('.cal-event');
    if (evEl && evEl._seg) return ctx.on.open(evEl._seg.occ, evEl);
    const col = ev.target.closest('.cal-col');
    if (!col) return;
    const start = Math.min(1380, Math.floor(minutesAt(col, ev.clientY) / 30) * 30);
    ctx.on.createRange({ allDay: false, start: toLocal(col.dataset.date, start), end: toLocal(col.dataset.date, start + ctx.prefs.defaultDuration) });
  });
}

/* ---------- agenda ---------- */

export function renderAgenda(root, ctx, occs, from, days) {
  clear(root);
  const wrap = h('div', { class: 'cal-agenda' });
  const byDay = new Map();
  for (const o of occs) {
    const { s, e } = span(o);
    for (let d = s < from ? from : s; d <= e && d <= D.addDays(from, days - 1); d = D.addDays(d, 1)) {
      if (!byDay.has(d)) byDay.set(d, []);
      byDay.get(d).push(o);
    }
  }
  const dates = [...byDay.keys()].sort();
  if (!dates.length) wrap.append(h('div', { class: 'cal-empty-note' }, `Nothing scheduled in the next ${days} days.`));
  for (const date of dates) {
    const items = byDay.get(date).sort((a, b) => (a.allDay === b.allDay ? (a.start < b.start ? -1 : a.start > b.start ? 1 : 0) : a.allDay ? -1 : 1));
    const { m, d } = D.parseDate(date);
    wrap.append(
      h(
        'div',
        { class: `cal-agenda-day${date === ctx.today ? ' today' : ''}` },
        h('div', { class: 'cal-agenda-date' }, h('button', { type: 'button', onclick: () => ctx.on.dayNumber(date) }, String(d)), h('span', { class: 'sub' }, `${dowShort(date)} · ${D.monthName(m, true)}`), date === ctx.today ? h('span', { class: 'sub' }, 'Today') : null),
        h('div', { class: 'cal-agenda-items' }, items.map((o) => eventRow(o, ctx, date)))
      )
    );
  }
  wrap.append(h('button', { type: 'button', class: 'cal-btn cal-load-more', onclick: () => ctx.on.moreAgenda() }, 'Show 30 more days'));
  root.append(wrap);
}

/* ---------- mini month (sidebar) ---------- */

export function renderMini(root, ctx, miniMonth, range) {
  clear(root);
  const { prefs, today } = ctx;
  const first = D.monthStart(miniMonth);
  const gridStart = D.startOfWeek(first, prefs.weekStart);
  const { m, y } = D.parseDate(first);
  root.append(
    h(
      'div',
      { class: 'cal-mini-head' },
      h('button', { class: 'cal-icon-btn', type: 'button', 'aria-label': 'Previous month', onclick: () => ctx.on.miniNav(-1) }, '‹'),
      h('span', { class: 'cal-mini-title' }, `${D.monthName(m, true)} ${y}`),
      h('button', { class: 'cal-icon-btn', type: 'button', 'aria-label': 'Next month', onclick: () => ctx.on.miniNav(1) }, '›')
    )
  );
  const grid = h('div', { class: 'cal-mini-grid' });
  for (let i = 0; i < 7; i++) grid.append(h('div', { class: 'cal-mini-dow' }, dowShort(D.addDays(gridStart, i)).slice(0, 2)));
  for (let i = 0; i < 42; i++) {
    const date = D.addDays(gridStart, i);
    if (i >= 35 && D.monthStart(date) !== first) break;
    grid.append(
      h(
        'button',
        {
          type: 'button',
          class: ['cal-mini-day', D.monthStart(date) !== first ? 'other' : '', date === today ? 'today' : '', range && date >= range.from && date <= range.to ? 'in-view' : ''].filter(Boolean).join(' '),
          'aria-label': D.formatDateLong(date),
          onclick: () => ctx.on.goTo(date)
        },
        String(Number(date.slice(8)))
      )
    );
  }
  root.append(grid);
}
