// Backend for /studio, the walkable office game. Built from the CosmikStudio project.
// Claude itself runs on the owner's PC; the page talks to it directly, so nothing here touches code.
import { verifySessionToken, getCookieValue } from '../lib/verify-session.js';
import { siteStats } from './studio-stats.js';

const KEY = 'studio:frames';
const GUEST_COOKIE = 'studio_guest';
const MAX_IMAGE_BYTES = 20 * 1024 * 1024;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function isOwner(request, env) {
  const token = getCookieValue(request.headers.get('cookie') || '', 'site_auth');
  return Boolean(env.SESSION_SECRET && (await verifySessionToken(token, env.SESSION_SECRET)));
}

const room = (env, path, init) => env.STUDIO_ROOM.get(env.STUDIO_ROOM.idFromName('main')).fetch(`https://studio-room.internal${path}`, init);
const validInvite = async (env, token) => /^[0-9a-f]{36}$/.test(token || '') && (await (await room(env, `/check?token=${token}`)).json()).ok;

/** 'owner', 'guest' (holds a live invite) or null. */
async function roleOf(request, env) {
  if (await isOwner(request, env)) return 'owner';
  return (await validInvite(env, getCookieValue(request.headers.get('cookie') || '', GUEST_COOKIE))) ? 'guest' : null;
}

// Voice chat: how browsers find each other. Cloudflare's relay carries the sound where a direct call is refused; it needs a
// TURN key (secrets TURN_KEY_ID and TURN_KEY_TOKEN). Without one, direct calls still work.
const STUN = [{ urls: 'stun:stun.cloudflare.com:3478' }];
async function voiceServers(env) {
  if (!env.TURN_KEY_ID || !env.TURN_KEY_TOKEN) return STUN;
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID.trim()}/credentials/generate-ice-servers`, {
      method: 'POST', headers: { Authorization: `Bearer ${env.TURN_KEY_TOKEN.trim()}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ ttl: 86400 }), signal: AbortSignal.timeout(3000)
    });
    const { iceServers } = r.ok ? await r.json() : {};
    if (Array.isArray(iceServers) && iceServers.length) return iceServers;
    console.error('voice relay refused', r.status);
  } catch (e) { console.error('voice relay unreachable', e.name); }
  return STUN;
}

// The Graphic Studio's gallery for friends: web size copies the owner's own page puts here. Who made it and when, never what was asked.
const PICS = 'studio:gallery';
const picKey = (id, small) => `studio:pic:${id}${small ? ':s' : ''}`;
const picType = (b) => (b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : String.fromCharCode(...b.slice(0, 4), ...b.slice(8, 12)) === 'RIFFWEBP' ? 'image/webp' : null);
async function gallery(request, env, url, role) {
  const id = url.pathname.slice('/api/studio/gallery'.length).replace(/^\//, ''), small = url.searchParams.has('small'), kv = env.COSMIK_KV;
  if (id && !/^[0-9a-f]{16}$/.test(id)) return json({ error: 'not found' }, 404);
  const list = (await kv.get(PICS, 'json')) || [];
  if (request.method === 'GET') {
    if (!id) return json({ items: list });
    const body = list.some((i) => i.id === id) && (await kv.get(picKey(id, small), 'arrayBuffer'));
    if (!body) return json({ error: 'not found' }, 404);
    return new Response(body, { headers: { 'Content-Type': picType(new Uint8Array(body, 0, 12)) || 'application/octet-stream', 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "sandbox; default-src 'none'" } });
  }
  if (request.method !== 'PUT' || role !== 'owner' || request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
  if (id) {
    if (Number(request.headers.get('Content-Length')) > 5e6) return json({ error: 'too large' }, 413);
    const body = await request.arrayBuffer();
    if (body.byteLength > 5e6) return json({ error: 'too large' }, 413);
    if (body.byteLength < 12 || !picType(new Uint8Array(body, 0, 12))) return json({ error: 'not a picture' }, 415);
    await kv.put(picKey(id, small), body);
    return json({ ok: true });
  }
  const { items } = await request.json().catch(() => ({}));
  if (!Array.isArray(items) || items.length > 1000 || !items.every((i) => /^[0-9a-f]{16}$/.test(i?.id) && typeof i.by === 'string' && Number.isFinite(i.at))) return json({ error: 'bad data' }, 400);
  await kv.put(PICS, JSON.stringify(items.map((i) => ({ id: i.id, by: i.by.slice(0, 40), at: i.at }))));
  const kept = new Set(items.map((i) => i.id)); // what the owner took out of the folder goes from here too
  await Promise.all(list.filter((i) => !kept.has(i.id)).slice(0, 200).flatMap((i) => [kv.delete(picKey(i.id)), kv.delete(picKey(i.id, true))]));
  return json({ ok: true });
}

/** Serves /studio and everything under it. Returns null when the visitor has no business here. */
export async function handleStudioPage(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get('invite');
  let role = await roleOf(request, env);
  if (token && role !== 'owner') {
    if (!(await validInvite(env, token))) {
      return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Cosmik Studio</title><body style="font:18px system-ui;background:#0d1015;color:#f4f6f9;display:grid;place-content:center;height:90vh;text-align:center"><h1>This invite has ended</h1><p>Ask for a new link to come back.</p>', { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    return new Response(null, { status: 302, headers: { Location: `${url.origin}/studio/`, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'Set-Cookie': `${GUEST_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=43200` } });
  }
  if (!role) return null;
  if (token) return Response.redirect(`${url.origin}/studio/`, 302);
  return lockDown(await env.ASSETS.fetch(request), role, url);
}

const relay = (env, path, init) => env.STUDIO_RELAY.get(env.STUDIO_RELAY.idFromName('main')).fetch(`https://studio-relay.internal${path}`, init);

export async function handleStudioApi(request, env) {
  // The helper on the owner's PC has no login; it proves itself with the key the owner registered.
  if (new URL(request.url).pathname === '/api/studio/remote/host') {
    if (request.headers.get('Upgrade') !== 'websocket' || request.headers.get('Origin')) return json({ error: 'forbidden' }, 403);
    return relay(env, '/host', { headers: request.headers });
  }
  const role = await roleOf(request, env);
  if (!role) return json({ error: 'Please log in again.' }, 401);
  const site = request.headers.get('Sec-Fetch-Site');
  if (site && site !== 'same-origin' && site !== 'none') return json({ error: 'forbidden' }, 403);
  const url = new URL(request.url);
  // home: what a friend's home screen icon has to open, since it starts without this browser's cookies. Only they get it, and they came in with it.
  if (url.pathname === '/api/studio/me') return json({ role, name: 'Cosmik', ...(role === 'guest' && { home: `/studio/?invite=${getCookieValue(request.headers.get('cookie') || '', GUEST_COOKIE)}` }) });
  if (url.pathname === '/api/studio/ice' && request.method === 'GET') return json({ iceServers: await voiceServers(env) });
  if (url.pathname === '/api/studio/stats' && request.method === 'GET') return json(await siteStats(env, role));
  if (url.pathname === '/api/studio/room') {
    if (request.headers.get('Upgrade') !== 'websocket' || request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
    const headers = new Headers(request.headers);
    headers.set('X-Studio-Role', role);
    return room(env, '/room', { headers });
  }
  if (url.pathname.startsWith('/api/studio/remote') && role !== 'owner') return json({ error: 'forbidden' }, 403);
  if (url.pathname === '/api/studio/remote/link') {
    if (request.headers.get('Upgrade') !== 'websocket' || request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
    return relay(env, '/client', { headers: request.headers });
  }
  if (url.pathname === '/api/studio/remote') {
    if (request.method === 'GET') return relay(env, '/status');
    if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
    const { hash } = await request.json().catch(() => ({}));
    if (hash !== null && !/^[0-9a-f]{64}$/.test(hash || '')) return json({ error: 'bad data' }, 400);
    return relay(env, '/set', { method: 'POST', body: JSON.stringify({ hash }) });
  }
  if (url.pathname === '/api/studio/invite' && role === 'owner') {
    if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
    const post = request.method === 'POST' && { method: 'POST', body: JSON.stringify({ on: (await request.json().catch(() => ({}))).on === true }) };
    const i = await (await room(env, '/invite', post || undefined)).json();
    return json(i.on ? { on: true, until: i.until, link: `${url.origin}/studio/?invite=${i.token}` } : { on: false });
  }
  if (url.pathname === '/api/studio/image' && request.method === 'GET') {
    const link = url.searchParams.get('url');
    // Guests may only load pictures that are already hanging, not fetch any address they like.
    if (role !== 'owner' && !Object.values((await env.COSMIK_KV.get(KEY, 'json')) || {}).some((f) => f.url && f.url === link)) return json({ error: 'not found' }, 404);
    return fetchPicture(link);
  }
  if (url.pathname === '/api/studio/gallery' || url.pathname.startsWith('/api/studio/gallery/')) return gallery(request, env, url, role);
  if (url.pathname === '/api/studio/frames') {
    if (request.method === 'GET') return json({ frames: (await env.COSMIK_KV.get(KEY, 'json')) || {} });
    if (request.method === 'PUT' && role === 'owner' && request.headers.get('Origin') === url.origin) {
      const text = await request.text();
      if (text.length > 200000) return json({ error: 'too large' }, 413);
      let frames;
      try { ({ frames } = JSON.parse(text)); } catch { /* handled below */ }
      if (!frames || typeof frames !== 'object' || Array.isArray(frames)) return json({ error: 'bad data' }, 400);
      // Newest change per frame wins, so an old tab can't undo another device's pictures.
      const all = (await env.COSMIK_KV.get(KEY, 'json')) || {};
      for (const [id, f] of Object.entries(frames)) {
        if (/^room\d{1,2}-\d{1,2}$/.test(id) && f && (f.at || 0) >= (all[id]?.at || 0)) all[id] = f;
      }
      await env.COSMIK_KV.put(KEY, JSON.stringify(all));
      return json({ ok: true });
    }
  }
  return json({ error: 'not found' }, 404);
}

// Pictures come through here because most sites don't let a 3D page use their images directly.
async function fetchPicture(link) {
  let target;
  try { target = new URL(link); } catch { return json({ error: 'That does not look like a link.' }, 400); }
  if (!/^https?:$/.test(target.protocol) || target.username || target.port) return json({ error: 'Use a normal web link that starts with https://' }, 400);
  let res;
  try {
    res = await fetch(target.href, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; StudioFrame/1.0)', Accept: 'image/*' }, signal: AbortSignal.timeout(12000) });
  } catch { return json({ error: 'That site could not be reached.' }, 502); }
  if (!res.ok) return json({ error: `That site refused to give the picture (${res.status}).` }, 502);
  const type = (res.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
  if (!/^image\/(png|jpeg|jpg|gif|webp|avif|bmp)$/.test(type)) {
    return json({ error: 'That link opens a page, not a picture. Right-click the picture and choose "Copy image address".' }, 415);
  }
  const parts = [];
  let size = 0;
  for await (const chunk of res.body) {
    size += chunk.length;
    if (size > MAX_IMAGE_BYTES) return json({ error: 'That picture is over 20 MB.' }, 413);
    parts.push(chunk);
  }
  return new Response(new Blob(parts), {
    headers: { 'Content-Type': type, 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "sandbox; default-src 'none'" }
  });
}

/** The game can give work to Claude on the owner's PC, so its page only runs its own code. */
function lockDown(response, role, url) {
  const ws = `${url.protocol === 'https:' ? 'wss' : 'ws'}://${url.host}`;
  const res = new Response(response.body, response);
  res.headers.set('Content-Security-Policy', `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' ${ws}${role === 'owner' ? ' ws://localhost:5190' : ''}; frame-src https://www.youtube-nocookie.com https://player.twitch.tv https://clips.twitch.tv https://player.kick.com; media-src 'self' https:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`);
  res.headers.set('Cache-Control', 'private, no-cache');
  res.headers.set('Referrer-Policy', 'no-referrer');
  return res;
}
