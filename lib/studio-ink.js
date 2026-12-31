// What is written on the studio's whiteboard: a list of short strokes, drawn in order. The room server keeps one for everybody;
// the owner's browser keeps one too, so the board is still there next time.
// A stroke is flat: the tool (0 red, 1 blue, 2 black, 3 the eraser), then x, y, x, y... in whole dots from the top left corner.
// Friends are untrusted, so every number is checked.

export const WIDE = 2048, TALL = 1024, ERASER = 3;
export const LONG = 241; // numbers in one stroke at most
const EDGE = 80, KEEP = 300000; // dots past the rim, for the eraser; and how much is kept, in characters

const stroke = (s) => Array.isArray(s) && s.length >= 3 && s.length <= LONG && s.length % 2 === 1 && Number.isInteger(s[0]) && s[0] >= 0 && s[0] <= ERASER
  && s.every((v, i) => !i || (Number.isInteger(v) && v >= -EDGE && v <= (i % 2 ? WIDE : TALL) + EDGE));
/** The strokes in a message, or null when anything about them is wrong. */
export const cleanInk = (l) => (Array.isArray(l) && l.length > 0 && l.length <= 100 && l.every(stroke) ? l.map((s) => [...s]) : null);

export class Ink {
  list = []; size = 0;
  constructor(list) { const l = Array.isArray(list) ? list.filter(stroke) : []; if (l.length) this.add(l); }
  add(strokes) { for (const s of strokes) { this.list.push(s); this.size += s.length * 5; } let n = 0; while (this.size > KEEP) this.size -= this.list[n++].length * 5; if (n) this.list.splice(0, n); }
  wipe() { this.list = []; this.size = 0; }
}
