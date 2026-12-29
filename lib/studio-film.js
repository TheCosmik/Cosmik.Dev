// What is showing in the studio's movie theater, and where it has got to. The room server keeps one of these for
// everybody; a player on their own keeps one for themselves.
// Friends are untrusted, so a link is taken apart here and only its checked parts are passed on.

export const LEAD = 5; // seconds of countdown before a movie, while the lights go down
const DAY = 86400;
const secs = (t) => { const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(t || ''); return m ? Math.min(DAY, (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0)) : 0; };

/** { t: 'yt', id, at } for YouTube, { t: 'file', u } for a link straight to a video, or null. */
export function readLink(text) {
  if (typeof text !== 'string' || text.length > 1200) return null;
  let u;
  try { u = new URL(/^[a-z][a-z\d+.-]*:/i.test(text.trim()) ? text.trim() : `https://${text.trim()}`); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  if (/^((www|m|music)\.)?youtube(-nocookie)?\.com$/.test(host) || host === 'youtu.be') {
    const id = host === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') || /^\/(?:embed|shorts|live|v)\/([\w-]+)/.exec(u.pathname)?.[1];
    return /^[\w-]{11}$/.test(id || '') ? { t: 'yt', id, at: secs(u.searchParams.get('t') || u.searchParams.get('start')) } : null;
  }
  // Every player's browser will ask for this address, so it has to be an ordinary public one, and never this site itself.
  if (u.protocol !== 'https:' || u.username || u.password || u.port || !/^([a-z\d-]+\.)+[a-z][a-z\d-]*$/.test(host) || /(^|\.)(cosmik\.dev|localhost|local|internal|lan|home|test|arpa)$/.test(host)) return null;
  if (host === 'www.dropbox.com') { u.hostname = 'dl.dropboxusercontent.com'; u.searchParams.delete('dl'); }
  u.hash = '';
  return u.pathname.length > 1 && u.href.length <= 1200 ? { t: 'file', u: u.href } : null;
}

export class Film {
  /** s: { v, n, on, pos, from, at, by }. pos seconds in at the moment `at`. Before `from` is the countdown. */
  constructor(now = Date.now, s = null) { this.now = now; this.s = s; }
  get pos() { const { s } = this; return !s ? 0 : s.on ? s.pos + (this.now() - s.at) / 1000 : s.pos; }
  /** Someone pressed something. True if that changed anything. */
  handle(m, by = '') {
    const { s } = this, set = (o) => { this.s = { ...this.s, pos: this.pos, ...o, at: this.now() }; return true; };
    if (m?.a === 'load') { const v = readLink(m.u); if (!v) return false; this.s = { v, n: (s?.n || 0) + 1, on: true, pos: (v.at || 0) - LEAD, from: v.at || 0, at: this.now(), by }; return true; }
    if (!s) return false;
    if (m.a === 'play') return !s.on && set({ on: true });
    if (m.a === 'pause') return s.on && set({ on: false });
    if (m.a === 'seek' && typeof m.p === 'number' && m.p >= 0 && m.p <= DAY) return set({ pos: m.p, from: 0 });
    if (m.a === 'stop') { this.s = null; return true; }
    return false;
  }
  /** What the players are told: where it is right now, so their clocks do not matter. */
  view() { const { s } = this; return s && { v: s.v, n: s.n, on: s.on, pos: Math.round(this.pos * 1000) / 1000, from: s.from, by: s.by }; }
}
