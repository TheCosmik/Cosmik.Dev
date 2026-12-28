// Backend for /studio, the walkable office game. Built from the CosmikStudio project.
// Claude itself runs on the owner's PC; the page talks to it directly, so nothing here touches code.
import { verifySessionToken, getCookieValue } from '../lib/verify-session.js';

const KEY = 'studio:frames';
const MAX_IMAGE_BYTES = 20 * 1024 * 1024;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function isOwner(request, env) {
  const token = getCookieValue(request.headers.get('cookie') || '', 'site_auth');
  return Boolean(env.SESSION_SECRET && (await verifySessionToken(token, env.SESSION_SECRET)));
}

export async function handleStudioApi(request, env) {
  if (!(await isOwner(request, env))) return json({ error: 'Please log in again.' }, 401);
  const site = request.headers.get('Sec-Fetch-Site');
  if (site && site !== 'same-origin' && site !== 'none') return json({ error: 'forbidden' }, 403);
  const url = new URL(request.url);
  if (url.pathname === '/api/studio/image' && request.method === 'GET') return fetchPicture(url.searchParams.get('url'));
  if (url.pathname === '/api/studio/frames') {
    if (request.method === 'GET') return json({ frames: (await env.COSMIK_KV.get(KEY, 'json')) || {} });
    if (request.method === 'PUT' && request.headers.get('Origin') === url.origin) {
      const text = await request.text();
      if (text.length > 200000) return json({ error: 'too large' }, 413);
      let frames;
      try { ({ frames } = JSON.parse(text)); } catch { /* handled below */ }
      if (!frames || typeof frames !== 'object' || Array.isArray(frames)) return json({ error: 'bad data' }, 400);
      // Newest change per frame wins, so an old tab can't undo another device's pictures.
      const all = (await env.COSMIK_KV.get(KEY, 'json')) || {};
      for (const [id, f] of Object.entries(frames)) {
        if (/^room\d-\d{1,2}$/.test(id) && f && (f.at || 0) >= (all[id]?.at || 0)) all[id] = f;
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
export function lockDown(response) {
  const res = new Response(response.body, response);
  res.headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' ws://localhost:5190; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
  return res;
}
