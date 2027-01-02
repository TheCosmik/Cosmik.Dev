// One shared visit to the studio game: the temporary invite link, and who is walking around.
// Guests are untrusted. Everything they send is checked here before anyone else sees it.
import { timingSafeStringEqual } from '../lib/verify-session.js';
import { Tables } from '../lib/studio-tables.js';
import { Film } from '../lib/studio-film.js';
import { Ink, cleanInk } from '../lib/studio-ink.js';

const MAX_HOURS = 12;
const EMPTY_MINUTES = 10; // how long the link lasts once the owner has left
const MAX_PLAYERS = 16;
const ENDED = 4001;

const json = (data) => new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
const num = (v, max) => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= max;
const nums = (a, count, max) => Array.isArray(a) && a.length === count && a.every((v) => num(v, max));
const ids = (a, count) => Array.isArray(a) && a.length > 0 && a.length <= count && a.every((v) => Number.isInteger(v) && v >= 0 && v < 200); // things in the rage room

function cleanName(name, role) {
  const n = String(name || '').normalize('NFKC').replace(/[^\p{L}\p{N}\p{P}\p{S} ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 20) || 'Guest';
  return role !== 'owner' && /^c[o0]sm[i1l]+k$/i.test(n) ? 'Not Cosmik' : n;
}

// Chat is plain text: no line breaks, control characters or direction tricks.
const cleanChat = (t) => (typeof t === 'string' ? t.normalize('NFC').replace(/[\p{Cc}\p{Cs}\u2028\u2029\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) : '');

// Voice chat: browsers introduce themselves to each other through here. The sound itself never comes this way.
const CALL = { offer: 6000, answer: 6000, 'ice-o': 600, 'ice-a': 600, bye: 0 };

// What someone looks like: how many choices there are for each part (LOOK in the game's people.js).
const WEAR = [5, 8, 5, 11, 3, 2, 3, 2, 8];
const cleanWear = (w) => (Array.isArray(w) && w.length === WEAR.length && w.every((v, i) => Number.isInteger(v) && v >= 0 && v < WEAR[i]) ? w : undefined);

// Things from the spawn menu, a few in one message. Each is a flat list: new ones are number, kind, colour, state, claim; moved ones are whose, number, claim, state.
// Both end with x, y, z and four numbers for how it is turned. The kinds are TYPES in the game's props-rules.js.
const whole = (v, max) => Number.isInteger(v) && v >= 0 && v < max, isId = (v) => typeof v === 'string' && /^[0-9a-f]{8}$/.test(v);
const things = (l, long, moved) => Array.isArray(l) && l.length > 0 && l.length <= 14 && l.every((t) => Array.isArray(t) && t.length === long
  && (moved ? isId(t[0]) && whole(t[1], 1e5) && whole(t[2], 1e6 + 1) && whole(t[3], 4) : whole(t[0], 1e5) && whole(t[1], 37) && whole(t[2], 8) && whole(t[3], 4) && whole(t[4], 1e6 + 1))
  && nums(t.slice(-7, -4), 3, 5000) && nums(t.slice(-4), 4, 1.01));

// The game console in the game studio, see tv.js in the game. Who sits where, how a race starts, and where the karts are.
const okId = (v) => v === 'me' || isId(v);
function cleanTv(e) {
  const at = { k: 'tv', a: e.a };
  if (e.a === 'st') return ['home', 'side', 'pick', 'track', 'load', 'race', 'cuckoo'].includes(e.m) && whole(e.t, 3) && whole(e.d, 3) && (e.h === null || okId(e.h)) && Array.isArray(e.s) && e.s.length === 4 && e.s.every((s) => s === 0 || (Array.isArray(s) && s.length === 4 && okId(s[0]) && whole(s[1], 12) && whole(s[2], 12) && whole(s[3], 2))) ? { ...at, m: e.m, t: e.t, d: e.d, h: e.h, s: e.s } : null;
  if (e.a === 'host') return okId(e.h) ? { ...at, h: e.h } : null;
  if (e.a === 'me') return e.n === -1 ? { ...at, n: -1 } : whole(e.n, 4) && whole(e.c, 12) && whole(e.w, 12) && typeof e.r === 'boolean' ? { ...at, n: e.n, c: e.c, w: e.w, r: e.r } : null;
  if (e.a === 'go') return whole(e.t, 3) && whole(e.d, 3) && whole(e.s, 1e6) && Array.isArray(e.l) && e.l.length === 8 && e.l.every((o) => Array.isArray(o) && o.length === 3 && (o[0] === 0 || okId(o[0])) && whole(o[1], 12) && whole(o[2], 12)) && (e.e === undefined || num(e.e, 3600)) ? { ...at, t: e.t, d: e.d, s: e.s, l: e.l, ...(e.e === undefined ? {} : { e: e.e }) } : null;
  if (e.a === 'p') return Array.isArray(e.l) && e.l.length > 0 && e.l.length <= 8 && e.l.every((p) => nums(p, 14, 5000) && whole(p[0], 8)) ? { ...at, l: e.l } : null;
  if (e.a === 'th') { const o = e.o; return o && ['paint', 'jelly', 'duck'].includes(o.k) && whole(o.by, 8) && typeof o.id === 'string' && /^\d\.\d{1,5}$/.test(o.id) && nums([o.x, o.z, o.vx, o.vz], 4, 5000) && whole(o.i, 5000) && (o.to === undefined || (Number.isInteger(o.to) && o.to >= -1 && o.to < 8)) ? { ...at, o: { k: o.k, by: o.by, id: o.id, x: o.x, z: o.z, vx: o.vx, vz: o.vz, i: o.i, ...(o.to === undefined ? {} : { to: o.to }) } } : null; }
  if (e.a === 'hit') return typeof e.i === 'string' && /^\d\.\d{1,5}$/.test(e.i) ? { ...at, i: e.i } : null;
  if (e.a === 'horn' || e.a === 'box') return whole(e.n, e.a === 'box' ? 40 : 8) ? { ...at, n: e.n } : null;
  return e.a === 'fin' && whole(e.n, 8) && num(e.t, 3600) && e.t > 0 ? { ...at, n: e.n, t: e.t } : null;
}

// Cuckoo! on the same TV: who plays, asking the host, what the host decided, where everybody is, and all of it for a latecomer.
const birds = (l, min) => Array.isArray(l) && l.length >= min && l.length <= 10 && l.every((o) => Array.isArray(o) && o.length === 2 && (o[0] === 0 || okId(o[0])) && whole(o[1], 10)), odd = (v, n) => v === -1 || whole(v, n);
function cleanDeed(e, words) {
  if (!e || !words.includes(e.w) || !whole(e.n, 10)) return null; const o = { w: e.w, n: e.n };
  for (const [k, n] of [['m', 10], ['i', 14], ['r', 9], ['y', 4]]) if (e[k] !== undefined) { if (!odd(e[k], n)) return null; o[k] = e[k]; }
  if (e.s !== undefined) { if (!['found', 'was', 'saw', 'with', 'sus', 'ok', 'caught', 'tube', 'none', 'not', 'bell'].includes(e.s)) return null; o.s = e.s; }
  for (const k of ['x', 'z']) if (e[k] !== undefined) { if (!num(e[k], 100)) return null; o[k] = e[k]; }
  return o;
}
function cleanPack(h) {
  const ok = h && ['who', 'play', 'meet', 'out', 'over'].includes(h.h) && num(h.t, 9999) && Array.isArray(h.p) && h.p.length <= 10 && h.p.every((p) => Array.isArray(p) && p.length === 6 && (p[0] === 0 || okId(p[0])) && whole(p[1], 10) && whole(p[2], 2) && num(p[3], 100) && num(p[4], 100) && typeof p[5] === 'string' && /^[0-2]{0,13}$/.test(p[5])) && Array.isArray(h.b) && h.b.length <= 10 && h.b.every((b) => nums(b, 3, 100) && whole(b[0], 10)) && Array.isArray(h.v) && h.v.length <= 10 && h.v.every((v) => Array.isArray(v) && v.length === 2 && whole(v[0], 10) && odd(v[1], 10)) && Array.isArray(h.m) && h.m.length === 2 && h.m.every((v) => odd(v, 10)) && odd(h.u, 10);
  return ok ? { h: h.h, t: h.t, p: h.p, b: h.b, v: h.v, m: h.m, u: h.u } : null;
}
function cleanCuckoo(e) {
  const at = { k: 'cu', a: e.a }, set = () => whole(e.s, 1e6) && birds(e.l, 1) && [1, 2].includes(e.c) && [3, 5, 7].includes(e.q);
  if (e.a === 'who') return birds(e.l, 0) && [6, 8, 10].includes(e.n) && [1, 2].includes(e.c) && [3, 5, 7].includes(e.q) ? { ...at, l: e.l, n: e.n, c: e.c, q: e.q } : null;
  if (e.a === 'me') return odd(e.b, 10) ? { ...at, b: e.b } : null; if (e.a === 'ask') return at;
  if (e.a === 'go') return set() ? { ...at, s: e.s, l: e.l, c: e.c, q: e.q } : null;
  if (e.a === 'snap') { const h = cleanPack(e.h); return h && set() ? { ...at, s: e.s, l: e.l, c: e.c, q: e.q, h } : null; }
  if (e.a === 'do' || e.a === 'ev') { const d = cleanDeed(e.e, e.a === 'do' ? ['hit', 'found', 'bell', 'vote', 'say', 'job', 'sab', 'shut', 'mend', 'tube'] : ['hit', 'meet', 'vote', 'say', 'job', 'sab', 'shut', 'mend', 'tube', 'out', 'play', 'over', 'burst']); return d ? { ...at, e: d } : null; }
  return e.a === 'p' && Array.isArray(e.l) && e.l.length > 0 && e.l.length <= 10 && e.l.every((p) => nums(p, 5, 100) && whole(p[0], 10)) ? { ...at, l: e.l } : null;
}

// Only these shapes are passed on, rebuilt field by field.
function cleanEvent(e) {
  if (e?.k === 'swing') return { k: 'swing' };
  if (e?.k === 'hold' && Number.isInteger(e.n) && e.n >= -1 && e.n < 9) return { k: 'hold', n: e.n };
  if (e?.k === 'pen' && [-1, 0, 1, 2, 3].includes(e.n)) return { k: 'pen', n: e.n }; // a marker or the eraser from the whiteboard
  if (e?.k === 'smash' && ids(e.i, 60) && num(e.d, 5) && e.d > 0 && nums(e.v, 2, 1.01)) return { k: 'smash', i: e.i, d: e.d, v: e.v };
  if (e?.k === 'pong') { // ping-pong in the lounge
    if (e.a === 'sit' && [-1, 0, 1].includes(e.s)) return { k: 'pong', a: 'sit', s: e.s };
    if (e.a === 'pad' && nums(e.p, 2, 3)) return { k: 'pong', a: 'pad', p: e.p };
    if (e.a === 'hit' && nums(e.p, 3, 9) && nums(e.v, 3, 30)) return { k: 'pong', a: 'hit', p: e.p, v: e.v };
    if (e.a === 'pt' && nums(e.s, 2, 99) && e.s.every((v) => Number.isInteger(v) && v >= 0) && [0, 1].includes(e.w) && ['out', 'miss'].includes(e.y)) return { k: 'pong', a: 'pt', s: e.s, w: e.w, y: e.y };
    if (e.a === 'new') return { k: 'pong', a: 'new' };
    return null;
  }
  if (e?.k === 'arc' && [0, 1, 2].includes(e.g) && Number.isInteger(e.s) && e.s > 0 && e.s < 1e7) return { k: 'arc', g: e.g, s: e.s, old: e.old === true };
  if (e?.k === 'out') return { k: 'out' };
  if (e?.k === 'won' && num(e.s, 3600) && e.s > 0) return { k: 'won', s: e.s };
  if (e?.k === 'red') { // red light, green light: a round starts, is under way, or is called off
    if (e.a === 'reset') return { k: 'red', a: 'reset' };
    if ((e.a === 'go' || e.a === 'on') && Number.isInteger(e.s) && e.s >= 0 && e.s < 1e6) return e.a === 'go' ? { k: 'red', a: 'go', s: e.s } : Number.isInteger(e.t) && e.t >= 0 && e.t < 4e5 ? { k: 'red', a: 'on', s: e.s, t: e.t } : null;
    return null;
  }
  if (e?.k === 'gnome') { // the scuba gnome from the fish tank
    if (e.a === 'take' || e.a === 'home') return { k: 'gnome', a: e.a };
    if (e.a === 'throw' && nums(e.p, 3, 100) && nums(e.v, 3, 15)) return { k: 'gnome', a: 'throw', p: e.p, v: e.v };
    if (e.a === 'lie' && nums(e.p, 3, 100)) return { k: 'gnome', a: 'lie', p: e.p };
    if (e.a === 'mad') return Array.isArray(e.f) && e.f.length > 0 && e.f.length < 3 && e.f.every((i) => Number.isInteger(i) && i >= 0 && i < 200) ? { k: 'gnome', a: 'mad', f: [...e.f] } : null; // the red button
    return e.a === 'in' && num(e.x, 10) ? { k: 'gnome', a: 'in', x: e.x } : null;
  }
  if (e?.k === 'fish') { // fishing off the pier and in the pond
    if (e.a === 'rod' && [0, 1].includes(e.n)) return { k: 'fish', a: 'rod', n: e.n };
    if (e.a === 'cast' && nums(e.p, 2, 500)) return { k: 'fish', a: 'cast', p: e.p };
    if (e.a === 'hook' || e.a === 'in') return { k: 'fish', a: e.a };
    if (e.a === 'got' && Number.isInteger(e.f) && e.f >= 0 && e.f < 17 && num(e.w, 1000) && e.w > 0) return { k: 'fish', a: 'got', f: e.f, w: e.w, b: e.b === true };
    return null;
  }
  if (e?.k === 'cave') return [1, 2, 3].includes(e.p) ? { k: 'cave', p: e.p } : { k: 'cave' }; // someone opened the rocks, or the wall in the armory (1), or shut (2) or opened (3) the rocks from a car
  if (e?.k === 'car' && whole(e.n, 28)) { // the cars: which one, which seat, then x, z and heading, speed and steering; d: it is under the ground
    const d = e.d === 1 ? { d: 1 } : {};
    if ((e.a === 'on' || e.a === 'off') && whole(e.s, e.n < 10 ? 2 : 4) && nums(e.p, 3, 1800)) return { k: 'car', a: e.a, n: e.n, s: e.s, p: e.p, ...d };
    if (e.a === 'at' && nums(e.p, 5, 1800)) return { k: 'car', a: 'at', n: e.n, p: e.p, ...d };
    if (e.a === 'new' && e.n > 17 && whole(e.t, 18) && nums(e.p, 3, 1800)) return { k: 'car', a: 'new', n: e.n, t: e.t, p: e.p, ...d }; // from the spawn menu; t: what kind
    if (e.a === 'del' && e.n > 17) return { k: 'car', a: 'del', n: e.n };
    return e.a === 'honk' ? { k: 'car', a: 'honk', n: e.n } : null;
  }
  if (e?.k === 'heli') { // the helicopter: which seat, then x, y, z and heading, and how fast it moves along each; n: one from the spawn menu
    if (e.n !== undefined) {
      if (!whole(e.n, 5) || !e.n) return null;
      if (e.a === 'del') return { k: 'heli', n: e.n, a: 'del' };
      if (e.a === 'new') return nums(e.p, 4, 1800) && nums(e.h, 4, 1800) ? { k: 'heli', n: e.n, a: 'new', p: e.p, h: e.h } : null; // where it is, and where it was put
    }
    const which = e.n ? { n: e.n } : {};
    if ((e.a === 'on' || e.a === 'off') && whole(e.s, 4) && nums(e.p, 4, 1800)) return { k: 'heli', ...which, a: e.a, s: e.s, p: e.p };
    if (e.a === 'at' && nums(e.p, 7, 1800)) return { k: 'heli', ...which, a: 'at', p: e.p };
    return e.a === 'home' ? { k: 'heli', ...which, a: 'home' } : null;
  }
  if (e?.k === 'race') { // the race: the lights go out for everyone on the grid, or someone crossed the line after so many seconds in car n
    if (e.a === 'go') return { k: 'race', a: 'go' };
    return e.a === 'done' && num(e.t, 3600) && e.t > 20 && whole(e.n, 18) ? { k: 'race', a: 'done', t: e.t, n: e.n } : null;
  }
  if (e?.k === 'roof' && typeof e.on === 'boolean') return { k: 'roof', on: e.on }; // the music up there
  if (e?.k === 'ski') { // the jet ski: x, z and heading, then speed and steering
    if ((e.a === 'on' || e.a === 'off') && nums(e.p, 3, 500)) return { k: 'ski', a: e.a, p: e.p };
    if (e.a === 'at' && nums(e.p, 5, 500)) return { k: 'ski', a: 'at', p: e.p };
    if (e.a === 'home') return { k: 'ski', a: 'home' };
    return null;
  }
  if (e?.k === 'meet' && typeof e.on === 'boolean') return { k: 'meet', on: e.on };
  if (e?.k === 'aide' && typeof e.on === 'boolean') return { k: 'aide', on: e.on }; // the assistant walks in or out
  if (e?.k === 'seat') return e.p === null ? { k: 'seat', p: null } : nums(e.p, 4, 4000) ? { k: 'seat', p: e.p } : null; // any other seat: where it is
  if (e?.k === 'tv') return cleanTv(e); // the game console
  if (e?.k === 'cu') return cleanCuckoo(e);
  if (e?.k === 'wild') { // doors on the island of Drovna: one of them, or for someone new the ones that are not as they were
    if (whole(e.d, 2000) && typeof e.on === 'boolean') return { k: 'wild', d: e.d, on: e.on };
    return Array.isArray(e.l) && e.l.length > 0 && e.l.length <= 600 && e.l.every((v) => whole(v, 2000)) ? { k: 'wild', l: e.l } : null;
  }
  if (e?.k === 'switch' && Number.isInteger(e.n) && e.n >= 0 && e.n < 50 && typeof e.on === 'boolean') return { k: 'switch', n: e.n, on: e.on }; // a lamp, or the chest
  if (e?.k === 'chair' && typeof e.on === 'boolean') return { k: 'chair', on: e.on }; // the big chair in My Office
  if (e?.k === 'sit' && Number.isInteger(e.s) && e.s >= -1 && e.s < 300) return { k: 'sit', s: e.s }; // a seat in the theater
  if (e?.k === 'tee') { // the golf range: at a tee, a swing, the score, and leaving
    if (e.a === 'on' && Number.isInteger(e.b) && e.b >= 0 && e.b < 6) return { k: 'tee', a: 'on', b: e.b };
    if (e.a === 'hit' && [0, 1, 2, 3, 4].includes(e.c) && num(e.p, 1) && e.p >= 0 && num(e.y, 0.7) && num(e.e, 1)) return { k: 'tee', a: 'hit', c: e.c, p: e.p, y: e.y, e: e.e };
    if (e.a === 'pts' && [0, 1, 2, 3, 4, 5].includes(e.g) && Number.isInteger(e.n) && e.n >= 0 && e.n < 1e4 && Number.isInteger(e.s) && e.s >= 0 && e.s < 1e5) return { k: 'tee', a: 'pts', g: e.g, n: e.n, s: e.s };
    return e.a === 'off' ? { k: 'tee', a: 'off' } : null;
  }
  if (e?.k === 'prop') { // things from the spawn menu
    if (e.a === 'new' && things(e.l, 12, 0)) return { k: 'prop', a: 'new', l: e.l };
    if (e.a === 'at' && things(e.l, 11, 1)) return { k: 'prop', a: 'at', l: e.l };
    if (['del', 'boom', 'take'].includes(e.a) && isId(e.m) && whole(e.n, 1e5)) return { k: 'prop', a: e.a, m: e.m, n: e.n };
    return e.a === 'clear' ? { k: 'prop', a: 'clear', all: e.all === true } : null;
  }
  if (e?.k === 'mend') return { k: 'mend' };
  if (e?.k === 'rubble' && ids(e.b, 200)) return { k: 'rubble', b: e.b };
  if (e?.k === 'shot' && nums(e.b, 3, 900)) return { k: 'shot', b: e.b };
  if (e?.k === 'lift' && [0, 1].includes(e.c) && whole(e.a, 10) && whole(e.b, 10)) return { k: 'lift', c: e.c, a: e.a, b: e.b };
  if (e?.k === 'feed' && nums(e.f, 3, 20) && num(e.x, 6)) return { k: 'feed', f: e.f, x: e.x };
  if (e?.k === 'punch' && typeof e.w === 'string' && /^[\w-]{1,40}\/\d{1,2}$/.test(e.w) && nums(e.d, 2, 1.01) && num(e.f, 1.4)) return { k: 'punch', w: e.w, d: e.d, f: e.f };
  return null;
}

export class StudioRoom {
  constructor(state) {
    this.state = state;
    this.rate = new Map(); // by visitor id
    this.film = new Film();
    this.ink = new Ink();
    state.blockConcurrencyWhile(async () => { this.film.s = (await state.storage.get('film')) || null; this.ink = new Ink(JSON.parse((await state.storage.get('ink')) || '[]')); });
    // Shared casino tables live in memory. A slow heartbeat keeps this object awake while anyone is at one.
    this.tables = new Tables({ tell: (m) => { this.others(null, m); this.beat(); }, later: (fn, ms) => { const t = setTimeout(fn, ms); return () => clearTimeout(t); } });
  }

  async invite() {
    const i = await this.state.storage.get('invite');
    return i && i.until > Date.now() ? i : null;
  }

  async fetch(request) {
    const { pathname, searchParams } = new URL(request.url);
    if (pathname === '/check') {
      const i = await this.invite();
      return json({ ok: Boolean(i) && (await timingSafeStringEqual(searchParams.get('token') || '', i.token)) });
    }
    if (pathname === '/invite') {
      if (request.method === 'POST') {
        const { on } = await request.json();
        if (!on) await this.end();
        else if (!(await this.invite())) {
          const token = [...crypto.getRandomValues(new Uint8Array(18))].map((b) => b.toString(16).padStart(2, '0')).join('');
          await this.state.storage.put('invite', { token, until: Date.now() + MAX_HOURS * 3600e3 });
          await this.plan();
        }
      }
      const i = await this.invite();
      return json(i ? { on: true, token: i.token, until: i.until } : { on: false });
    }
    if (pathname === '/room') {
      const role = request.headers.get('X-Studio-Role') === 'owner' ? 'owner' : 'guest';
      if (!(await this.invite())) return new Response('ended', { status: 410 });
      if (this.state.getWebSockets().length >= MAX_PLAYERS) return new Response('full', { status: 503 });
      const [client, server] = Object.values(new WebSocketPair());
      this.state.acceptWebSocket(server);
      server.serializeAttachment({ role, id: crypto.randomUUID().slice(0, 8) });
      return new Response(null, { status: 101, webSocket: client });
    }
    return new Response('not found', { status: 404 });
  }

  // Close at the time limit, or sooner if the owner has been gone for a while.
  async plan(leaving) {
    const i = await this.invite();
    if (!i) return;
    const here = this.state.getWebSockets().some((ws) => ws !== leaving && ws.deserializeAttachment()?.role === 'owner');
    await this.state.storage.setAlarm(here ? i.until : Math.min(i.until, Date.now() + EMPTY_MINUTES * 60e3));
  }
  async alarm() { await this.end(); }
  async end() {
    await this.state.storage.delete('invite');
    await this.state.storage.delete('film');
    this.film.s = null;
    clearTimeout(this.inkLater); this.inkLater = null;
    await this.state.storage.delete('ink');
    this.ink.wipe();
    await this.state.storage.deleteAlarm();
    for (const ws of this.state.getWebSockets()) ws.close(ENDED, 'ended');
  }

  // The whiteboard is written down two seconds after the last stroke. The timer also keeps this object awake until then.
  keepInk() {
    clearTimeout(this.inkLater);
    this.inkLater = setTimeout(() => { this.inkLater = null; this.state.storage.put('ink', JSON.stringify(this.ink.list)); }, 2000);
  }

  others(except, message) {
    const text = JSON.stringify(message);
    for (const ws of this.state.getWebSockets()) {
      if (ws === except || !ws.deserializeAttachment()?.name) continue;
      try { ws.send(text); } catch { /* already closing */ }
    }
  }

  beat() {
    if (this.tables.busy && !this.pulse) this.pulse = setInterval(() => this.beat(), 5000);
    else if (!this.tables.busy && this.pulse) { clearInterval(this.pulse); this.pulse = null; }
  }

  // Eight chat messages in ten seconds is plenty.
  chatty(id) {
    const now = Date.now(), r = this.rate.get(id);
    r.chat = (r.chat || []).filter((t) => now - t < 10000);
    if (r.chat.length >= 8) return true;
    r.chat.push(now);
    return false;
  }

  tooFast(id) {
    const now = Date.now(), r = this.rate.get(id) || { from: now, n: 0 };
    if (now - r.from > 5000) { r.from = now; r.n = 0; }
    r.n++;
    this.rate.set(id, r);
    return r.n > 200;
  }

  async webSocketMessage(ws, raw) {
    const me = ws.deserializeAttachment();
    if (!me || me.out) return;
    if (typeof raw !== 'string' || raw.length > (raw.startsWith('{"t":"rtc"') ? 8000 : 1500) || this.tooFast(me.id)) {
      ws.serializeAttachment({ ...me, out: true });
      this.rate.delete(me.id);
      return ws.close(1008, 'too much');
    }
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (!m) return;
    if (m.t === 'hi') {
      if (me.name) return;
      const view = (a) => ({ id: a.id, name: a.name, role: a.role, look: a.look, wear: a.wear, p: a.p, mic: a.mic === true });
      const players = this.state.getWebSockets().filter((o) => o !== ws).map((o) => o.deserializeAttachment()).filter((a) => a?.name).map(view);
      me.name = cleanName(m.name, me.role);
      me.look = crypto.getRandomValues(new Uint8Array(1))[0] % 60;
      me.wear = cleanWear(m.wear);
      ws.serializeAttachment(me);
      ws.send(JSON.stringify({ t: 'you', id: me.id, players }));
      for (const s of this.tables.all()) ws.send(JSON.stringify({ t: 'tab', s }));
      ws.send(JSON.stringify({ t: 'film', s: this.film.view(), hi: true }));
      ws.send(JSON.stringify({ t: 'ink', all: this.ink.list }));
      this.others(ws, { t: 'join', p: view(me) });
      if (me.role === 'owner') await this.plan();
      return;
    }
    if (!me.name) return;
    if (m.t === 'p' && (nums(m.p, 4, 1e4) || nums(m.p, 5, 1e4))) {
      const p = [[m.p[0], m.p[4] === 8 ? 800 : 245], [m.p[1], 220], [m.p[2], 1800]].map(([v, far]) => Math.max(-far, Math.min(far, v))).concat(m.p[3], [1, 2, 3, 4, 5, 6, 7, 8].includes(m.p[4]) ? m.p[4] : 0); // the last number is the floor
      ws.serializeAttachment({ ...me, p });
      this.others(ws, { t: 'p', id: me.id, p });
    } else if (m.t === 'ev') {
      const e = cleanEvent(m.e);
      if (e && (!['meet', 'aide'].includes(e.k) || me.role === 'owner') && !(e.k === 'prop' && e.all && me.role !== 'owner')) this.others(ws, { t: 'ev', id: me.id, e });
    } else if (m.t === 'ink') {
      const l = m.wipe === true ? null : cleanInk(m.l);
      if (m.wipe !== true && !l) return;
      if (l) this.ink.add(l); else this.ink.wipe();
      this.others(ws, l ? { t: 'ink', id: me.id, l } : { t: 'ink', id: me.id, wipe: true });
      this.keepInk();
    } else if (m.t === 'film') {
      if (!this.film.handle(m, me.name)) return;
      this.others(null, { t: 'film', s: this.film.view() });
      await (this.film.s ? this.state.storage.put('film', this.film.s) : this.state.storage.delete('film'));
    } else if (m.t === 'tab') this.tables.handle(me.id, me.name, m);
    else if (m.t === 'say') {
      const text = cleanChat(m.text);
      if (!text) return;
      if (this.chatty(me.id)) ws.send(JSON.stringify({ t: 'slow' }));
      else {
        ws.send(JSON.stringify({ t: 'said', text }));
        this.others(ws, { t: 'say', id: me.id, text });
      }
    } else if (m.t === 'wear') {
      const w = cleanWear(m.w);
      if (!w) return;
      ws.serializeAttachment({ ...me, wear: w });
      this.others(ws, { t: 'wear', id: me.id, w });
    } else if (m.t === 'mic') {
      ws.serializeAttachment({ ...me, mic: m.on === true });
      this.others(ws, { t: 'mic', id: me.id, on: m.on === true });
    } else if (m.t === 'rtc') {
      if (typeof m.d !== 'string' || !Object.hasOwn(CALL, m.k) || m.d.length > CALL[m.k]) return;
      const to = this.state.getWebSockets().find((o) => o !== ws && o.deserializeAttachment()?.name && o.deserializeAttachment().id === m.to);
      try { to?.send(JSON.stringify({ t: 'rtc', id: me.id, k: m.k, d: m.d })); } catch { /* already closing */ }
    } else if (me.role === 'owner' && m.t === 'frames') this.others(ws, { t: 'frames' });
    else if (me.role === 'owner' && m.t === 'state' && m.w && typeof m.w === 'object') this.others(ws, { t: 'state', w: m.w });
  }

  async webSocketClose(ws) {
    const me = ws.deserializeAttachment();
    if (me) { this.rate.delete(me.id); this.tables.leave(me.id); }
    if (me?.name) this.others(ws, { t: 'left', id: me.id });
    if (me?.role === 'owner') await this.plan(ws);
  }
  async webSocketError(ws) { await this.webSocketClose(ws); }
}

// The public game hub checks its messages the same way.
export { cleanChat, cleanEvent, cleanWear, nums };
