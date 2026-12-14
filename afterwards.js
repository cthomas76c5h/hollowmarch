// Afterwards: what became of each of the company (docs/DIRECTION.md, "The character-first layer"). After the spring
// and before the end card, one card for everyone who marched: what they did with the rest of their life, or where
// they fell. Two who reached an A support (supports.js) share a card.
//
// The war was one season of these people's lives. Each of them wanted something that had nothing to do with it: an
// inn, a school, somewhere warm. The card says whether they got it. Wren, Garran and Seraphine are not here: the
// ending and the spring are theirs.
import { SUPPORTS, keyOf } from './supports.js';

const HM = typeof window !== 'undefined' ? window.HM : null;
const T = 'Tobin the Drover', K = 'Kit Sallow', O = 'Odile Pennywort', D = 'Captain Edda Dunmore', B = 'Bryony Marrow', Y = 'Dame Ysolde Marr',
  M = 'Master Merrin Lisle', S = 'Sergeant Bram Tolley', MAUD = 'Maud Fenner', ANSEL = 'Brother Ansel', TAMSIN = 'Tamsin Hale', G = 'Sir Garran Vale';

/** where a battle was, as a card says it (game.js notes the last battle's id) */
export const FELL_AT = {
  smoke: 'the Twin Fords', greywater: 'Greywater', crownfall: 'Crownfall Vale', hollowwood: 'the forty-seventh village', hollowway: 'the old wood',
  cassiel: 'Cassiel', harbour: 'the harbour chain', avel: 'Avel', lamps: 'Avel', exile: 'the upper ferry', throne: 'the capital', square: 'the Square',
  genealogist: 'the royal cellars', processional: 'the processional way', shaft: 'the shaft', wick: 'the lamp-house',
};
export const placeOf = (id) => FELL_AT[id] || (/^deep/.test(id || '') ? 'the lamp-house' : 'the road');

/** Each person: what they are called on the card, what became of them, and what their death left undone.
 *  with: a sentence added when they hold an A support with someone whose own ending is elsewhere (Wren, Garran). */
export const AFTER = {
  [MAUD]: { as: 'of Hollowmarch',
    lived: 'Maud went home and counted the spoons. One summer she walked to Cassiel to look at the sea. She said it was a lot of water for what you got, and stayed four days.',
    with: { [G]: 'The chicken outlived three foxes. It still owes her an egg.' },
    fell: 'She never saw the sea.' },
  [ANSEL]: { as: 'of the hall shrine',
    lived: 'Ansel grew peas. He remembered everyone the company had met, and wrote to most of them. A surprising number wrote back. He kept the letters in the pea shed.',
    fell: 'The peas came up anyway. Nobody knew when to pick them.' },
  [TAMSIN]: { as: 'scholar of Avel',
    lived: 'Tamsin wrote a history in nine volumes. A ferryman corrected a date in the second. She thanked him in the third. She has not forgiven him.',
    fell: 'Her satchel went back to Avel. Nobody there could read her hand.' },
  Corlis: { as: 'late of the Pennants',
    lived: 'Corlis mended fences in Hollowmarch for a year. Then he won a mule at cards, lost it at cards, and won it back. He named it Restitution. It bites.',
    fell: 'The fence at Hollowmarch still leans.' },
  [T]: { as: 'drover',
    lived: "Tobin opened the Drover's Rest on the Greywater road. The stew was known for a hundred miles, though nobody would say what for. The beds were good.",
    fell: 'There is no inn on the Greywater road.' },
  [K]: { as: 'finder of things',
    lived: 'Kit opened a fencing school in a barn at Wennick. He taught nine pupils, and told each of them he had once fought seven men. The number has since gone up.',
    with: { Wren: 'He still goes to the harvest dance. He is told the fiddler has got no better.', [G]: 'He makes every pupil check a girth first. None of them has a horse.' },
    fell: 'Nobody at Wennick teaches the sword.' },
  [O]: { as: 'herbalist',
    lived: 'Odile went south, to somewhere warm. Within a month there was a queue at her door. She treated every one of them, complained about each, and drew the lichen on their walls.',
    fell: 'She never got anywhere warm.' },
  [D]: { as: 'captain',
    lived: 'Dunmore took a captaincy on the Greywater road, on terms she wrote herself. Her company was paid on time, every time. Recruits said she was hard. None of them left.',
    fell: "Her company's last pay was never claimed." },
  Rook: { as: 'of the forty-seventh village',
    lived: 'Rook went home under the leaves with stories nobody believed. The counters tied them into a cord anyway. It is the longest in the Hollowwood, and children have to learn it.',
    fell: 'The counters tied one grey knot.' },
  [B]: { as: 'of the water-stair',
    lived: 'Bryony went back to the water-stair and sent the company a bill. It listed a boathook, two stabbings and "weather". It was paid. She was so surprised she framed it.',
    fell: 'Her bill was never sent.' },
  [Y]: { as: 'of the Old Guard',
    lived: 'Ysolde bought her sword back from Cassiel at twice what she sold it for, and called it cheap. Every spring she comes to Hollowmarch and sits on the step with Garran. They do not say much. It takes all day.',
    alone: 'Ysolde bought her sword back from Cassiel at twice what she sold it for, and called it cheap. Every spring she comes to Hollowmarch and sits on the step. Nobody else does.',
    fell: 'She held one more street. It was enough.' },
  [M]: { as: 'lamp-keeper of Avel',
    lived: 'Merrin went back to Avel and trimmed nine lamps every night. A slate hangs by his door with a five-legged horse on it. Students ask what it means. He tells them: a horse.',
    fell: 'A student trims the lamps at Avel now. She does it badly, and every night.' },
  [S]: { as: 'of the road guard',
    lived: 'Tolley went back to the Wennick road and kept it, as he had for twelve years. This time somebody paid him. He did not know what to do with the money, and bought the road a bench.',
    fell: 'The Wennick road has no bench.' },
};

/** Two who reached A, by the pair's key (supports.js). One card for both. */
export const PAIRED = {
  [keyOf(T, 'Corlis')]: "Tobin opened the Drover's Rest on the Greywater road. Over the hearth hung a sword that was not a very good one. Corlis drank there free for life. He had it in writing. The writing said eleven.",
  [keyOf(MAUD, T)]: "The Drover's Rest had the best stew on the Greywater road. Tobin's name was over the door. Maud had the table by the fire. She never paid, and never once went into the kitchen, as far as anyone could prove.",
  [keyOf(K, D)]: "Sallow and Dunmore's school of arms opened in a barn at Wennick. He told the stories. She taught the guard. Pupils soon learned which of them to believe, and went on listening to the other.",
  [keyOf(O, ANSEL)]: 'Odile went south, to somewhere warm. Ansel wrote to her every month about peas. She wrote back about lichen. Neither read the other closely. Neither missed a month in thirty years.',
  [keyOf(TAMSIN, MAUD)]: "Tamsin's history ran to nine volumes. The fourth has an appendix on the weather of the march, in two columns. One is headed SKY. The other is headed FENNER. The second is never wrong.",
};

const ORDER = [MAUD, ANSEL, T, TAMSIN, 'Corlis', K, O, D, S, 'Rook', B, Y, M];
const short = (n) => ({ [T]: 'Tobin', [D]: 'Edda Dunmore', [S]: 'Bram Tolley', [M]: 'Merrin Lisle', [Y]: 'Ysolde Marr' })[n] || n.replace(/^Brother /, '');
/** did this person ever march with the company? The founders and Tobin always did; the rest had to join. */
function marched(save, n) {
  if ([MAUD, ANSEL, T].includes(n)) return true;
  if (n === TAMSIN || n === 'Corlis') return !!(save.flags || {}).greywater;
  if (n === S) return ((save.bands || {}).b4 || {}).fate === 'joined';
  return !!(save.joined || {})[n];
}
const fallen = (save, n) => !!((save.roster || {})[n] || {}).fallen;
const rank = (save, a, b) => ((save.bonds || {})[keyOf(a, b)] || {}).rank || 0;

/** The cards, in the order people joined: { names, as, text, fell }. A pair at A shares one, if both lived; someone in
 *  two such pairs goes with whoever they spent more turns beside. */
export function afterwards(save) {
  const who = ORDER.filter((n) => marched(save, n)), alive = (n) => who.includes(n) && !fallen(save, n);
  const pairs = SUPPORTS.filter((p) => PAIRED[p.key] && p.names.every(alive) && rank(save, ...p.names) >= 3)
    .sort((a, b) => save.bonds[b.key].pts - save.bonds[a.key].pts);
  const taken = new Map();
  for (const p of pairs) if (!p.names.some((n) => taken.has(n))) p.names.forEach((n) => taken.set(n, p));
  const cards = [], done = new Set();
  for (const n of who) {
    if (done.has(n)) continue;
    const A = AFTER[n], p = taken.get(n);
    if (fallen(save, n)) { cards.push({ names: [n], as: A.as, fell: placeOf(((save.roster || {})[n] || {}).fellAt), text: A.fell }); continue; }
    if (p) { p.names.forEach((x) => done.add(x)); cards.push({ names: ORDER.filter((x) => p.names.includes(x)), as: null, text: PAIRED[p.key] }); continue; }
    const garranGone = fallen(save, G);
    const extra = Object.entries(A.with || {}).filter(([o]) => rank(save, n, o) >= 3 && !fallen(save, o)).map(([, t]) => t);
    cards.push({ names: [n], as: A.as, text: [n === Y && garranGone ? A.alone : A.lived, ...extra.slice(0, 1)].join(' ') });
  }
  return cards.map((c) => ({ ...c, title: c.names.map(short).join(' and ') }));
}

// ---------------------------------------------------------------- the roll: one card a page, then the end card
function wrap(text, w) {
  const out = []; let line = '';
  for (const word of text.split(' ')) { const t = line ? `${line} ${word}` : word; if (line && HM.textWidth(t) > w) { out.push(line); line = word; } else line = t; }
  if (line) out.push(line);
  return out;
}
export class Afterwards {
  /** save: the march; next(): the end card */
  constructor({ save, next }) { this.cards = afterwards(save); this.next = next; this.i = 0; this.t = 0; }
  update(dt) { this.t += dt; }
  move() {} point() {} cancel() {}
  click() { this.confirm(); return true; }
  confirm() { if (this.t < 0.5) return; this.t = 0; if (++this.i >= this.cards.length) this.next(); }
  draw(c) {
    const p = new HM.Pix(320, 180); p.rect(0, 0, 320, 180, 'K');
    const k = this.cards[Math.min(this.i, this.cards.length - 1)];
    if (k) {
      const mid = (s, y, col) => HM.text(p, s, Math.round(160 - HM.textWidth(s) / 2), y, col);
      mid(k.title, 40, k.fell ? 'v' : 'Y');
      if (k.fell) mid(`fell at ${k.fell}`, 54, 'v'); else if (k.as) mid(k.as, 54, 'v');
      wrap(k.text, 250).forEach((l, n) => mid(l, 76 + n * 11, 'V'));
      mid(`${this.i + 1} / ${this.cards.length}`, 164, 'i');
    }
    p.draw(c, 0, 0);
  }
}
