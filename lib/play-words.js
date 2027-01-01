// Which names and words are not welcome in the public game hub. The list stays on the server; the page only hears yes or no.
// Words are turned into patterns that see through capitals, accents, look-alike letters, numbers for letters and repeated letters.

/** Bad wherever they turn up inside a word. OKAY below holds the innocent words that contain one. */
const ANYWHERE = `fuck fukk fuker fuking shit cunt kunt bitch biatch whore slut nigger nigga faggot wetback beaner raghead towelhead
  tranny shemale retard cocksuck cockhead bigcock mycock hugecock dickhead dickface dicksuck dicklick bigdick mydick hugedick smalldick
  suckmy blowjob handjob rimjob footjob pussy penis vagina boobs titties dildo buttplug gangbang bukkake creampie cumshot cumdump jizz
  masturbat orgasm porn hentai onlyfans rapist molest pedoph paedoph incest bestiality necroph asshole arsehole jackass dumbass fatass
  asslick lickass asseat bigass analsex sexmachine jigaboo trannie pedoboy eatass myass sexy sexgod sexslave deepthroat wanker bastard hitler siegheil neonazi kukluxklan whitepower gaschamber
  gasthejew holocaust killyourself killurself`.split(/\s+/);
/** Bad only as a word of their own: Grape, Cassandra, Essex and Dickson are fine. */
const ALONE = `ass asses arse anal anus sex sexi sexo sexual cock cocks dick dicks dik clit clits cum cums cumming tit tits titty boob hoe hoes
  thot wank twat twats prick pricks nude nudes horny milf gilf slag skank hooker rape raped rapes raper raping pedo pedos paedo paedos
  fag fags fagot dyke dykes lesbo homo homos kike kikes spic spics chink chinks gook gooks coon coons negro nigg niggr nigs pusy pusies paki pakis
  nazi nazis kkk kys fuk fuks fuq fck btch sht erection vag coochie bdsm fetish stfu`.split(/\s+/);
/** Words made of several, in chat. */
const PHRASES = ['f uck', 'kill yourself', 'kill urself', 'hang yourself', 'sieg heil', 'white power', 'gas the jews', 'suck my dick'];
/** Also looked for across the spaces of a name. Not the short ones: "who reads" and "rabbit chase" mean no harm. */
const ACROSS = `fuck nigger nigga faggot asshole dickhead cocksuck blowjob hitler siegheil neonazi whitepower gaschamber killyourself
  motherfuck suckmydick suckmycock bigdick mydick myass kukluxklan`.split(/\s+/);
const OKAY = `scunthorpe penistone shitake shiitake ashita yoshit mishit slutsk snigger retardant therapist pussycat pussywillow matsushita takeshita kinoshita
  invagination wankeri`.split(/\s+/);

const AS = { a: 'a4@*', b: 'b8', c: 'c(¢', e: 'e3€*', g: 'g96q', i: 'i1!|l*', l: 'l1|i', o: 'o0*', s: 's5$z', t: 't7+', u: 'uv*' };
/** A word as a pattern. A double letter has to be at least double (Niger is a country); any letter may be stretched. */
function sketch(word) {
  return (word.match(/(.)\1*/g) || []).map((run, i, all) => {
    const c = run[0], set = c === 'l' && i === all.length - 1 ? 'l|' : AS[c] || c; // Ana1 is a name
    return c === 'f' ? `(?:f|ph){${run.length},8}` : `[${set.replace(/[|()[\]^$*+!\\-]/g, '\\$&')}]{${run.length},8}`;
  }).join('');
}
const any = (list) => list.map(sketch).join('|');
const inside = new RegExp(any(ANYWHERE), 'g'), alone = new RegExp(`^(?:${any(ALONE)})$`), every = new RegExp(any([...ANYWHERE, ...ALONE]), 'g');
const whole = new RegExp(`^(?:${any([...ANYWHERE, ...ALONE])})$`), across = new RegExp(any(ACROSS)), okay = new RegExp(any(OKAY), 'g');
const phrase = new RegExp(PHRASES.map((p) => p.split(' ').map(sketch).join('[^a-z0-9]*')).join('|'), 'g');

// Letters from other alphabets, and Latin ones that do not come apart, as what they look like.
const LIKE = { ß: 'ss', ø: 'o', æ: 'ae', œ: 'oe', ł: 'l', đ: 'd', ð: 'd', þ: 'p', ı: 'i', ŧ: 't', ħ: 'h', ɡ: 'g', а: 'a', в: 'b', с: 'c', ԁ: 'd', е: 'e', һ: 'h', н: 'h', і: 'i', ј: 'j', к: 'k', м: 'm', п: 'n', о: 'o', р: 'p', ѕ: 's', т: 't', у: 'y', х: 'x', и: 'n', г: 'r', α: 'a', β: 'b', ε: 'e', η: 'n', ι: 'i', κ: 'k', ν: 'v', ο: 'o', ρ: 'p', σ: 'o', τ: 't', υ: 'u', χ: 'x' };
/** The text in plain small letters, and for each of those where it came from. */
function plain(text) {
  let s = ''; const at = []; let i = 0;
  for (const ch of text) { // accents, joiners and invisible marks fall away
    for (const c of ch.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu, '')) for (const d of LIKE[c] || c) for (let u = 0; u < d.length; u++) { s += d[u]; at.push(i); }
    i += ch.length;
  }
  return { s, at };
}
/** Is there a bad word in here that is not just a part of an innocent one? */
function within(s, pattern = inside) {
  const fine = [...s.matchAll(okay)].map((m) => [m.index, m.index + m[0].length]);
  return [...s.matchAll(pattern)].some((m) => !fine.some(([a, b]) => a <= m.index && b >= m.index + m[0].length));
}
const SKIN = /^[!|+(*]+|[!|+(*]+$/g, digits = (w) => w.replace(/^\d+|\d+$/g, '');
const badWord = (w) => /[a-z]/.test(w) && (within(w) || [w, w.replace(SKIN, ''), digits(w.replace(SKIN, ''))].some((x) => /[a-z]/.test(x) && alone.test(x) && !/^assess/.test(x)));
const humps = (t) => t.split(/(?<=\p{Ll})(?=\p{Lu})|(?<=\p{Lu})(?=\p{Lu}\p{Ll})|[\s_.-]+/u).filter(Boolean);

/** The stretches of a text that are not welcome, as [from, to]. */
function find(text) {
  const { s, at } = plain(text), out = [], add = (a, b) => out.push([at[a], (at[b - 1] ?? at.at(-1)) + 1]);
  const words = [...s.matchAll(/[a-z0-9@$!|+€(¢*]+/g)].map((m) => ({ w: m[0], a: m.index, b: m.index + m[0].length }));
  for (const o of words) {
    const own = text.slice(at[o.a], at[o.b - 1] + 1);
    if (badWord(o.w) || humps(own).some((h) => badWord(plain(h).s)) || o.w === '1488') add(o.a, o.b);
  }
  for (const m of s.matchAll(phrase)) add(m.index, m.index + m[0].length);
  // Letters set apart: f u c k, s.h.i.t, fu ck. Ordinary short words next to each other have to spell the word exactly.
  for (let i = 0; i < words.length;) {
    let j = i; while (j < words.length && words[j].w.length === 1) j++;
    if (j - i > 2) { const run = words.slice(i, j).map((o) => o.w).join(''); for (const m of run.matchAll(every)) if (/[a-z]/.test(m[0])) add(words[i + m.index].a, words[i + m.index + m[0].length - 1].b); }
    i = Math.max(j, i + 1);
  }
  for (let i = 0; i < words.length; i++) for (let j = i + 1, run = words[i].w; j < words.length && j < i + 8 && words[i].w.length < 3; j++) {
    if (words[j].w.length > 2) break; run += words[j].w; if (/[a-z]/.test(run) && whole.test(run)) add(words[i].a, words[j].b);
  }
  // One word with dots or lines in it.
  for (const m of s.matchAll(/[a-z0-9@$!|*]+(?:[._\-'~/\\]+[a-z0-9@$!|*]+)+/g)) { const run = m[0].replace(/[._\-'~/\\]/g, ''); if (across.test(run) || whole.test(run)) add(m.index, m.index + m[0].length); }
  return out;
}

// Cosmic King is somebody else.
const COSMIK = /[ck][o0*]+[s5$z]+[mn]+[i1!|l]+(?:k|[kc]+k(?![a-z]))/, TITLES = new RegExp(`${sketch('admin')}|${sketch('moderator')}`), STAFF = new RegExp(`^(?:the)?(?:${any(['admin', 'administrator', 'mod', 'mods', 'moderator', 'staff', 'owner', 'staffmember', 'staffteam'])})$`);
/** Could this name be taken for somebody in charge here? */
function posing(name) {
  const { s } = plain(name), tight = s.replace(/[^a-z0-9]/g, ''), parts = [...s.split(/[^a-z0-9]+/), ...humps(name).map((h) => plain(h).s), tight].flatMap((w) => [w, digits(w)]).filter(Boolean);
  return COSMIK.test(tight) || parts.some((w) => STAFF.test(w) || (TITLES.test(w) && !/badminton/.test(w) && w !== tight)) || (!/[\s_.-]/.test(name.trim()) && TITLES.test(tight) && !/badminton/.test(tight));
}

/** The name as it will be shown, or null if it cannot be used. owner: the signed-in owner may use the reserved ones. */
export function cleanName(name, owner = false) {
  if (typeof name !== 'string' || name.length > 200) return null;
  const n = name.normalize('NFKC').replace(/\s+/g, ' ').trim();
  if (!n || [...n].length > 20 || !/^[\p{Script=Latin}0-9 _.-]+$/u.test(n) || !/[\p{Script=Latin}0-9]/u.test(n)) return null;
  if (find(n).length) return null;
  const tight = plain(n).s.replace(/[^a-z0-9]/g, '');
  if (/[a-z]/.test(tight) && (across.test(tight) || whole.test(tight) || whole.test(digits(tight))) && within(tight, every)) return null;
  return !owner && posing(n) ? null : n;
}
/** Chat with bad words starred out. Spaces stay, so the line keeps its shape. */
export function maskChat(text) {
  const c = [...Array(text.length).keys()].map((i) => text[i]);
  for (const [a, b] of find(text)) for (let i = a; i < b; i++) if (!/\s/.test(c[i])) c[i] = '*';
  return c.join('');
}
