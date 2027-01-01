// One lobby of the public game hub at /play. Anyone can walk in, so everything that arrives is checked field by field before
// the others see it. Nothing is stored and there are no timers: between two messages this object sleeps and costs nothing.
import { cleanChat, cleanEvent, cleanWear, nums } from './studio-room.js';
import { cleanName, maskChat } from '../lib/play-words.js';

export const MAX_PLAYERS = 16;
export const PER_ADDRESS = 6; // a family or a few friends behind one connection
const LONGEST = 1500; // letters in one message
const PATIENCE = 60e3; // how long someone without a name may keep a place when others are waiting
const EVENTS = new Set(['swing', 'pong', 'arc', 'seat', 'tv', 'cu']);
const GAME = /^(?:k[0-3]|c[01])$/; // the game rooms: Wizzbang Rally and Cuckoo!
const json = JSON.stringify;
const view = (a) => ({ id: a.id, name: a.name, role: a.role, look: a.look, wear: a.wear, p: a.p, g: a.g || null, b: a.b === true });

export class PlayRoom {
  constructor(state) { this.state = state; this.rate = new Map(); }

  async fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('not found', { status: 404 });
    const from = request.headers.get('X-Play-From') || '', lobby = +request.headers.get('X-Play-Lobby') || 1;
    let here = this.state.getWebSockets().filter((ws) => ws.readyState === 1);
    if (from && here.filter((ws) => ws.deserializeAttachment()?.from === from).length >= PER_ADDRESS) return new Response('too many', { status: 429 });
    if (here.length >= MAX_PLAYERS) { // places held by people who never gave a name are let go first
      const idle = here.filter((ws) => { const a = ws.deserializeAttachment(); return !a?.name && Date.now() - (a?.at || 0) > PATIENCE; });
      for (const ws of idle) ws.close(1000, 'no name');
      here = here.filter((ws) => !idle.includes(ws));
    }
    if (here.length >= MAX_PLAYERS) return new Response('full', { status: 503 });
    const [client, server] = Object.values(new WebSocketPair());
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ id: crypto.randomUUID().slice(0, 8), role: request.headers.get('X-Play-Owner') === '1' ? 'owner' : 'guest', from, lobby, at: Date.now() });
    return new Response(null, { status: 101, webSocket: client });
  }

  /** Tell everybody else who has a name. g: only the people in that game room. */
  others(except, message, g) {
    const text = json(message);
    for (const ws of this.state.getWebSockets()) {
      if (ws === except) continue;
      const a = ws.deserializeAttachment();
      if (!a?.name || a.out || (g && a.g !== g)) continue;
      try { ws.send(text); } catch { /* already closing */ }
    }
  }

  /** Forty messages a second, kept up for five seconds, is a flood. A race sends about fifteen. */
  tooFast(id) {
    const now = Date.now(), r = this.rate.get(id) || { from: now, n: 0, chat: [] };
    if (now - r.from > 5000) { r.from = now; r.n = 0; }
    r.n++;
    this.rate.set(id, r);
    return r.n > 200;
  }
  /** Eight lines of chat in ten seconds is plenty. */
  chatty(id) {
    const now = Date.now(), r = this.rate.get(id);
    r.chat = r.chat.filter((t) => now - t < 10000);
    if (r.chat.length >= 8) return true;
    r.chat.push(now);
    return false;
  }

  async webSocketMessage(ws, raw) {
    const me = ws.deserializeAttachment();
    if (!me || me.out) return;
    if (typeof raw !== 'string' || raw.length > LONGEST || this.tooFast(me.id)) {
      ws.serializeAttachment({ ...me, out: true });
      this.#gone(ws, me);
      return ws.close(1008, 'too much');
    }
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (!me.name) { if (m.t === 'hi') this.#enter(ws, me, m); return; }
    if (m.t === 'p') {
      if (!nums(m.p, 5, 1e4)) return;
      const keep = (v, a, b) => Math.max(a, Math.min(b, v)), p = [keep(m.p[0], -60, 60), keep(m.p[1], -30, 60), keep(m.p[2], -60, 60), m.p[3], m.p[4] === 1 ? 1 : 0]; // the last number: 0 in the lobby, 1 in a game
      ws.serializeAttachment({ ...me, p });
      this.others(ws, { t: 'p', id: me.id, p });
    } else if (m.t === 'in') {
      const g = m.g === null ? null : GAME.test(m.g) && typeof m.g === 'string' ? m.g : undefined;
      if (g === undefined) return;
      const b = g !== null && m.b === true;
      ws.serializeAttachment({ ...me, g, b });
      this.others(ws, { t: 'in', id: me.id, g, b });
    } else if (m.t === 'ev') {
      const e = EVENTS.has(m.e?.k) ? cleanEvent(m.e) : null;
      if (!e) return;
      const game = e.k === 'tv' || e.k === 'cu';
      if (!game || me.g) this.others(ws, { t: 'ev', id: me.id, e }, game ? me.g : null);
    } else if (m.t === 'say') {
      const text = cleanChat(m.text);
      if (!text) return;
      if (this.chatty(me.id)) { ws.send(json({ t: 'slow' })); return; }
      const said = maskChat(text);
      ws.send(json({ t: 'said', text: said }));
      this.others(ws, { t: 'say', id: me.id, text: said });
    } else if (m.t === 'wear') {
      const w = cleanWear(m.w);
      if (!w) return;
      ws.serializeAttachment({ ...me, wear: w });
      this.others(ws, { t: 'wear', id: me.id, w });
    }
  }

  /** Somebody gives their name. A name that is not allowed may be tried again. */
  #enter(ws, me, m) {
    const name = cleanName(m.name, me.role === 'owner');
    if (!name) { ws.send(json({ t: 'no', why: 'name' })); return; }
    Object.assign(me, { name, look: crypto.getRandomValues(new Uint8Array(1))[0] % 60, wear: cleanWear(m.wear), g: null, b: false });
    const players = this.state.getWebSockets().filter((o) => o !== ws).map((o) => o.deserializeAttachment()).filter((a) => a?.name && !a.out).map(view);
    ws.serializeAttachment(me);
    ws.send(json({ t: 'you', id: me.id, name, lobby: me.lobby, players }));
    this.others(ws, { t: 'join', p: view(me) });
  }

  #gone(ws, me) { this.rate.delete(me.id); if (me.name) this.others(ws, { t: 'left', id: me.id }); }
  async webSocketClose(ws) {
    const me = ws.deserializeAttachment();
    if (!me || me.out) return; // already said goodbye
    ws.serializeAttachment({ ...me, out: true });
    this.#gone(ws, me);
  }
  async webSocketError(ws) { await this.webSocketClose(ws); }
}
