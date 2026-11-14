// Small helpers used across the calendar UI.
import * as D from './dates.js';

// Tiny DOM builder: h('div', { class: 'x', onclick }, child, 'text', ...).
export function h(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value == null || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'style' && typeof value === 'object') {
      // Custom properties (--x) need setProperty; assigning to style['--x'] does nothing.
      for (const [prop, v] of Object.entries(value)) {
        if (prop.startsWith('--')) node.style.setProperty(prop, v);
        else node.style[prop] = v;
      }
    }
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key in node && key !== 'list') node[key] = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  append(node, children);
  return node;
}

function append(node, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
}

export const clear = (node) => {
  node.textContent = '';
  return node;
};

export function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '');
  return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : '63, 224, 102';
}

// Turns plain text into DOM, making http(s) links clickable without ever
// treating the text as HTML.
export function linkify(text) {
  const frag = document.createDocumentFragment();
  const re = /https?:\/\/[^\s<>"']+/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    let url = m[0];
    const trail = /[.,;:!?)\]]+$/.exec(url);
    if (trail) url = url.slice(0, -trail[0].length);
    if (m.index > last) frag.append(text.slice(last, m.index));
    frag.append(h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, url));
    last = m.index + url.length;
    re.lastIndex = last;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

export const mapsUrl = (place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

export function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

/* ---------- describing events ---------- */

const ORD = ['', 'first', 'second', 'third', 'fourth', 'last'];

export function describeRrule(rule, startDate) {
  if (!rule) return 'Does not repeat';
  const n = rule.interval > 1 ? rule.interval : 0;
  const { m, d } = D.parseDate(startDate);
  let text;
  if (rule.freq === 'DAILY') text = n ? `Every ${n} days` : 'Every day';
  else if (rule.freq === 'WEEKLY') {
    const days = (rule.byDay || []).map((x) => D.dayName(x, true));
    const weekdays = [1, 2, 3, 4, 5].every((x) => (rule.byDay || []).includes(x)) && (rule.byDay || []).length === 5;
    text = n ? `Every ${n} weeks` : 'Every week';
    text = weekdays && !n ? 'Every weekday' : `${text} on ${days.join(', ')}`;
  } else if (rule.freq === 'MONTHLY') {
    const base = n ? `Every ${n} months` : 'Every month';
    if (rule.monthlyMode === 'nth') text = `${base} on the ${ORD[Math.ceil(d / 7)]} ${D.dayName(D.dow(startDate))}`;
    else if (rule.monthlyMode === 'lastnth') text = `${base} on the last ${D.dayName(D.dow(startDate))}`;
    else if (rule.monthlyMode === 'lastday') text = `${base} on the last day`;
    else text = `${base} on day ${d}`;
  } else text = `${n ? `Every ${n} years` : 'Every year'} on ${D.monthName(m, true)} ${d}`;
  if (rule.count) text += `, ${rule.count} time${rule.count === 1 ? '' : 's'}`;
  else if (rule.until) text += `, until ${D.formatDateLong(rule.until)}`;
  return text;
}

export function describeReminder(minutes, allDay) {
  const plural = (n, u) => `${n} ${u}${n === 1 ? '' : 's'}`;
  if (allDay) {
    if (minutes === -540) return 'On the day at 9 AM';
    if (minutes === 900) return 'The day before at 9 AM';
    if (minutes === 2340) return '2 days before at 9 AM';
    if (minutes === 9540) return '1 week before at 9 AM';
  }
  if (minutes === 0) return 'At the time of the event';
  if (minutes < 0) return `${plural(-minutes, 'minute')} after`;
  if (minutes < 60) return `${plural(minutes, 'minute')} before`;
  if (minutes < 1440) return `${plural(Math.round(minutes / 60), 'hour')} before`;
  if (minutes % 10080 === 0) return `${plural(minutes / 10080, 'week')} before`;
  return `${plural(Math.round(minutes / 1440), 'day')} before`;
}

export const TIMED_REMINDERS = [0, 5, 10, 15, 30, 60, 120, 1440, 2880, 10080];
export const ALL_DAY_REMINDERS = [-540, 900, 2340, 9540];

// "Sat, Nov 14 · 7 – 8:30 PM", "Nov 27 – 29", "Sat, Nov 14 · All day"
export function describeWhen(o, hour12 = true) {
  const s = D.splitLocal(o.start);
  const e = D.splitLocal(o.end);
  const date = (x) => `${D.dayName(D.dow(x), true)}, ${D.monthName(D.parseDate(x).m, true)} ${D.parseDate(x).d}`;
  if (o.allDay) return s.date === e.date ? `${date(s.date)} · All day` : `${date(s.date)} – ${date(e.date)}`;
  const t1 = D.formatTime(s.minutes, hour12);
  const t2 = D.formatTime(e.minutes, hour12);
  if (s.date === e.date) {
    if (s.minutes === e.minutes) return `${date(s.date)} · ${t1}`;
    const sameHalf = hour12 && (s.minutes < 720) === (e.minutes < 720);
    const short = sameHalf ? t1.replace(/ (AM|PM)$/, '') : t1;
    return `${date(s.date)} · ${short} – ${t2}`;
  }
  return `${date(s.date)} ${t1} – ${date(e.date)} ${t2}`;
}

export function countdown(startLocal, today, nowMinutes) {
  const { date, minutes } = D.splitLocal(startLocal);
  const days = D.diffDays(date, today);
  if (days === 0) {
    if (minutes == null) return 'Today';
    const diff = minutes - nowMinutes;
    if (diff > 0) return diff < 60 ? `In ${diff} minute${diff === 1 ? '' : 's'}` : `In ${Math.floor(diff / 60)} hr${Math.floor(diff / 60) === 1 ? '' : 's'}${diff % 60 ? ` ${diff % 60} min` : ''}`;
    return 'Today';
  }
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  if (days > 1) return `In ${days} days`;
  return `${-days} days ago`;
}
