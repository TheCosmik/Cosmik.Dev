// Small dialogs: which occurrences, confirm, calendar editor, settings, shortcuts.
import * as D from './dates.js';
import { h, hexToRgb } from './util.js';
import { showDialog } from './modal.js';
import { COLORS } from './editor.js';

/* ---------- which occurrences? ---------- */

export function askScope({ verb, occ }) {
  const options = [
    ['this', 'This event', occ && occ.recurrenceId ? D.formatDateLong(occ.recurrenceId) : ''],
    ['following', 'This and following events', 'From this one onward'],
    ['all', 'All events', 'The whole series']
  ];
  return showDialog({
    title: `${verb} repeating event`,
    narrow: true,
    render: ({ close }) => {
      const radios = options.map(([value, label, note], i) =>
        h('label', { class: 'cal-radio' }, h('input', { type: 'radio', name: 'scope', value, checked: i === 0 }), h('span', null, label, note ? h('small', null, note) : null))
      );
      const ok = h('button', { class: 'cal-btn primary', type: 'submit' }, 'OK');
      return h(
        'form',
        {
          class: 'cal-form',
          onsubmit: (e) => {
            e.preventDefault();
            close(new FormData(e.target).get('scope'));
          }
        },
        ...radios,
        h('div', { class: 'cal-actions' }, h('span', { class: 'grow' }), h('button', { class: 'cal-btn', type: 'button', onclick: () => close(null) }, 'Cancel'), ok)
      );
    }
  });
}

export function confirmDialog({ title, message, confirmLabel = 'Confirm', danger = false }) {
  return showDialog({
    title,
    narrow: true,
    render: ({ close }) =>
      h(
        'div',
        { class: 'cal-form' },
        h('p', { class: 'cal-help', style: { fontSize: '14px', color: 'var(--text-dim)' } }, message),
        h('div', { class: 'cal-actions' }, h('span', { class: 'grow' }), h('button', { class: 'cal-btn', type: 'button', onclick: () => close(false) }, 'Cancel'), h('button', { class: `cal-btn ${danger ? 'danger' : 'primary'}`, type: 'button', dataset: { autofocus: '1' }, onclick: () => close(true) }, confirmLabel))
      )
  }).then((v) => Boolean(v));
}

/* ---------- calendars ---------- */

// Resolves to { action: 'save', name, color, shared } | { action: 'delete' } | null.
export function calendarDialog({ calendar }) {
  const editing = Boolean(calendar);
  let color = calendar ? calendar.color : COLORS[2];
  return showDialog({
    title: editing ? 'Edit calendar' : 'New calendar',
    narrow: true,
    render: ({ close }) => {
      const err = h('p', { class: 'cal-error', role: 'alert' });
      const name = h('input', { class: 'cal-input', type: 'text', maxLength: 40, value: calendar ? calendar.name : '', placeholder: 'Calendar name', 'aria-label': 'Name', dataset: { autofocus: '1' } });
      const shared = h('input', { type: 'checkbox', checked: calendar ? calendar.shared : false });
      const swatches = h('div', { class: 'cal-colors', role: 'radiogroup', 'aria-label': 'Color' });
      const paint = () =>
        swatches.replaceChildren(...COLORS.map((c) => h('button', { type: 'button', class: 'cal-color', role: 'radio', 'aria-checked': String(color === c), 'aria-label': c, style: { '--c': hexToRgb(c) }, onclick: () => { color = c; paint(); } })));
      paint();
      return h(
        'form',
        {
          class: 'cal-form',
          noValidate: true,
          onsubmit: (e) => {
            e.preventDefault();
            if (!name.value.trim()) {
              err.textContent = 'Give the calendar a name.';
              name.focus();
              return;
            }
            close({ action: 'save', name: name.value.trim(), color, shared: shared.checked });
          }
        },
        h('div', { class: 'cal-field' }, h('label', null, 'Name'), name),
        h('div', { class: 'cal-field' }, h('span', { class: 'cal-label' }, 'Color'), swatches),
        h('label', { class: 'cal-check' }, shared, 'Share with her (she can see and edit its events)'),
        err,
        h(
          'div',
          { class: 'cal-actions' },
          editing && !calendar.builtin ? h('button', { class: 'cal-btn danger', type: 'button', onclick: () => close({ action: 'delete' }) }, 'Delete') : null,
          h('span', { class: 'grow' }),
          h('button', { class: 'cal-btn', type: 'button', onclick: () => close(null) }, 'Cancel'),
          h('button', { class: 'cal-btn primary', type: 'submit' }, 'Save')
        )
      );
    }
  });
}

/* ---------- settings ---------- */

function timeZones(current) {
  let zones = [];
  try {
    zones = Intl.supportedValuesOf('timeZone');
  } catch {
    zones = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Anchorage', 'Pacific/Honolulu', 'Europe/London', 'Europe/Paris', 'Asia/Tokyo', 'Australia/Sydney', 'UTC'];
  }
  if (current && !zones.includes(current)) zones = [current, ...zones];
  return zones;
}

// Resolves to { prefs, tz } when saved, else null.
export function settingsDialog({ prefs, tz, role, reminders, loadFeeds, onTestReminder }) {
  return showDialog({
    title: 'Calendar settings',
    render: ({ close }) => {
      const sel = (label, node) => h('div', { class: 'cal-field' }, h('label', null, label), node);
      const select = (options, value) => {
        const s = h('select', { class: 'cal-select' }, options.map(([v, l]) => h('option', { value: String(v) }, l)));
        s.value = String(value);
        return s;
      };

      const tzSelect = role === 'owner' ? select(timeZones(tz).map((z) => [z, z.replace(/_/g, ' ')]), tz || 'UTC') : null;
      const weekStart = select([[0, 'Sunday'], [1, 'Monday'], [6, 'Saturday']], prefs.weekStart);
      const hour = select([['12', '12-hour (7:30 PM)'], ['24', '24-hour (19:30)']], prefs.hour12 ? '12' : '24');
      const weekends = h('input', { type: 'checkbox', checked: prefs.showWeekends });
      const length = select([[15, '15 minutes'], [30, '30 minutes'], [45, '45 minutes'], [60, '1 hour'], [90, '1.5 hours'], [120, '2 hours']], prefs.defaultDuration);
      const reminder = select([['', 'None'], [10, '10 minutes before'], [30, '30 minutes before'], [60, '1 hour before'], [1440, '1 day before']], prefs.defaultReminder == null ? '' : prefs.defaultReminder);
      const view = select([['month', 'Month'], ['week', 'Week'], ['day', 'Day'], ['agenda', 'Agenda']], prefs.view);

      /* feeds */
      const feeds = h('div', { class: 'cal-field' }, h('span', { class: 'cal-label' }, 'Phone calendar link'), h('p', { class: 'cal-help' }, 'Loading…'));
      loadFeeds()
        .then((f) => {
          const row = (label, url) => {
            const input = h('input', { class: 'cal-input', type: 'text', readOnly: true, value: url, 'aria-label': label });
            const copy = h('button', { class: 'cal-btn', type: 'button' }, 'Copy');
            copy.addEventListener('click', async () => {
              try {
                await navigator.clipboard.writeText(url);
              } catch {
                input.select();
                document.execCommand('copy');
              }
              copy.textContent = 'Copied';
              setTimeout(() => (copy.textContent = 'Copy'), 1500);
            });
            return h('div', { class: 'cal-field' }, h('span', { class: 'cal-help' }, label), h('div', { class: 'cal-copy-row' }, input, copy));
          };
          const parts = [];
          if (f.all) parts.push(row('All your calendars (keep this private)', f.all));
          if (f.shared) parts.push(row('Shared calendar only (OK to give her)', f.shared));
          if (!parts.length) parts.push(h('p', { class: 'cal-help' }, 'No link available yet.'));
          parts.push(h('p', { class: 'cal-help' }, 'Google Calendar: "Other calendars" → "From URL". iPhone: Settings → Calendar → Accounts → Add Subscribed Calendar. Anyone with a link can see those events, and Bills are never included.'));
          feeds.replaceChildren(h('span', { class: 'cal-label' }, 'Phone calendar link'), ...parts);
        })
        .catch(() => feeds.replaceChildren(h('span', { class: 'cal-label' }, 'Phone calendar link'), h('p', { class: 'cal-help' }, 'Could not load the link.')));

      /* reminders (owner only) */
      let reminderBlock = null;
      if (role === 'owner' && reminders) {
        const status = h('p', { class: 'cal-status-line' });
        const paint = (r) => {
          if (!reminders.webhookConfigured) {
            status.className = 'cal-status-line bad';
            status.textContent = 'Reminders need a Discord webhook, and none is set up yet.';
          } else if (r && r.ok === false) {
            status.className = 'cal-status-line bad';
            status.textContent = `Last attempt failed: ${r.detail}`;
          } else if (r) {
            status.className = 'cal-status-line good';
            status.textContent = `Last result: ${r.detail}`;
          } else {
            status.className = 'cal-status-line';
            status.textContent = 'Reminders are sent to your Discord channel.';
          }
        };
        paint(reminders.last);
        const test = h('button', { class: 'cal-btn', type: 'button' }, 'Send a test message');
        test.addEventListener('click', async () => {
          test.disabled = true;
          test.textContent = 'Sending…';
          try {
            const r = await onTestReminder();
            paint({ ok: r.ok, detail: r.detail });
          } catch (err) {
            paint({ ok: false, detail: err.message });
          }
          test.disabled = false;
          test.textContent = 'Send a test message';
        });
        reminderBlock = h('div', { class: 'cal-field' }, h('span', { class: 'cal-label' }, 'Discord reminders'), status, h('div', null, test), h('p', { class: 'cal-help' }, 'The test posts one message to your Discord. Reminders you set on events arrive there, and also on your phone if you subscribe to the calendar link.'));
      }

      const save = () => {
        close({
          tz: tzSelect ? tzSelect.value : tz,
          prefs: {
            ...prefs,
            weekStart: Number(weekStart.value),
            hour12: hour.value === '12',
            showWeekends: weekends.checked,
            defaultDuration: Number(length.value),
            defaultReminder: reminder.value === '' ? null : Number(reminder.value),
            view: view.value
          }
        });
      };
      return h(
        'form',
        { class: 'cal-form', onsubmit: (e) => { e.preventDefault(); save(); } },
        tzSelect ? sel('Time zone', tzSelect) : h('p', { class: 'cal-help' }, `Time zone: ${(tz || 'UTC').replace(/_/g, ' ')} (set by the calendar's owner)`),
        h('div', { class: 'cal-row-fields' }, sel('Week starts on', weekStart), sel('Time format', hour)),
        h('div', { class: 'cal-row-fields' }, sel('Default event length', length), sel('Default reminder', reminder)),
        sel('Open the calendar in', view),
        h('label', { class: 'cal-check' }, weekends, 'Show weekends'),
        feeds,
        reminderBlock,
        h('p', { class: 'cal-help' }, 'Display settings are saved on this device only.'),
        h('div', { class: 'cal-actions' }, h('span', { class: 'grow' }), h('button', { class: 'cal-btn', type: 'button', onclick: () => close(null) }, 'Cancel'), h('button', { class: 'cal-btn primary', type: 'submit' }, 'Save'))
      );
    }
  });
}

/* ---------- shortcuts ---------- */

export function helpDialog() {
  const rows = [
    ['n', 'New event'],
    ['/', 'Search'],
    ['t', 'Go to today'],
    ['m  w  d  a', 'Month, week, day, agenda'],
    ['←  →  or  j  k', 'Previous / next'],
    ['q', 'Quick add'],
    ['?', 'This list'],
    ['Esc', 'Close a dialog or card'],
    ['Ctrl/⌘ + Enter', 'Save in the event form']
  ];
  return showDialog({
    title: 'Keyboard shortcuts',
    narrow: true,
    render: ({ close }) =>
      h('div', { class: 'cal-form' }, h('dl', { class: 'cal-keys' }, rows.flatMap(([k, v]) => [h('dt', null, h('kbd', null, k)), h('dd', { style: { margin: 0 } }, v)])), h('div', { class: 'cal-actions' }, h('span', { class: 'grow' }), h('button', { class: 'cal-btn primary', type: 'button', dataset: { autofocus: '1' }, onclick: () => close(null) }, 'Done')))
  });
}
