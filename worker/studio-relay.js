// Lets the owner reach the studio helper on their PC from another computer.
// The PC calls out to here and keeps the line open, so nothing on the PC is open to the internet.
// This only passes messages along: the PC itself still asks for the Studio code before it does anything.
import { timingSafeStringEqual } from '../lib/verify-session.js';

const MAX_CLIENTS = 8;
const OFFLINE = 4002;
const REPLACED = 4003;
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
const sha256 = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');

export class StudioRelay {
  constructor(state) {
    this.state = state;
    state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  host() { return this.state.getWebSockets('host').find((ws) => ws.readyState === 1 && !ws.deserializeAttachment()?.old); }

  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/status') return json({ on: Boolean(await this.state.storage.get('hash')), online: Boolean(this.host()) });
    if (pathname === '/set') {
      const { hash } = await request.json();
      if (hash) await this.state.storage.put('hash', hash);
      else await this.state.storage.delete('hash');
      for (const ws of this.state.getWebSockets()) this.drop(ws, OFFLINE); // an earlier key stops working at once
      return json({ on: Boolean(hash), online: false });
    }
    if (pathname === '/host') {
      const hash = await this.state.storage.get('hash');
      const key = (request.headers.get('Authorization') || '').replace(/^Bearer /, '');
      if (!hash || !key || !(await timingSafeStringEqual(await sha256(key), hash))) return json({ error: 'not linked' }, 401);
      for (const ws of this.state.getWebSockets()) this.drop(ws, REPLACED);
      return this.accept('host', {});
    }
    if (pathname === '/client') {
      const host = this.host();
      if (!host) return json({ error: 'offline' }, 503);
      if (this.state.getWebSockets('client').length >= MAX_CLIENTS) return json({ error: 'full' }, 503);
      const id = crypto.randomUUID();
      const res = this.accept('client', { id });
      host.send(JSON.stringify({ c: id, open: true }));
      return res;
    }
    return json({ error: 'not found' }, 404);
  }

  accept(tag, info) {
    const [client, server] = Object.values(new WebSocketPair());
    this.state.acceptWebSocket(server, [tag]);
    server.serializeAttachment({ tag, ...info });
    return new Response(null, { status: 101, webSocket: client });
  }
  drop(ws, code) {
    ws.serializeAttachment({ ...ws.deserializeAttachment(), old: true });
    try { ws.close(code, ''); } catch { /* already gone */ }
  }

  async webSocketMessage(ws, raw) {
    const me = ws.deserializeAttachment();
    if (typeof raw !== 'string' || !me || me.old) return;
    if (me.tag === 'client') {
      if (raw.length > 200000) return this.drop(ws, 1009);
      const host = this.host();
      if (host) host.send(JSON.stringify({ c: me.id, m: raw }));
      else this.drop(ws, OFFLINE);
      return;
    }
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    const to = this.state.getWebSockets('client').find((c) => c.deserializeAttachment()?.id === m.c);
    if (!to || to.readyState !== 1) return;
    if (typeof m.m === 'string') to.send(m.m);
    if (m.close) this.drop(to, 1000);
  }
  async webSocketClose(ws) {
    const me = ws.deserializeAttachment();
    if (!me || me.old) return;
    if (me.tag === 'client') this.host()?.send(JSON.stringify({ c: me.id, close: true }));
    else for (const c of this.state.getWebSockets('client')) this.drop(c, OFFLINE);
  }
  async webSocketError(ws) { await this.webSocketClose(ws); }
}
