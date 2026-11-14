// Promise-based dialogs: showDialog({ title, render }) resolves with whatever
// the dialog passes to close(), or null if it is dismissed.
import { h } from './util.js';

const stack = [];

export const dialogOpen = () => stack.length > 0;

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function showDialog({ title, narrow = false, render, focus = true }) {
  return new Promise((resolve) => {
    const previous = document.activeElement;
    const overlay = h('div', { class: 'cal-overlay' });
    const dialog = h('div', { class: `cal-dialog${narrow ? ' narrow' : ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    let closed = false;

    const entry = { overlay };
    const close = (value = null) => {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKey, true);
      const at = stack.indexOf(entry);
      if (at !== -1) stack.splice(at, 1);
      overlay.remove();
      if (previous && previous.focus && document.contains(previous)) previous.focus({ preventScroll: true });
      resolve(value);
    };

    const onKey = (e) => {
      if (stack[stack.length - 1] !== entry) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close(null);
      } else if (e.key === 'Tab') {
        const items = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    dialog.append(h('button', { class: 'cal-dialog-x', type: 'button', 'aria-label': 'Close', onclick: () => close(null) }, '×'), h('h2', null, title), render({ close, dialog }));
    overlay.append(dialog);
    // mousedown (not click) so selecting text and releasing outside never closes it
    overlay.addEventListener('mousedown', (e) => {
      if (e.target === overlay) close(null);
    });
    stack.push(entry);
    document.addEventListener('keydown', onKey, true);
    document.body.append(overlay);
    if (focus) {
      const target = dialog.querySelector('[data-autofocus]') || dialog.querySelector('input:not([type="checkbox"]), select, textarea, button:not(.cal-dialog-x)');
      if (target) target.focus({ preventScroll: true });
    }
  });
}
