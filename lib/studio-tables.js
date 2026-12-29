// The studio casino's shared tables. The server only decides what is random and whose turn it is;
// the chips are play money that stays in each player's own browser.
// No timers or sockets in here: they are handed in, so all of it can be tested.

const SPOTS = {
  roulette: /^(n(\d|[12]\d|3[0-6])|red|black|even|odd|low|high|[dc][123])$/,
  craps: /^(pass|dont|field|seven|craps)$/,
  baccarat: /^(player|banker|tie)$/,
  wheel: /^(1|2|5|10|20|40)$/,
  blackjack: /^main$/,
};
export const TABLES = ['roulette0', 'roulette1', 'blackjack0', 'blackjack1', 'blackjack2', 'craps0', 'baccarat0', 'wheel0'];
export const WAIT = 12000, TURN = 20000; // for the others to bet, and for one move at blackjack
export const SHOW = { roulette: 8200, wheel: 5400, craps: 1300, baccarat: 1700, blackjack: 0 }; // while everyone watches the result
const SEATS = 5; // at blackjack

export const roll = (n) => { const a = new Uint32Array(1), top = 2 ** 32 - (2 ** 32 % n); do crypto.getRandomValues(a); while (a[0] >= top); return a[0] % n; };
function shoe(decks, rnd) {
  const c = [];
  for (let i = 0; i < decks * 52; i++) c.push({ r: i % 13, s: Math.floor(i / 13) % 4 });
  for (let i = c.length - 1; i > 0; i--) { const j = rnd(i + 1); [c[i], c[j]] = [c[j], c[i]]; }
  return c;
}

/** Only known places on the felt, with whole dollars on them. */
export function cleanBets(kind, b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) return null;
  const out = {}, all = Object.entries(b);
  if (all.length > 60) return null;
  for (const [k, v] of all) { if (!SPOTS[kind].test(k) || !Number.isInteger(v) || v < 1 || v > 1e9) return null; out[k] = v; }
  return out;
}

// ---------- blackjack for several: six decks, dealer stands on 17, blackjack pays 3 to 2, one split each ----------
const value = (c) => (c.r === 12 ? 11 : Math.min(10, c.r + 2));
export function total(cards) { let t = 0, a = 0; for (const c of cards) { t += value(c); if (c.r === 12) a++; } while (t > 21 && a) { t -= 10; a--; } return t; }
const natural = (cards) => cards.length === 2 && total(cards) === 21;
export class Blackjack {
  /** players: [{id, name, bet}] */
  constructor(players, cards) {
    this.cards = cards; this.at = [0, 0]; this.over = false; this.dealer = [];
    this.players = players.map((p) => ({ id: p.id, name: p.name, hands: [{ cards: [], bet: p.bet }] }));
    for (let i = 0; i < 2; i++) { for (const p of this.players) p.hands[0].cards.push(this.cards.pop()); this.dealer.push(this.cards.pop()); }
    if (natural(this.dealer)) this.#finish(); else this.#settle();
  }
  get player() { return this.players[this.at[0]]; }
  get hand() { return this.player?.hands[this.at[1]]; }
  get canDouble() { return !this.over && this.hand.cards.length === 2; }
  get canSplit() { const c = this.hand?.cards; return !this.over && this.player.hands.length === 1 && c.length === 2 && value(c[0]) === value(c[1]); }
  /** Move past hands that need no decision. */
  #settle() {
    while (!this.over) {
      if (!this.player) return this.#finish();
      if (!this.hand) { this.at = [this.at[0] + 1, 0]; continue; }
      if (this.player.gone || this.hand.done || total(this.hand.cards) >= 21) { this.at = [this.at[0], this.at[1] + 1]; continue; }
      return;
    }
  }
  act(id, what) {
    if (this.over || this.player.id !== id) return false;
    const h = this.hand;
    if (what === 'hit') h.cards.push(this.cards.pop());
    else if (what === 'stand') h.done = true;
    else if (what === 'double' && this.canDouble) { h.bet *= 2; h.cards.push(this.cards.pop()); h.done = true; }
    else if (what === 'split' && this.canSplit) {
      const b = h.cards.pop(), aces = b.r === 12;
      h.cards.push(this.cards.pop());
      this.player.hands.push({ cards: [b, this.cards.pop()], bet: h.bet, done: aces }); h.done = aces;
    } else return false;
    this.#settle();
    return true;
  }
  /** Someone walked off: their hands stand as they are. */
  leave(id) { const p = this.players.find((x) => x.id === id); if (p) p.gone = true; if (!this.over) this.#settle(); }
  #finish() {
    this.over = true; this.at = [-1, 0];
    const quick = (p) => p.hands.length === 1 && natural(p.hands[0].cards), dn = natural(this.dealer);
    if (this.players.some((p) => !quick(p) && p.hands.some((h) => total(h.cards) <= 21))) while (total(this.dealer) < 17) this.dealer.push(this.cards.pop());
    const d = total(this.dealer);
    for (const p of this.players) for (const h of p.hands) {
      const t = total(h.cards), n = quick(p);
      [h.pay, h.result] = t > 21 ? [0, 'Bust'] : n && !dn ? [h.bet + Math.floor(h.bet * 1.5), 'Blackjack'] : dn && !n ? [0, 'Dealer has blackjack'] : d > 21 ? [h.bet * 2, 'Dealer busts'] : t > d ? [h.bet * 2, 'Win'] : t === d ? [h.bet, 'Push'] : [0, 'Lose'];
    }
  }
  /** What the players may see: the dealer's second card stays a secret until the end. */
  view() {
    return { over: this.over, turn: this.over ? null : this.player.id, at: this.at[1], double: this.canDouble, split: !this.over && this.canSplit,
      dealer: this.over ? this.dealer : [this.dealer[0], null], players: this.players.map((p) => ({ id: p.id, name: p.name, hands: p.hands.map(({ cards, bet, pay, result }) => ({ cards, bet, pay, result })) })) };
  }
}

export class Tables {
  #t = new Map();
  /** tell(message) reaches everyone; later(fn, ms) returns a function that cancels it. */
  constructor({ tell, later, now = Date.now, rnd = roll }) { Object.assign(this, { tell, later, now, rnd }); }
  get busy() { return this.#t.size > 0; }
  #find(id) { for (const t of this.#t.values()) if (t.seats.has(id)) return t; return null; }
  #new(k) { return { k, kind: k.replace(/\d$/, ''), seats: new Map(), phase: 'open', ends: 0, stop: null, seen: [], point: 0, round: this.rnd(2 ** 31), game: null, res: null }; }
  view(t) {
    return { k: t.k, phase: t.phase, left: t.ends ? Math.max(0, t.ends - this.now()) : 0, seen: t.seen, point: t.point, round: t.round, res: t.res, bj: t.game?.view(),
      seats: [...t.seats].map(([id, s]) => ({ id, name: s.name, bets: s.bets, held: s.held, ready: s.ready })) };
  }
  /** Every table someone is at, for a new arrival. */
  all() { return [...this.#t.values()].map((t) => this.view(t)); }
  #show(t, extra) { this.tell({ t: 'tab', s: { ...this.view(t), ...extra } }); }
  #timer(t, ms, fn) { t.stop?.(); t.stop = null; t.ends = 0; if (ms) { t.ends = this.now() + ms; t.stop = this.later(() => { t.stop = null; t.ends = 0; fn(); }, ms); } }

  handle(id, name, m) {
    if (m.a === 'sit') return this.sit(id, name, m.k);
    if (m.a === 'leave') return this.leave(id);
    const t = this.#find(id), s = t?.seats.get(id);
    if (!t) return;
    if (m.a === 'bet' && t.phase === 'open') {
      const b = cleanBets(t.kind, m.b), h = t.kind === 'craps' && m.h ? cleanBets(t.kind, m.h) : null;
      if (!b) return;
      if (t.point) { delete b.pass; delete b.dont; }
      s.bets = b; s.held = h && Object.keys(h).length ? h : undefined;
      this.#check(t);
    } else if (m.a === 'go' && t.phase === 'open') { s.ready = m.on !== false; this.#check(t); }
    else if (m.a === 'act' && t.phase === 'play' && t.game.act(id, m.x)) this.#turn(t);
  }
  sit(id, name, k) {
    if (!TABLES.includes(k)) return;
    const was = this.#find(id);
    if (was?.k === k) return this.#show(was);
    if (was) this.leave(id);
    const t = this.#t.get(k) || this.#t.set(k, this.#new(k)).get(k);
    if (t.kind === 'blackjack' && t.seats.size >= SEATS) return;
    t.seats.set(id, { name, bets: {}, ready: false });
    this.#check(t);
  }
  leave(id) {
    const t = this.#find(id);
    if (!t) return;
    t.seats.delete(id);
    if (t.phase === 'play') { t.game.leave(id); return this.#turn(t); } // the hand is still played out
    if (!t.seats.size) { this.#close(t); return; }
    if (t.phase === 'open') this.#check(t); else this.#show(t);
  }
  #close(t) { this.#timer(t, 0); this.#t.delete(t.k); this.tell({ t: 'tab', s: { k: t.k, seats: [], gone: true } }); }

  /** Is it time? At once when everybody is ready; otherwise the first one ready starts a short wait. */
  #check(t) {
    const seats = [...t.seats.values()], betting = (s) => Object.keys(s.bets).length > 0 || !!s.held, ready = seats.some((s) => s.ready && betting(s));
    if (ready && seats.every((s) => s.ready)) return this.#run(t);
    if (!ready) this.#timer(t, 0); else if (!t.stop) this.#timer(t, WAIT, () => this.#run(t));
    this.#show(t);
  }
  #run(t) {
    const { rnd } = this, seats = [...t.seats];
    const said = new Set(seats.filter(([, s]) => s.ready).map(([id]) => id));
    this.#timer(t, 0); for (const [, s] of seats) s.ready = false;
    if (t.kind === 'blackjack') { // a stake is only a suggestion until you say you are ready
      const players = seats.filter(([id, s]) => s.bets.main && said.has(id)).map(([id, s]) => ({ id, name: s.name, bet: s.bets.main }));
      if (!players.length) return this.#show(t);
      t.round = rnd(2 ** 31); t.phase = 'play'; t.game = new Blackjack(players, shoe(6, rnd));
      for (const [, s] of seats) s.bets = {};
      return this.#turn(t);
    }
    if (!seats.some(([, s]) => Object.keys(s.bets).length || s.held)) return this.#show(t);
    const res = t.res = { point: t.point, round: t.round };
    if (t.kind === 'roulette') res.at = rnd(37);
    if (t.kind === 'wheel') res.at = rnd(54);
    if (t.kind === 'baccarat') res.cards = shoe(8, rnd).slice(0, 6);
    if (t.kind === 'craps') {
      res.dice = [rnd(6) + 1, rnd(6) + 1];
      const sum = res.dice[0] + res.dice[1];
      if (!t.point) { if (![2, 3, 7, 11, 12].includes(sum)) t.point = sum; } else if (sum === t.point || sum === 7) { t.point = 0; t.round = rnd(2 ** 31); }
      res.next = t.point; res.nextRound = t.round;
    }
    t.phase = 'show';
    this.#show(t, { fresh: true });
    this.#timer(t, SHOW[t.kind], () => {
      t.phase = 'open'; t.res = null;
      if (res.at !== undefined) t.seen = [res.at, ...t.seen].slice(0, 12);
      for (const s of t.seats.values()) { s.bets = {}; s.held = undefined; s.ready = false; }
      if (t.seats.size) this.#show(t); else this.#close(t);
    });
  }
  #turn(t) {
    if (t.game.over) {
      this.#timer(t, 0); t.phase = 'open'; this.#show(t);
      if (!t.seats.size) this.#close(t);
      return;
    }
    const id = t.game.player.id;
    this.#timer(t, TURN, () => { t.game.act(id, 'stand'); this.#turn(t); });
    this.#show(t);
  }
}
