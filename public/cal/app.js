import * as D from './dates.js';
import { api } from './api.js';
import { h, clear, linkify, mapsUrl, debounce, describeRrule, describeReminder, describeWhen, countdown, hexToRgb } from './util.js';
import { parseQuickAdd } from './parse.js';
import { renderMonth, renderDayList, renderTimeGrid, scrollTimeGrid, renderAgenda, renderMini, visibleDays, colorOf } from './views.js';
import { openEventEditor } from './editor.js';
import { askScope, confirmDialog, calendarDialog, settingsDialog, helpDialog } from './dialogs.js';
import { dialogOpen } from './modal.js';

/* ---------- preferences (this device only) ---------- */

const PREFS_KEY = 'cosmik-cal-prefs';
const DEFAULT_PREFS = { view: 'month', weekStart: 0, hour12: true, showWeekends: true, hidden: [], defaultCalendar: null, defaultReminder: null, defaultDuration: 60 };

function loadPrefs() {
  try {
    return { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(state.prefs));
  } catch {
    // private browsing etc.: the calendar still works, it just forgets
  }
}

/* ---------- state ---------- */

const state = {
  role: 'owner',
  tz: 'UTC',
  today: '',
  calendars: [],
  reminders: null,
  prefs: loadPrefs(),
  view: 'month',
  anchor: '',
  selected: '',
  miniMonth: '',
  agendaDays: 30,
  occ: [],
  range: null,
  seq: 0,
  needsScroll: true,
  narrow: window.matchMedia('(max-width: 720px)'),
  lastLoad: 0
};

const el = (id) => document.getElementById(id);
const viewEl = el('cal-view');
const cache = new Map();

const nowMinutes = () => D.utcMsToLocal(Date.now(), state.tz).minutes;
const calById = () => new Map(state.calendars.map((c) => [c.id, c]));

/* ---------- ranges and navigation ---------- */

function weekDates() {
  if (state.narrow.matches) return [0, 1, 2].map((i) => D.addDays(state.anchor, i));
  return visibleDays(D.startOfWeek(state.anchor, state.prefs.weekStart), state.prefs.showWeekends);
}

function viewRange() {
  const ws = state.prefs.weekStart;
  switch (state.view) {
    case 'month': {
      const first = D.startOfWeek(D.monthStart(state.anchor), ws);
      const last = D.addDays(D.startOfWeek(D.monthEnd(state.anchor), ws), 6);
      return { from: first, to: last };
    }
    case 'week': {
      const dates = weekDates();
      const full = state.narrow.matches ? dates : [D.startOfWeek(state.anchor, ws), D.addDays(D.startOfWeek(state.anchor, ws), 6)];
      return { from: full[0], to: full[full.length - 1] };
    }
    case 'day':
      return { from: state.anchor, to: state.anchor };
    default:
      return { from: state.anchor, to: D.addDays(state.anchor, state.agendaDays - 1) };
  }
}

function step(dir) {
  const a = state.anchor;
  if (state.view === 'month') state.anchor = D.addMonths(D.monthStart(a), dir);
  else if (state.view === 'week') state.anchor = D.addDays(a, (state.narrow.matches ? 3 : 7) * dir);
  else if (state.view === 'day') state.anchor = D.addDays(a, dir);
  else state.anchor = D.addDays(a, state.agendaDays * dir);
  if (state.view === 'month') state.selected = state.anchor;
  else state.selected = state.anchor;
  state.needsScroll = true;
  state.miniMonth = state.anchor;
  refresh();
}

function goTo(date, view) {
  state.anchor = date;
  state.selected = date;
  state.miniMonth = date;
  if (view) setView(view, false);
  state.needsScroll = true;
  refresh();
}

function setView(view, doRefresh = true) {
  state.view = view;
  state.prefs.view = view;
  savePrefs();
  state.needsScroll = true;
  if (doRefresh) refresh();
}

/* ---------- loading ---------- */

async function refresh({ silent = false } = {}) {
  if (!state.anchor) return; // still starting up
  const range = viewRange();
  state.range = range;
  const key = `${range.from}|${range.to}`;
  const mySeq = ++state.seq;
  const cached = cache.get(key);
  if (cached) {
    state.occ = cached;
    render();
  } else {
    if (!silent) viewEl.classList.add('is-loading');
    render();
  }
  try {
    const occ = cached && silent ? cached : await api.events(range.from, range.to);
    cache.set(key, occ);
    if (mySeq !== state.seq) return;
    state.occ = occ;
    state.lastLoad = Date.now();
  } catch (err) {
    if (mySeq === state.seq) toast(err.message, { error: true });
  } finally {
    if (mySeq === state.seq) viewEl.classList.remove('is-loading');
  }
  if (mySeq === state.seq) {
    render();
    prefetchNeighbours(range);
  }
}

// Warm the cache for the next and previous page so arrows feel instant.
function prefetchNeighbours(range) {
  const span = D.diffDays(range.to, range.from) + 1;
  for (const [from, to] of [[D.addDays(range.from, -span), D.addDays(range.from, -1)], [D.addDays(range.to, 1), D.addDays(range.to, span)]]) {
    const key = `${from}|${to}`;
    if (!cache.has(key) && state.view !== 'month') api.events(from, to).then((o) => cache.set(key, o)).catch(() => {});
  }
}

const invalidate = () => cache.clear();

/* ---------- rendering ---------- */

let swallowUntil = 0;

function makeCtx() {
  return {
    anchor: state.anchor,
    selected: state.selected,
    today: state.today,
    prefs: state.prefs,
    narrow: state.narrow.matches,
    calById: calById(),
    nowMinutes,
    swallowNextClick: () => {
      swallowUntil = performance.now() + 450;
    },
    consumeClick: () => {
      if (performance.now() < swallowUntil) {
        swallowUntil = 0;
        return true;
      }
      return false;
    },
    on: {
      open: (occ, node) => openPopover(occ, node),
      dayNumber: (date) => goTo(date, 'day'),
      selectDay: (date) => {
        state.selected = date;
        render();
      },
      createDay: (date) => createOnDay(date),
      createRange: (r) => createFromRange(r),
      moveDays: (occ, delta) => moveOccurrence(occ, D.shiftLocal(occ.start, delta), D.shiftLocal(occ.end, delta)),
      move: (occ, start, end) => moveOccurrence(occ, start, end),
      resize: (occ, end) => moveOccurrence(occ, occ.start, end),
      moreAgenda: () => {
        state.agendaDays += 30;
        refresh();
      },
      miniNav: (dir) => {
        state.miniMonth = D.addMonths(D.monthStart(state.miniMonth), dir);
        renderSidebar();
      },
      goTo: (date) => goTo(date)
    }
  };
}

const visibleOccurrences = () => {
  const hidden = new Set(state.prefs.hidden);
  return state.occ.filter((o) => !hidden.has(o.calendarId));
};

function titleText() {
  const { m, y } = D.parseDate(state.anchor);
  if (state.view === 'month') return `${D.monthName(m)} ${y}`;
  if (state.view === 'day') return D.formatDateLong(state.anchor);
  if (state.view === 'week') {
    const dates = weekDates();
    const a = D.parseDate(dates[0]);
    const b = D.parseDate(dates[dates.length - 1]);
    if (a.m === b.m) return `${D.monthName(a.m, true)} ${a.d} – ${b.d}, ${b.y}`;
    return `${D.monthName(a.m, true)} ${a.d} – ${D.monthName(b.m, true)} ${b.d}, ${b.y}`;
  }
  return 'Agenda';
}

function renderToolbar() {
  el('cal-title').textContent = titleText();
  document.querySelectorAll('#cal-views button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.view === state.view)));
  el('cal-week-tab').textContent = state.narrow.matches ? '3 Days' : 'Week';
  document.title = `${titleText()} — Cosmik Calendar`;
}

function renderSidebar() {
  const ctx = makeCtx();
  renderMini(el('cal-mini'), ctx, state.miniMonth || state.anchor, state.range);
  const list = clear(el('cal-cals'));
  const hidden = new Set(state.prefs.hidden);
  for (const cal of state.calendars) {
    const off = hidden.has(cal.id);
    const toggle = h(
      'button',
      { type: 'button', class: 'cal-cal-toggle', 'aria-pressed': String(!off), title: off ? `Show ${cal.name}` : `Hide ${cal.name}` },
      h('span', { class: 'cal-swatch', style: { '--c': hexToRgb(cal.color) } }),
      h('span', { class: 'cal-cal-name' }, cal.name),
      cal.virtual ? h('span', { class: 'cal-cal-tag' }, 'auto') : cal.shared ? h('span', { class: 'cal-cal-tag' }, 'shared') : null
    );
    toggle.addEventListener('click', () => {
      const next = new Set(state.prefs.hidden);
      if (next.has(cal.id)) next.delete(cal.id);
      else next.add(cal.id);
      state.prefs.hidden = [...next];
      savePrefs();
      render();
    });
    const row = h('div', { class: `cal-cal-row${off ? ' is-off' : ''}` }, toggle);
    if (state.role === 'owner' && !cal.virtual) {
      row.append(h('button', { class: 'cal-icon-btn', type: 'button', 'aria-label': `Edit ${cal.name}`, title: 'Edit calendar', onclick: () => editCalendar(cal) }, '⋯'));
    }
    list.append(row);
  }
}

function render() {
  renderToolbar();
  renderSidebar();
  const ctx = makeCtx();
  const occs = visibleOccurrences();
  const previous = viewEl.querySelector('.cal-time');
  const previousScroll = previous ? previous.scrollTop : null;

  if (state.view === 'month') {
    renderMonth(viewEl, ctx, occs);
    if (state.narrow.matches) {
      const list = h('div', { class: 'cal-daylist' });
      viewEl.append(list);
      renderDayList(list, ctx, occs, state.selected || state.anchor);
    }
  } else if (state.view === 'week' || state.view === 'day') {
    const dates = state.view === 'day' ? [state.anchor] : weekDates();
    const grid = renderTimeGrid(viewEl, ctx, occs, dates);
    if (state.needsScroll || previousScroll == null) scrollTimeGrid(grid, ctx, dates);
    else grid.scrollTop = previousScroll;
    state.needsScroll = false;
  } else {
    renderAgenda(viewEl, ctx, occs, state.anchor, state.agendaDays);
  }
}

/* ---------- toast ---------- */

let toastTimer = null;

function toast(message, { undo = null, error = false } = {}) {
  const node = el('cal-toast');
  clearTimeout(toastTimer);
  node.className = `cal-toast${error ? ' error' : ''}`;
  node.replaceChildren(h('span', null, message));
  if (undo) {
    node.append(
      h(
        'button',
        {
          type: 'button',
          onclick: async () => {
            node.hidden = true;
            try {
              await api.undo(undo);
              invalidate();
              await refresh();
              toast('Undone');
            } catch (err) {
              toast(err.message, { error: true });
            }
          }
        },
        'Undo'
      )
    );
  }
  node.hidden = false;
  toastTimer = setTimeout(() => (node.hidden = true), undo ? 9000 : error ? 7000 : 3500);
}

/* ---------- details card ---------- */

const pop = el('cal-pop');
let popAnchor = null;

function closePopover() {
  pop.hidden = true;
  popAnchor = null;
}

function openPopover(occ, anchor) {
  if (!anchor) return;
  const cal = calById().get(occ.calendarId);
  pop.style.setProperty('--c', colorOf(occ, { calById: calById() }));
  const today = state.today;
  const when = describeWhen(occ, state.prefs.hour12);
  const soon = D.diffDays(occ.start.slice(0, 10), today) >= 0 && D.diffDays(occ.start.slice(0, 10), today) <= 7 ? countdown(occ.start, today, nowMinutes()) : null;
  const lines = [h('div', { class: 'cal-pop-line' }, h('span', { class: 'ico' }, '🕒'), h('span', null, when))];
  if (occ.rrule) lines.push(h('div', { class: 'cal-pop-line' }, h('span', { class: 'ico' }, '↻'), h('span', null, describeRrule(occ.rrule, occ.seriesStart.slice(0, 10)))));
  if (occ.location) lines.push(h('div', { class: 'cal-pop-line' }, h('span', { class: 'ico' }, '📍'), h('a', { href: mapsUrl(occ.location), target: '_blank', rel: 'noopener noreferrer' }, occ.location)));
  if (occ.description) lines.push(h('div', { class: 'cal-pop-line desc' }, h('span', { class: 'ico' }, '📝'), h('span', null, linkify(occ.description))));
  if (occ.reminders && occ.reminders.length) lines.push(h('div', { class: 'cal-pop-line' }, h('span', { class: 'ico' }, '🔔'), h('span', null, occ.reminders.map((m) => describeReminder(m, occ.allDay)).join(', '))));
  if (cal) lines.push(h('div', { class: 'cal-pop-line' }, h('span', { class: 'ico' }, h('span', { class: 'cal-swatch', style: { '--c': hexToRgb(cal.color), display: 'inline-block', width: '10px', height: '10px', verticalAlign: 'middle' } })), h('span', null, cal.name)));

  const actions = h('div', { class: 'cal-pop-actions' });
  if (!occ.readOnly) {
    actions.append(h('button', { class: 'cal-btn primary', type: 'button', onclick: () => editOccurrence(occ) }, 'Edit'), h('button', { class: 'cal-btn danger', type: 'button', onclick: () => deleteOccurrence(occ) }, 'Delete'));
  } else if (occ.link && state.role === 'owner') {
    actions.append(h('a', { class: 'cal-btn', href: occ.link, style: { display: 'inline-flex', alignItems: 'center', textDecoration: 'none' } }, 'Open Finances'));
  }

  // replaceChildren turns null into the text "null", so empty slots are dropped first.
  pop.replaceChildren(
    ...[
      h('button', { class: 'cal-pop-close', type: 'button', 'aria-label': 'Close', onclick: closePopover }, '×'),
      h('h3', { class: 'cal-pop-title' }, occ.title),
      soon ? h('span', { class: 'cal-pop-soon' }, soon) : null,
      ...lines,
      actions
    ].filter(Boolean)
  );
  pop.hidden = false;
  popAnchor = anchor;
  positionPopover(anchor);
  const first = pop.querySelector('.cal-btn');
  if (first) first.focus({ preventScroll: true });
}

function positionPopover(anchor) {
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (state.narrow.matches) {
    Object.assign(pop.style, { left: '8px', right: '8px', width: 'auto', top: 'auto', bottom: '8px' });
    return;
  }
  pop.style.right = 'auto';
  pop.style.bottom = 'auto';
  pop.style.width = '';
  let left = r.right + 10;
  if (left + pw > vw - 8) left = r.left - pw - 10;
  if (left < 8) left = Math.max(8, Math.min(vw - pw - 8, r.left));
  let top = r.top;
  if (top + ph > vh - 8) top = vh - ph - 8;
  pop.style.left = `${Math.max(8, left)}px`;
  pop.style.top = `${Math.max(8, top)}px`;
}

document.addEventListener('pointerdown', (e) => {
  if (pop.hidden || pop.contains(e.target)) return;
  if (popAnchor && popAnchor.contains(e.target)) return;
  closePopover();
});
window.addEventListener('resize', () => {
  if (!pop.hidden && popAnchor && popAnchor.isConnected) positionPopover(popAnchor);
});
viewEl.addEventListener('scroll', closePopover, true);

/* ---------- creating, editing, deleting ---------- */

const writableCalendars = () => state.calendars.filter((c) => !c.virtual);

function defaultCalendarId() {
  const list = writableCalendars();
  const wanted = state.prefs.defaultCalendar || (state.role === 'owner' ? 'personal' : 'us');
  return (list.find((c) => c.id === wanted) || list[0] || {}).id;
}

function blankEvent({ allDay, start, end }) {
  return {
    title: '',
    location: '',
    description: '',
    allDay,
    start,
    end,
    calendarId: defaultCalendarId(),
    color: null,
    reminders: !allDay && state.prefs.defaultReminder != null ? [state.prefs.defaultReminder] : [],
    rrule: null
  };
}

function createOnDay(date) {
  let startMin = 9 * 60;
  if (date === state.today) startMin = Math.min(22 * 60, Math.ceil((nowMinutes() + 1) / 30) * 30);
  const start = D.joinLocal(date, startMin);
  return openCreate(blankEvent({ allDay: false, start, end: D.addMinutesLocal(start, state.prefs.defaultDuration) }));
}

function createFromRange({ allDay, start, end }) {
  return openCreate(blankEvent({ allDay, start, end }));
}

async function openCreate(defaults) {
  closePopover();
  const res = await openEventEditor({ defaults, calendars: state.calendars, prefs: state.prefs });
  if (!res || res.action !== 'save') return;
  await saveNew(res.fields);
}

async function saveNew(fields) {
  try {
    const r = await api.create(fields);
    invalidate();
    toast(`Added “${fields.title}”`, { undo: r.undo });
    jumpIfOutOfView(fields.start.slice(0, 10));
  } catch (err) {
    toast(err.message, { error: true });
  }
  await refresh();
}

function jumpIfOutOfView(date) {
  const r = viewRange();
  if (date < r.from || date > r.to) {
    state.anchor = date;
    state.selected = date;
    state.miniMonth = date;
  }
}

const fieldsOf = (occ) => ({
  calendarId: occ.calendarId,
  title: occ.title,
  location: occ.location,
  description: occ.description,
  allDay: occ.allDay,
  start: occ.start,
  end: occ.end,
  color: occ.color,
  reminders: occ.reminders,
  rrule: occ.rrule
});

async function editOccurrence(occ) {
  closePopover();
  const res = await openEventEditor({ occ, calendars: state.calendars, prefs: state.prefs });
  if (!res) return;
  if (res.action === 'delete') return deleteOccurrence(occ);
  await saveEdit(occ, res.fields);
}

async function saveEdit(occ, fields, verb = 'Edit') {
  const series = Boolean(occ.masterId);
  let scope = 'all';
  if (series) {
    scope = await askScope({ verb, occ });
    if (!scope) return false;
  }
  const payload = { id: occ.masterId || occ.id, recurrenceId: series ? occ.recurrenceId : null, scope, fields: scope === 'this' ? { ...fields, rrule: null } : fields };
  try {
    const r = await api.update(payload);
    invalidate();
    toast('Event saved', { undo: r.undo });
  } catch (err) {
    toast(err.message, { error: true });
  }
  await refresh();
  return true;
}

async function deleteOccurrence(occ) {
  closePopover();
  const series = Boolean(occ.masterId);
  let scope = 'all';
  if (series) {
    scope = await askScope({ verb: 'Delete', occ });
    if (!scope) return;
  }
  try {
    const r = await api.remove({ id: occ.masterId || occ.id, recurrenceId: series ? occ.recurrenceId : null, scope });
    invalidate();
    toast(`Deleted “${occ.title}”`, { undo: r.undo });
  } catch (err) {
    toast(err.message, { error: true });
  }
  await refresh();
}

// Dragging an event to a new day/time or resizing it.
async function moveOccurrence(occ, start, end) {
  if (occ.readOnly) return;
  closePopover();
  const fields = { ...fieldsOf(occ), start, end };
  const series = Boolean(occ.masterId);
  if (series && occ.rrule && occ.rrule.freq === 'WEEKLY') {
    // Moving every occurrence by N days shifts each chosen weekday too.
    const delta = D.diffDays(start.slice(0, 10), occ.start.slice(0, 10));
    if (delta !== 0) fields.rrule = { ...occ.rrule, byDay: occ.rrule.byDay.map((d) => (((d + delta) % 7) + 7) % 7) };
  }
  const done = await saveEdit(occ, fields, 'Move');
  if (done === false) await refresh({ silent: true });
}

async function editCalendar(cal) {
  const res = await calendarDialog({ calendar: cal });
  if (!res) return;
  try {
    if (res.action === 'delete') {
      const ok = await confirmDialog({ title: `Delete “${cal.name}”?`, message: 'This deletes the calendar and every event in it. You can undo right after, but not later.', confirmLabel: 'Delete calendar', danger: true });
      if (!ok) return;
      await api.deleteCalendar(cal.id);
      state.prefs.hidden = state.prefs.hidden.filter((id) => id !== cal.id);
      savePrefs();
    } else {
      await api.updateCalendar({ id: cal.id, name: res.name, color: res.color, shared: res.shared });
    }
    await reloadCalendars();
    invalidate();
    await refresh();
  } catch (err) {
    toast(err.message, { error: true });
  }
}

async function addCalendar() {
  const res = await calendarDialog({ calendar: null });
  if (!res || res.action !== 'save') return;
  try {
    await api.createCalendar({ name: res.name, color: res.color, shared: res.shared });
    await reloadCalendars();
    render();
  } catch (err) {
    toast(err.message, { error: true });
  }
}

async function reloadCalendars() {
  const boot = await api.bootstrap();
  state.calendars = boot.calendars;
}

/* ---------- quick add ---------- */

const quickInput = el('cal-quick-input');
const quickPreview = el('cal-quick-preview');

function parseQuick() {
  return parseQuickAdd(quickInput.value, { today: state.today, nowMinutes: nowMinutes(), defaultMinutes: state.prefs.defaultDuration });
}

function renderQuickPreview() {
  const p = quickInput.value.trim() ? parseQuick() : null;
  quickPreview.replaceChildren();
  if (!p) return;
  quickPreview.append(
    ...[
      h('strong', null, p.title),
      h('span', { class: 'chip' }, describeWhen({ allDay: p.allDay, start: p.start, end: p.end }, state.prefs.hour12)),
      p.rrule ? h('span', { class: 'chip' }, `↻ ${describeRrule({ ...p.rrule, monthlyMode: p.rrule.monthlyMode || 'date' }, p.start.slice(0, 10))}`) : null,
      h('span', { class: 'hint' }, 'Press Enter to add')
    ].filter(Boolean)
  );
}

quickInput.addEventListener('input', debounce(renderQuickPreview, 120));
el('cal-quick').addEventListener('submit', async (e) => {
  e.preventDefault();
  const p = quickInput.value.trim() ? parseQuick() : null;
  if (!p) return;
  const calendarId = defaultCalendarId();
  if (!calendarId) return toast('No calendar to add to.', { error: true });
  const fields = { calendarId, title: p.title, location: '', description: '', allDay: p.allDay, start: p.start, end: p.end, color: null, reminders: !p.allDay && state.prefs.defaultReminder != null ? [state.prefs.defaultReminder] : [], rrule: p.rrule };
  quickInput.value = '';
  quickPreview.replaceChildren();
  await saveNew(fields);
});

/* ---------- search ---------- */

const searchInput = el('cal-search');
const searchResults = el('cal-search-results');
let hits = [];
let hitIndex = -1;

function closeSearch() {
  searchResults.hidden = true;
  hits = [];
  hitIndex = -1;
}

function paintHits() {
  searchResults.replaceChildren();
  if (!hits.length) {
    searchResults.append(h('div', { class: 'cal-empty-note' }, 'No matching events.'));
    return;
  }
  const map = calById();
  hits.forEach((hit, i) => {
    const cal = map.get(hit.calendarId);
    const meta = describeWhen({ allDay: hit.allDay, start: hit.start, end: hit.start }, state.prefs.hour12);
    const row = h(
      'button',
      { type: 'button', class: `cal-hit${i === hitIndex ? ' is-active' : ''}` },
      h('span', { class: 'cal-swatch', style: { '--c': hexToRgb(cal && cal.color) } }),
      h('span', { class: 'cal-hit-text' }, h('span', { class: 'cal-hit-title' }, `${hit.recurring ? '↻ ' : ''}${hit.title}`), h('span', { class: 'cal-hit-meta' }, meta))
    );
    row.addEventListener('click', () => openHit(hit));
    searchResults.append(row);
  });
}

async function openHit(hit) {
  closeSearch();
  searchInput.value = '';
  goTo(hit.start.slice(0, 10), state.view === 'agenda' ? 'agenda' : state.view);
  // after the page loads, point at the event
  const wait = setInterval(() => {
    const node = viewEl.querySelector(`[data-key="${CSS.escape(hit.key)}"]`);
    const occ = state.occ.find((o) => o.key === hit.key);
    if (node && occ && !viewEl.classList.contains('is-loading')) {
      clearInterval(wait);
      openPopover(occ, node);
    }
  }, 150);
  setTimeout(() => clearInterval(wait), 4000);
}

let searchSeq = 0;

const runSearch = debounce(async () => {
  const q = searchInput.value.trim();
  const seq = ++searchSeq;
  if (q.length < 2) return closeSearch();
  try {
    const found = await api.search(q);
    // Only the most recent search may show its results.
    if (seq !== searchSeq || searchInput.value.trim() !== q) return;
    hits = found;
    hitIndex = -1;
    searchResults.hidden = false;
    paintHits();
  } catch {
    if (seq === searchSeq) closeSearch();
  }
}, 250);

searchInput.addEventListener('input', runSearch);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchInput.value = '';
    closeSearch();
    searchInput.blur();
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!hits.length) return;
    e.preventDefault();
    hitIndex = (hitIndex + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
    paintHits();
  } else if (e.key === 'Enter' && hitIndex >= 0) {
    e.preventDefault();
    openHit(hits[hitIndex]);
  }
});
document.addEventListener('pointerdown', (e) => {
  if (!searchResults.hidden && !searchResults.contains(e.target) && e.target !== searchInput) closeSearch();
});

/* ---------- settings ---------- */

async function openSettings() {
  const res = await settingsDialog({
    prefs: state.prefs,
    tz: state.tz,
    role: state.role,
    reminders: state.reminders,
    loadFeeds: () => api.feeds(),
    onTestReminder: () => api.testReminder()
  });
  if (!res) return;
  const weekChanged = res.prefs.weekStart !== state.prefs.weekStart;
  state.prefs = res.prefs;
  savePrefs();
  if (state.role === 'owner' && res.tz && res.tz !== state.tz) {
    try {
      await api.setTimeZone(res.tz);
      state.tz = res.tz;
      state.today = D.todayIn(state.tz);
      invalidate();
    } catch (err) {
      toast(err.message, { error: true });
    }
  }
  if (res.prefs.view !== state.view) state.view = res.prefs.view;
  if (weekChanged) state.needsScroll = true;
  invalidate();
  await refresh();
}

/* ---------- toolbar, keyboard, touch ---------- */

el('cal-prev').addEventListener('click', () => step(-1));
el('cal-next').addEventListener('click', () => step(1));
el('cal-today').addEventListener('click', () => {
  state.today = D.todayIn(state.tz);
  goTo(state.today);
});
el('cal-new').addEventListener('click', () => createOnDay(state.view === 'month' || state.view === 'day' ? state.selected || state.today : state.today));
el('cal-settings').addEventListener('click', openSettings);
el('cal-add-calendar').addEventListener('click', addCalendar);
document.querySelectorAll('#cal-views button').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

// the calendars drawer on small screens
const side = el('cal-side');
let scrim = null;
function toggleDrawer(open) {
  side.classList.toggle('open', open);
  // The drawer lives inside the page's own stacking layer, so the page is lifted
  // above the site's tab bar while the drawer is open.
  document.body.classList.toggle('cal-drawer-open', open);
  if (open && !scrim) {
    scrim = h('div', { class: 'cal-scrim', onclick: () => toggleDrawer(false) });
    document.querySelector('.cal-dashboard').append(scrim);
  } else if (!open && scrim) {
    scrim.remove();
    scrim = null;
  }
}
el('cal-menu').addEventListener('click', () => toggleDrawer(!side.classList.contains('open')));
el('cal-mini').addEventListener('click', (e) => {
  if (e.target.closest('.cal-mini-day')) toggleDrawer(false);
});

const typing = (t) => t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !pop.hidden && !dialogOpen()) {
    closePopover();
    return;
  }
  if (dialogOpen() || typing(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  const act = {
    n: () => createOnDay(state.selected || state.today),
    t: () => el('cal-today').click(),
    m: () => setView('month'),
    w: () => setView('week'),
    d: () => setView('day'),
    a: () => setView('agenda'),
    q: () => quickInput.focus(),
    '/': () => searchInput.focus(),
    '?': () => helpDialog(),
    ArrowLeft: () => step(-1),
    ArrowRight: () => step(1),
    j: () => step(1),
    k: () => step(-1)
  }[k];
  if (!act) return;
  e.preventDefault();
  act();
});

// swipe left/right to change the page on phones
let swipe = null;
viewEl.addEventListener('touchstart', (e) => {
  swipe = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
}, { passive: true });
viewEl.addEventListener('touchend', (e) => {
  if (!swipe) return;
  const dx = e.changedTouches[0].clientX - swipe.x;
  const dy = e.changedTouches[0].clientY - swipe.y;
  swipe = null;
  if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
  step(dx < 0 ? 1 : -1);
}, { passive: true });

state.narrow.addEventListener('change', () => {
  closePopover();
  state.needsScroll = true;
  refresh();
});

// keep the page fresh: new day rolls over, and changes from the other person show up
setInterval(() => {
  if (!state.anchor) return;
  const t = D.todayIn(state.tz);
  if (t !== state.today) {
    state.today = t;
    render();
  }
}, 60000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Date.now() - state.lastLoad > 30000 && !dialogOpen()) {
    invalidate();
    refresh({ silent: true });
  }
});

/* ---------- start ---------- */

async function start() {
  let boot;
  try {
    boot = await api.bootstrap();
  } catch (err) {
    if (err.status === 401) {
      window.location.href = '/';
      return;
    }
    viewEl.replaceChildren(h('div', { class: 'cal-empty-note' }, err.message));
    return;
  }
  state.role = boot.role;
  state.calendars = boot.calendars;
  state.reminders = boot.reminders;
  state.tz = boot.tz || boot.effectiveTz;

  if (boot.role === 'owner' && !boot.tz) {
    // First visit: adopt this device's time zone for the whole calendar.
    const guess = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (guess) {
      try {
        await api.setTimeZone(guess);
        state.tz = guess;
      } catch {
        // keep UTC; the owner can pick a zone in settings
      }
    }
  }

  el(boot.role === 'owner' ? 'nav-owner' : 'nav-guest').hidden = false;
  el('cal-add-calendar').hidden = boot.role !== 'owner';
  document.getElementById('cal-shell').dataset.role = boot.role;

  state.today = D.todayIn(state.tz);
  state.anchor = state.today;
  state.selected = state.today;
  state.miniMonth = state.today;
  state.view = ['month', 'week', 'day', 'agenda'].includes(state.prefs.view) ? state.prefs.view : 'month';
  await refresh();
}

start();
