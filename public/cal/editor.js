// The event editor dialog. It only collects and validates fields; the caller
// decides what to do with them (including asking which occurrences to change).
import * as D from './dates.js';
import { h, describeReminder, TIMED_REMINDERS, ALL_DAY_REMINDERS, hexToRgb } from './util.js';
import { showDialog } from './modal.js';

export const COLORS = ['#3fe066', '#ff78aa', '#6eaaff', '#ffb84d', '#aa8cff', '#ff5c45', '#3fd9d0', '#c8d95c'];

const ORD = ['', 'first', 'second', 'third', 'fourth'];
const toTime = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
const fromTime = (str) => {
  const m = /^(\d{2}):(\d{2})$/.exec(str || '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};

function repeatOptions(startDate) {
  const { y, m, d } = D.parseDate(startDate);
  const day = D.dayName(D.dow(startDate));
  const opts = [
    ['none', 'Does not repeat'],
    ['daily', 'Every day'],
    ['weekly', `Every week on ${day}`],
    ['weekdays', 'Every weekday (Mon – Fri)'],
    ['monthly-date', `Every month on day ${d}`]
  ];
  if (d <= 28) opts.push(['monthly-nth', `Every month on the ${ORD[Math.ceil(d / 7)]} ${day}`]);
  if (d + 7 > D.daysInMonth(y, m)) opts.push(['monthly-last', `Every month on the last ${day}`]);
  opts.push(['monthly-lastday', 'Every month on the last day'], ['yearly', `Every year on ${D.monthName(m, true)} ${d}`], ['custom', 'Custom…']);
  return opts;
}

function ruleToOption(rule, startDate) {
  if (!rule) return 'none';
  if (rule.interval > 1) return 'custom';
  if (rule.freq === 'DAILY') return 'daily';
  if (rule.freq === 'YEARLY') return 'yearly';
  if (rule.freq === 'WEEKLY') {
    const by = rule.byDay || [];
    if (by.length === 1 && by[0] === D.dow(startDate)) return 'weekly';
    if (by.length === 5 && [1, 2, 3, 4, 5].every((x) => by.includes(x))) return 'weekdays';
    return 'custom';
  }
  return { date: 'monthly-date', nth: 'monthly-nth', lastnth: 'monthly-last', lastday: 'monthly-lastday' }[rule.monthlyMode || 'date'];
}

const MONTHLY_MODES = { 'monthly-date': 'date', 'monthly-nth': 'nth', 'monthly-last': 'lastnth', 'monthly-lastday': 'lastday' };

// Opens the editor. Resolves to { action: 'save', fields } | { action: 'delete' } | null.
export function openEventEditor({ occ, defaults, calendars, prefs, title }) {
  const editing = Boolean(occ);
  const base = occ || defaults;
  const writable = calendars.filter((c) => !c.virtual);

  const startParts = D.splitLocal(base.start);
  const endParts = D.splitLocal(base.end);
  const st = {
    allDay: Boolean(base.allDay),
    startDate: startParts.date,
    startMin: startParts.minutes ?? 9 * 60,
    endDate: endParts.date,
    endMin: endParts.minutes ?? 10 * 60,
    rule: base.rrule ? JSON.parse(JSON.stringify(base.rrule)) : null,
    color: base.color || null,
    reminders: [...(base.reminders || [])]
  };
  // A new all-day event keeps sensible times if it is later switched to timed.
  if (st.allDay && st.endMin <= st.startMin) st.endMin = Math.min(1439, st.startMin + prefs.defaultDuration);

  return showDialog({
    title: title || (editing ? 'Edit event' : 'New event'),
    render: ({ close }) => {
      const err = h('p', { class: 'cal-error', role: 'alert' });
      const titleInput = h('input', { class: 'cal-input cal-title-input', type: 'text', maxLength: 200, placeholder: 'Add a title', value: base.title || '', 'aria-label': 'Title', dataset: { autofocus: '1' } });

      /* when */
      const allDay = h('input', { type: 'checkbox', checked: st.allDay });
      const startDate = h('input', { class: 'cal-input', type: 'date', value: st.startDate, 'aria-label': 'Start date', required: true });
      const startTime = h('input', { class: 'cal-input', type: 'time', value: toTime(st.startMin), step: 300, 'aria-label': 'Start time' });
      const endDate = h('input', { class: 'cal-input', type: 'date', value: st.endDate, 'aria-label': 'End date', required: true });
      const endTime = h('input', { class: 'cal-input', type: 'time', value: toTime(st.endMin), step: 300, 'aria-label': 'End time' });
      const timeFields = [startTime, endTime];

      const readStart = () => (D.isValidDate(startDate.value) ? startDate.value : null);
      const duration = () => {
        // minutes between the current start and end (timed) or days (all-day)
        const sd = readStart();
        const ed = D.isValidDate(endDate.value) ? endDate.value : null;
        if (!sd || !ed) return null;
        if (st.allDay) return D.diffDays(ed, sd) * 1440;
        return D.diffDays(ed, sd) * 1440 + (fromTime(endTime.value) ?? 0) - (fromTime(startTime.value) ?? 0);
      };
      let lastDuration = duration();
      const keepDuration = () => {
        // Moving the start moves the end with it.
        const sd = readStart();
        if (!sd || lastDuration == null) return;
        if (st.allDay) {
          endDate.value = D.addDays(sd, Math.max(0, Math.round(lastDuration / 1440)));
        } else {
          const startMinutes = fromTime(startTime.value) ?? 0;
          const total = startMinutes + Math.max(0, lastDuration);
          endDate.value = D.addDays(sd, Math.floor(total / 1440));
          endTime.value = toTime(((total % 1440) + 1440) % 1440);
        }
      };
      let previousStartDate = st.startDate;
      startDate.addEventListener('change', () => {
        const sd = readStart();
        if (!sd) return;
        // A single-weekday custom rule follows the start date.
        if (st.rule && st.rule.freq === 'WEEKLY' && st.rule.byDay && st.rule.byDay.length === 1 && st.rule.byDay[0] === D.dow(previousStartDate)) {
          st.rule.byDay = [D.dow(sd)];
          refreshRepeat();
        }
        previousStartDate = sd;
        keepDuration();
        refreshRepeatLabels();
      });
      startTime.addEventListener('change', keepDuration);
      const trackDuration = () => {
        lastDuration = duration();
      };
      endDate.addEventListener('change', trackDuration);
      endTime.addEventListener('change', trackDuration);

      const applyAllDay = () => {
        st.allDay = allDay.checked;
        for (const f of timeFields) f.parentElement.hidden = st.allDay;
        const options = st.allDay ? ALL_DAY_REMINDERS : TIMED_REMINDERS;
        st.reminders = st.reminders.filter((m) => options.includes(m));
        renderReminders();
        lastDuration = duration();
      };
      allDay.addEventListener('change', () => {
        if (allDay.checked && endDate.value === startDate.value) lastDuration = 0;
        else if (!allDay.checked && endDate.value && startDate.value && endDate.value < startDate.value) endDate.value = startDate.value;
        applyAllDay();
        if (!st.allDay && lastDuration != null && lastDuration < 15) {
          endTime.value = toTime(Math.min(1439, (fromTime(startTime.value) ?? 540) + prefs.defaultDuration));
          lastDuration = duration();
        }
      });

      /* repeat */
      const repeat = h('select', { class: 'cal-select', 'aria-label': 'Repeat' });
      const custom = h('div', { class: 'cal-sub-panel', hidden: true });
      const ends = h('div', { class: 'cal-sub-panel', hidden: true });

      const everyN = h('input', { class: 'cal-input num', type: 'number', min: 1, max: 99, value: st.rule ? st.rule.interval : 1, 'aria-label': 'Repeat every' });
      const unit = h('select', { class: 'cal-select', 'aria-label': 'Repeat unit' }, [['DAILY', 'day'], ['WEEKLY', 'week'], ['MONTHLY', 'month'], ['YEARLY', 'year']].map(([v, l]) => h('option', { value: v }, l)));
      const dayButtons = [0, 1, 2, 3, 4, 5, 6].map((d) => {
        const b = h('button', { type: 'button', 'aria-pressed': 'false', 'aria-label': D.dayName(d), onclick: () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); } }, D.dayName(d, true).slice(0, 2));
        b.dataset.dow = d;
        return b;
      });
      const weekdays = h('div', { class: 'cal-weekdays', role: 'group', 'aria-label': 'Repeat on' }, dayButtons);
      const monthlyPattern = h('select', { class: 'cal-select', 'aria-label': 'Monthly pattern' });
      const customRows = {
        every: h('div', { class: 'cal-inline' }, 'Repeat every', everyN, unit),
        weekdays,
        monthly: h('div', { class: 'cal-inline' }, 'On', monthlyPattern)
      };
      custom.append(customRows.every, customRows.weekdays, customRows.monthly);

      const endsKind = h('select', { class: 'cal-select', 'aria-label': 'Repeat ends' }, [['never', 'Never'], ['on', 'On date'], ['after', 'After']].map(([v, l]) => h('option', { value: v }, l)));
      const endsDate = h('input', { class: 'cal-input', type: 'date', 'aria-label': 'Repeat until' });
      const endsCount = h('input', { class: 'cal-input num', type: 'number', min: 1, max: 999, value: 10, 'aria-label': 'Number of times' });
      const endsDateWrap = h('span', { hidden: true }, endsDate);
      const endsCountWrap = h('span', { hidden: true }, endsCount, ' times');
      ends.append(h('div', { class: 'cal-inline' }, 'Ends', endsKind, endsDateWrap, endsCountWrap));
      endsKind.addEventListener('change', () => {
        endsDateWrap.hidden = endsKind.value !== 'on';
        endsCountWrap.hidden = endsKind.value !== 'after';
        if (endsKind.value === 'on' && !endsDate.value) endsDate.value = D.addMonths(readStart() || st.startDate, 3);
      });

      const refreshRepeatLabels = () => {
        const sd = readStart() || st.startDate;
        const current = repeat.value;
        const opts = repeatOptions(sd);
        repeat.replaceChildren(...opts.map(([v, l]) => h('option', { value: v }, l)));
        repeat.value = opts.some(([v]) => v === current) ? current : 'none';
        monthlyPattern.replaceChildren(...opts.filter(([v]) => v.startsWith('monthly-')).map(([v, l]) => h('option', { value: v }, l.replace('Every month ', ''))));
      };

      const refreshRepeat = () => {
        const sd = readStart() || st.startDate;
        const option = ruleToOption(st.rule, sd);
        refreshRepeatLabels();
        repeat.value = option;
        showRepeatPanels();
        if (st.rule) {
          everyN.value = st.rule.interval;
          unit.value = st.rule.freq;
          dayButtons.forEach((b) => b.setAttribute('aria-pressed', String((st.rule.byDay || [D.dow(sd)]).includes(Number(b.dataset.dow)))));
          const mode = Object.entries(MONTHLY_MODES).find(([, v]) => v === (st.rule.monthlyMode || 'date'));
          if (mode && [...monthlyPattern.options].some((o) => o.value === mode[0])) monthlyPattern.value = mode[0];
          endsKind.value = st.rule.count ? 'after' : st.rule.until ? 'on' : 'never';
          if (st.rule.count) endsCount.value = st.rule.count;
          if (st.rule.until) endsDate.value = st.rule.until;
          endsKind.dispatchEvent(new Event('change'));
        }
      };

      const showCustomParts = () => {
        weekdays.hidden = unit.value !== 'WEEKLY';
        customRows.monthly.hidden = unit.value !== 'MONTHLY';
        if (unit.value === 'WEEKLY' && !dayButtons.some((b) => b.getAttribute('aria-pressed') === 'true')) {
          dayButtons[D.dow(readStart() || st.startDate)].setAttribute('aria-pressed', 'true');
        }
      };
      unit.addEventListener('change', showCustomParts);
      function showRepeatPanels() {
        custom.hidden = repeat.value !== 'custom';
        ends.hidden = repeat.value === 'none';
        if (!custom.hidden) showCustomParts();
      }
      repeat.addEventListener('change', showRepeatPanels);
      refreshRepeat();

      // The rule the form currently describes (null = does not repeat).
      const collectRule = () => {
        const sd = readStart();
        const opt = repeat.value;
        if (opt === 'none' || !sd) return null;
        let rule;
        if (opt === 'daily') rule = { freq: 'DAILY', interval: 1 };
        else if (opt === 'weekly') rule = { freq: 'WEEKLY', interval: 1, byDay: [D.dow(sd)] };
        else if (opt === 'weekdays') rule = { freq: 'WEEKLY', interval: 1, byDay: [1, 2, 3, 4, 5] };
        else if (opt === 'yearly') rule = { freq: 'YEARLY', interval: 1 };
        else if (MONTHLY_MODES[opt]) rule = { freq: 'MONTHLY', interval: 1, monthlyMode: MONTHLY_MODES[opt] };
        else {
          const interval = Math.min(99, Math.max(1, Math.round(Number(everyN.value) || 1)));
          rule = { freq: unit.value, interval };
          if (unit.value === 'WEEKLY') rule.byDay = dayButtons.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => Number(b.dataset.dow));
          if (unit.value === 'MONTHLY') rule.monthlyMode = MONTHLY_MODES[monthlyPattern.value] || 'date';
        }
        if (endsKind.value === 'after') rule.count = Math.min(999, Math.max(1, Math.round(Number(endsCount.value) || 1)));
        if (endsKind.value === 'on' && D.isValidDate(endsDate.value)) rule.until = endsDate.value;
        return rule;
      };

      /* calendar, place, notes */
      const calSelect = h('select', { class: 'cal-select', 'aria-label': 'Calendar' }, writable.map((c) => h('option', { value: c.id }, c.name)));
      calSelect.value = writable.some((c) => c.id === base.calendarId) ? base.calendarId : writable[0] && writable[0].id;
      const location = h('input', { class: 'cal-input', type: 'text', maxLength: 200, value: base.location || '', placeholder: 'Add a place', 'aria-label': 'Location' });
      const description = h('textarea', { class: 'cal-textarea', maxLength: 5000, placeholder: 'Add notes or a link', 'aria-label': 'Description' });
      description.value = base.description || '';

      /* reminders */
      const chips = h('div', { class: 'cal-chips' });
      const addReminder = h('select', { class: 'cal-select', 'aria-label': 'Add a reminder', style: { maxWidth: '260px' } });
      function renderReminders() {
        const options = st.allDay ? ALL_DAY_REMINDERS : TIMED_REMINDERS;
        chips.replaceChildren(
          ...st.reminders.map((m) =>
            h('span', { class: 'cal-chip' }, describeReminder(m, st.allDay), h('button', { type: 'button', 'aria-label': `Remove reminder: ${describeReminder(m, st.allDay)}`, onclick: () => { st.reminders = st.reminders.filter((x) => x !== m); renderReminders(); } }, '✕'))
          )
        );
        const free = options.filter((m) => !st.reminders.includes(m));
        addReminder.replaceChildren(h('option', { value: '' }, st.reminders.length >= 5 ? 'Maximum reminders reached' : 'Add a reminder…'), ...free.map((m) => h('option', { value: String(m) }, describeReminder(m, st.allDay))));
        addReminder.disabled = st.reminders.length >= 5 || !free.length;
      }
      addReminder.addEventListener('change', () => {
        if (addReminder.value === '') return;
        st.reminders = [...st.reminders, Number(addReminder.value)].sort((a, b) => b - a);
        renderReminders();
      });
      renderReminders();

      /* colour */
      const colorRow = h('div', { class: 'cal-colors', role: 'radiogroup', 'aria-label': 'Color' });
      const paintColors = () => {
        colorRow.replaceChildren(
          h('button', { type: 'button', class: 'cal-color is-default', role: 'radio', 'aria-checked': String(!st.color), 'aria-label': 'Calendar color', title: 'Calendar color', onclick: () => { st.color = null; paintColors(); } }, 'auto'),
          ...COLORS.map((c) => h('button', { type: 'button', class: 'cal-color', role: 'radio', 'aria-checked': String(st.color === c), 'aria-label': c, style: { '--c': hexToRgb(c) }, onclick: () => { st.color = c; paintColors(); } }))
        );
      };
      paintColors();

      /* actions */
      const save = h('button', { class: 'cal-btn primary', type: 'submit' }, 'Save');
      const form = h(
        'form',
        { class: 'cal-form', noValidate: true },
        h('div', { class: 'cal-field' }, titleInput),
        h('label', { class: 'cal-check' }, allDay, 'All day'),
        h('div', { class: 'cal-row-fields' }, h('div', { class: 'cal-field' }, h('label', null, 'Starts'), startDate), h('div', { class: 'cal-field' }, h('label', null, 'Time'), startTime)),
        h('div', { class: 'cal-row-fields' }, h('div', { class: 'cal-field' }, h('label', null, 'Ends'), endDate), h('div', { class: 'cal-field' }, h('label', null, 'Time'), endTime)),
        h('div', { class: 'cal-field' }, h('label', null, 'Repeat'), repeat, custom, ends),
        h('div', { class: 'cal-field' }, h('label', null, 'Calendar'), calSelect),
        h('div', { class: 'cal-field' }, h('label', null, 'Location'), location),
        h('div', { class: 'cal-field' }, h('label', null, 'Description'), description),
        h('div', { class: 'cal-field' }, h('span', { class: 'cal-label' }, 'Reminders'), chips, addReminder),
        h('div', { class: 'cal-field' }, h('span', { class: 'cal-label' }, 'Color'), colorRow),
        err,
        h(
          'div',
          { class: 'cal-actions' },
          editing ? h('button', { class: 'cal-btn danger', type: 'button', onclick: () => close({ action: 'delete' }) }, 'Delete') : null,
          h('span', { class: 'grow' }),
          h('button', { class: 'cal-btn', type: 'button', onclick: () => close(null) }, 'Cancel'),
          save
        )
      );
      applyAllDay();

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const titleText = titleInput.value.trim();
        const sd = readStart();
        const ed = D.isValidDate(endDate.value) ? endDate.value : null;
        if (!titleText) return fail('Give the event a title.', titleInput);
        if (!sd) return fail('Choose a start date.', startDate);
        if (!ed) return fail('Choose an end date.', endDate);
        let start;
        let end;
        if (st.allDay) {
          if (ed < sd) return fail('The end date is before the start date.', endDate);
          start = sd;
          end = ed;
        } else {
          const a = fromTime(startTime.value);
          const b = fromTime(endTime.value);
          if (a == null) return fail('Choose a start time.', startTime);
          if (b == null) return fail('Choose an end time.', endTime);
          start = D.joinLocal(sd, a);
          end = D.joinLocal(ed, b);
          if (end < start) return fail('The event ends before it starts.', endTime);
        }
        const rule = collectRule();
        if (rule && rule.freq === 'WEEKLY' && !rule.byDay.length) return fail('Pick at least one day of the week.', weekdays);
        if (rule && rule.until && rule.until < sd) return fail('The repeat ends before the event starts.', endsDate);
        close({
          action: 'save',
          fields: {
            calendarId: calSelect.value,
            title: titleText,
            location: location.value.trim(),
            description: description.value.trim(),
            allDay: st.allDay,
            start,
            end,
            color: st.color,
            reminders: st.reminders,
            rrule: rule
          }
        });
      });
      function fail(message, field) {
        err.textContent = message;
        if (field && field.focus) field.focus();
      }
      form.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) form.requestSubmit();
      });
      return form;
    }
  });
}
