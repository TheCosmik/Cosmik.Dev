const linkList = document.getElementById('link-list');
const linkElements = {};

LINKS.forEach((link) => {
  const a = document.createElement('a');
  a.className = 'link-btn';
  a.href = link.url;
  if (!link.here) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  a.style.setProperty('--brand', link.color);
  a.innerHTML = `
    <span class="link-icon">${link.icon}</span>
    <span class="link-name">${link.name}</span>
  `;
  a.addEventListener('click', () => {
    fetch('/api/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true, // the page may be on its way out
      body: JSON.stringify({ link: link.name.toLowerCase() })
    }).catch(() => {});
  });
  linkList.appendChild(a);
  linkElements[link.name.toLowerCase()] = a;
});

fetch('/api/status')
  .then((res) => (res.ok ? res.json() : null))
  .then((status) => {
    if (!status) return;
    Object.entries(status).forEach(([platform, isLive]) => {
      const el = linkElements[platform];
      if (el && isLive) {
        const badge = document.createElement('span');
        badge.className = 'live-badge';
        badge.innerHTML = '<span class="live-dot"></span>LIVE';
        el.appendChild(badge);
      }
    });
  })
  .catch(() => {});

const modal = document.getElementById('unlock-modal');
const panel = document.querySelector('.unlock-panel');
const form = document.getElementById('unlock-form');
const input = document.getElementById('unlock-password');
const message = document.getElementById('unlock-message');
const closeBtn = document.getElementById('unlock-close');
const submitBtn = form.querySelector('button[type="submit"]');

function openModal() {
  modal.classList.add('open');
  message.classList.remove('show', 'granted');
  input.value = '';
  setTimeout(() => input.focus(), 60);
}

function closeModal() {
  modal.classList.remove('open');
}

// The unlock box has no visible entry point: it opens after Right, Right, Left,
// Right (arrow keys on a keyboard, or swipes on a touch screen).
const UNLOCK_SEQUENCE = ['right', 'right', 'left', 'right'];
let recentMoves = [];

function registerMove(move) {
  if (modal.classList.contains('open')) return;
  recentMoves.push(move);
  recentMoves = recentMoves.slice(-UNLOCK_SEQUENCE.length);
  if (recentMoves.join() === UNLOCK_SEQUENCE.join()) {
    recentMoves = [];
    openModal();
  }
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') registerMove('right');
  else if (e.key === 'ArrowLeft') registerMove('left');
  else if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) recentMoves = [];
});

let swipeStart = null;
window.addEventListener('touchstart', (e) => {
  swipeStart = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
}, { passive: true });
window.addEventListener('touchend', (e) => {
  if (!swipeStart) return;
  const dx = e.changedTouches[0].clientX - swipeStart.x;
  const dy = e.changedTouches[0].clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  registerMove(dx > 0 ? 'right' : 'left');
}, { passive: true });

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const value = input.value.trim();
  submitBtn.disabled = true;

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: value })
    });

    if (res.status === 429) {
      message.textContent = 'TOO MANY ATTEMPTS';
      message.classList.remove('granted');
      message.classList.add('show');
      input.value = '';
      submitBtn.disabled = false;
      return;
    }

    if (!res.ok) throw new Error('denied');

    const { role } = await res.json().catch(() => ({}));
    message.textContent = 'ACCESS GRANTED';
    message.classList.add('show', 'granted');
    setTimeout(() => {
      window.location.href = role === 'guest' ? '/watchlist' : '/home';
    }, 600);
  } catch {
    message.textContent = 'ACCESS DENIED';
    message.classList.remove('granted');
    message.classList.add('show');
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    input.value = '';
    input.focus();
    submitBtn.disabled = false;
  }
});
