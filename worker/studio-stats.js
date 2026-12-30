// Live numbers for the data center in /studio. Only asked for while someone is standing near it.
// Everything here is public on capesearch.net, except `traffic`, which needs CAPESEARCH_STATS_KEY and is for the owner only.
const SITE = 'https://capesearch.net';
const FRESH = 20000, SLOW = 600000; // the cape counts are read from the database every time, so those are kept for ten minutes
const num = (v) => (Number.isFinite(Number(v)) ? Math.max(0, Math.round(Number(v))) : 0);
const word = (v, n = 24) => String(v ?? '').replace(/[^\p{L}\p{N}\p{P} ]/gu, '').slice(0, n);

/** Turns what CapeSearch answered into just what the wall shows. Anything missing or odd is left out. */
export function shape({ home, top, finds, servers, capes, traffic }) {
  const list = (v) => (Array.isArray(v) ? v : []);
  const check = (name, r) => ({ name, ok: Boolean(r?.ok), ms: num(r?.ms) });
  const t = traffic?.data;
  return {
    health: [check('CapeSearch', home), check('Player search', top), check('Cape finder', finds), check('Server list', servers), check('Cape counts', capes)],
    month: word(top?.data?.month),
    players: list(top?.data?.profiles).slice(0, 20).map((p) => ({ id: word(p.uuid, 32), name: word(p.name, 16), views: num(p.views) })),
    finds: list(finds?.data?.changes).slice(0, 12).map((c) => ({ name: word(c.name, 16), at: num(c.ts) })),
    servers: list(servers?.data?.servers).slice(0, 8).map((s) => ({ name: word(s.name), on: s.online === true, players: num(s.players), max: num(s.max) })),
    capes: capes?.data && typeof capes.data === 'object' ? Object.values(capes.data).reduce((a, v) => a + num(v), 0) : 0,
    traffic: t && t.today ? { visitors: num(t.today.visitors), views: num(t.today.views), searches: num(t.today.searches), week: num(t.week?.visitors), weekViews: num(t.week?.views), claimed: num(t.claimed) } : null,
  };
}

async function ask(path, { headers = {}, body = true } = {}) {
  const from = Date.now();
  try {
    const r = await fetch(SITE + path, { headers: { 'User-Agent': 'CosmikStudio/1.0', ...headers }, signal: AbortSignal.timeout(7000) });
    const ms = Date.now() - from;
    const data = body && r.ok ? await r.json().catch(() => null) : (await r.body?.cancel(), null);
    return { ok: r.ok && (!body || data !== null), ms, data };
  } catch { return { ok: false, ms: Date.now() - from, data: null }; }
}

let kept = null, busy = null, capes = null;
async function gather(env) {
  if (!capes || Date.now() - capes.at > SLOW || !capes.r.ok) capes = { at: Date.now(), r: await ask('/api/cape-counts') };
  const key = env.CAPESEARCH_STATS_KEY;
  const [home, top, finds, servers, traffic] = await Promise.all([
    ask('/', { body: false }), ask('/api/top-profiles?limit=20'), ask('/api/top-profiles?action=recent-capes&limit=12'), ask('/api/player-textures?action=servers'),
    key ? ask('/api/track-view?action=live', { headers: { Authorization: `Bearer ${key}` } }) : null,
  ]);
  return { at: Date.now(), ...shape({ home, top, finds, servers, capes: capes.r, traffic }) };
}

/** One visit to CapeSearch serves everyone for twenty seconds. */
export async function siteStats(env, role) {
  if (!kept || Date.now() - kept.at > FRESH) {
    busy ||= gather(env).finally(() => { busy = null; });
    kept = await busy;
  }
  // `lost` tells the owner that their private totals should be here but are not
  return role === 'owner' ? { ...kept, lost: !kept.traffic } : { ...kept, traffic: null };
}
