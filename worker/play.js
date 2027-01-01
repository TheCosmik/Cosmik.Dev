// The public game hub at /play: its page, and the way into a lobby. No login; the files come from the CosmikStudio project.
// /play/assets is left out of the Worker in wrangler.toml, so loading the game does not use up the day's requests.
import { isOwner } from './studio.js';

const LOBBIES = 8;

/** One connection's address. A home gets a whole block of the long kind, so only the front half counts. */
export const addressOf = (ip) => {
  if (!ip?.includes(':')) return ip || '';
  const [front, back] = ip.toLowerCase().split('::'), a = front ? front.split(':') : [], b = back ? back.split(':') : [];
  const all = back === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b];
  return all.slice(0, 4).map((v) => v.replace(/^0+(?=.)/, '')).join(':');
};

/** /api/play/room: into the first lobby with a free place. */
export async function handlePlayRoom(request, env) {
  const url = new URL(request.url), no = (text, status) => new Response(text, { status, headers: { 'Cache-Control': 'no-store' } });
  if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') return no('websocket only', 426);
  if (request.headers.get('Origin') !== url.origin) return no('forbidden', 403); // no other site may fill the lobbies with its visitors
  const headers = { Upgrade: 'websocket', 'X-Play-From': addressOf(request.headers.get('CF-Connecting-IP')), 'X-Play-Owner': (await isOwner(request, env)) ? '1' : '0' };
  for (let n = 1; n <= LOBBIES; n++) {
    const room = env.PLAY_ROOM.get(env.PLAY_ROOM.idFromName(`lobby-${n}`));
    const res = await room.fetch('https://play-room.internal/', { headers: { ...headers, 'X-Play-Lobby': String(n) } });
    if (res.status !== 503) return res;
  }
  return no('full', 503);
}

/** The page itself, allowed to run only its own code. */
export async function handlePlayPage(request, env) {
  const url = new URL(request.url), page = url.pathname === '/play' || url.pathname === '/play/' || /^\/play\/(?:index|play)(?:\.html)?$/.test(url.pathname);
  const get = (path) => env.ASSETS.fetch(new Request(`${url.origin}${path}`, { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
  if (!page) return env.ASSETS.fetch(request);
  let res = await get('/play/');
  if (res.status === 404) res = await get('/play/play'); // named after play.html
  if (res.status !== 200) return env.ASSETS.fetch(new Request(`${url.origin}/play/missing`));
  res = new Response(res.body, res);
  const ws = `${url.protocol === 'https:' ? 'wss' : 'ws'}://${url.host}`;
  res.headers.set('Content-Security-Policy', `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' ${ws}; media-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`);
  res.headers.set('Permissions-Policy', 'microphone=(), camera=(), geolocation=()');
  res.headers.set('Cache-Control', 'no-cache');
  res.headers.set('Referrer-Policy', 'no-referrer');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  return res;
}
