// The company's record as a travelling scholar's journal (the interface's second pass; the director, Dec 16): a book
// open on two pages. The left page indexes what has been found by its kind of evidence; the right page is the entry
// written up: its title in rubric, an inscription's own words as a charcoal rubbing, the text under a drop capital
// with quotations in clay, and at the foot where it was found and whose it is. Nothing here connects one entry to
// another, counts what is missing, or says which is true (progress.js RECORD). The rubbing is drawn only from an
// inscription's own recorded words (RECORD words), never guessed from its text.
import { RECORD } from './progress.js';

const HM = window.HM;
export const KINDS = [['document', 'documents'], ['inscription', 'inscriptions'], ['artifact', 'artifacts'], ['testimony', 'testimony']];

/** what has been found, as the journal orders it: by kind, and within a kind in the order found */
export function entries(save) {
  const found = Object.keys(save.record || {}).filter((id) => RECORD[id]);
  return KINDS.flatMap(([k]) => found.filter((id) => RECORD[id].kind === k)).map((id) => ({ id, no: found.indexOf(id) + 1, ...RECORD[id] }));
}

const Wd = (s) => HM.textWidth(s);
function wrap(s, w) {
  const out = []; let line = '';
  for (const word of s.split(' ')) { const t = line ? `${line} ${word}` : word; if (Wd(t) > w && line) { out.push(line); line = word; } else line = t; }
  if (line) out.push(line); return out;
}
/** an illuminated initial: the letter at twice its size in clay, on a gold-ruled square of pale vellum; its width */
function initial(p, ch, x, y) {
  const g = HM.font[ch] || HM.font['?'], w = g[0].length * 2;
  p.rect(x, y, w + 6, 18, 'y'); p.rect(x + 1, y + 1, w + 4, 16, 'w');
  g.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') p.rect(x + 3 + i * 2, y + 2 + j * 2, 2, 2, j < 2 ? 'r' : 's'); }));
  return w + 6;
}
function page(p, x, y, w, h, right) {
  p.rect(x, y, w, h, 'V'); p.hline(x, x + w - 1, y, 'w'); p.hline(x, x + w - 1, y + h - 1, 'x');
  const g = right ? x : x + w - 1, d = right ? 1 : -1; // the gutter: a fold of shade toward the spine
  for (let j = 0; j < h; j++) { p.set(g, y + j, 'v'); p.set(g + d, y + j, j % 2 ? 'v' : 'V'); }
}
/** text in ink, with quotations in clay: a quote mark opens after a space or the start, and closes before a space or a stop */
function inked(p, lines, ty, lead) {
  let inQ = false;
  lines.forEach(([l, x], j) => {
    let cx = x;
    [...l].forEach((ch, n) => {
      const prev = n ? l[n - 1] : ' ', next = l[n + 1] || ' ', mark = ch === '"' || ch === "'";
      if (mark && !inQ && /[\s(]/.test(prev)) inQ = true;
      HM.text(p, ch, cx, ty + j * lead, inQ ? 'r' : 'k'); cx += Wd(ch) + 1;
      if (mark && inQ && n > 0 && !/[\s(]/.test(prev) && /[\s.,:;)?!]/.test(next)) inQ = false;
    });
  });
}

/** the book, open at entry i of list (entries()); top is the index page's first row */
export function drawJournal(p, list, i, top) {
  p.rect(0, 0, 320, 180, 'k'); p.rect(2, 2, 316, 176, 's'); p.rect(3, 3, 314, 174, 'r'); p.rect(4, 4, 312, 172, 's');
  page(p, 7, 6, 153, 168, false); page(p, 160, 6, 153, 168, true);
  // the left page: the index, by kind
  const iw = initial(p, 'T', 13, 10); HM.text(p, 'he record', 13 + iw + 2, 20, 's');
  const n = `${list.length} found`; HM.text(p, n, 152 - Wd(n), 20, 'I');
  p.hline(13, 152, 30, 'v');
  const rows = [];
  for (const [k, label] of KINDS) { const of = list.filter((e) => e.kind === k); if (!of.length) continue; rows.push({ head: label, k, n: of.length }); of.forEach((e) => rows.push({ e })); }
  const per = 13, at = rows.findIndex((r) => r.e && r.e === list[i]);
  top = Math.max(0, Math.min(top, at - 1, rows.length - per)); if (at > top + per - 2) top = Math.min(at - per + 2, rows.length - per); top = Math.max(0, top);
  rows.slice(top, top + per).forEach((r, k) => {
    const y = 34 + k * 10;
    if (r.head) { HM.icon(p, r.k, 13, y - 1); HM.text(p, r.head, 25, y, 's'); HM.text(p, `${r.n}`, 152 - Wd(`${r.n}`), y, 'I'); return; }
    const on = r.e === list[i];
    if (on) HM.ribbon(p, 29, y - 2, 123);
    let t = r.e.name; while (Wd(t) > 118 && t.length > 4) t = t.slice(0, -2) + '.';
    HM.text(p, t, 31, y, on ? 'K' : 'k');
  });
  if (top > 0) HM.caret(p, 146, 32, true);
  if (top + per < rows.length) HM.caret(p, 146, 165, false);
  if (!list.length) { HM.text(p, 'nothing found yet', 25, 40, 'I'); return top; }
  // the right page: the entry, written up
  const e = list[i], X = 168, WW = 137;
  HM.icon(p, e.kind, X, 10); HM.text(p, e.kind, X + 12, 11, 'I');
  const no = `no. ${e.no}`; HM.text(p, no, 305 - Wd(no), 11, 'I');
  const title = wrap(e.name, WW); title.forEach((l, j) => HM.text(p, l, X, 24 + j * 10, 's'));
  HM.divider(p, X, 305, 27 + title.length * 10);
  // the foot: where it was found and whose it is, set apart under a short rule
  const foot = [e.where && `found: ${e.where}`, e.by && `from: ${e.by}`].filter(Boolean).flatMap((s) => wrap(s, WW));
  const footY = 170 - foot.length * 9, bottom = foot.length ? footY - 6 : 168;
  // the text: a drop capital beside its first two lines. Too long for the page at a 10 px lead, it closes up to 9
  let y = 33 + title.length * 10;
  const layout = (lead, withRubbing) => {
    let ty = y, rub = null;
    const words = withRubbing && e.words;
    if (words) { const ls = wrap(words.toUpperCase(), WW - 12); rub = { ls, y: ty, h: ls.length * 10 + 8 }; ty += rub.h + 5; }
    // a drop capital, unless the text opens with a quotation: then it begins plainly, its quote marks its own
    const cap = /^[A-Za-z]/.test(e.lore), dw = cap ? Wd(e.lore[0].toUpperCase()) * 2 + 9 : 0, lines = []; let rest = cap ? e.lore.slice(1) : e.lore;
    for (let j = 0; j < (cap ? 2 : 0) && rest; j++) { const l = wrap(rest, WW - dw - 3)[0]; lines.push([l, X + dw + 3]); rest = rest.slice(l.length).trim(); }
    wrap(rest, WW).forEach((l) => lines.push([l, X]));
    return { rub, ty, lines, lead, cap, fits: ty + 2 + Math.max(lines.length * lead, cap ? 18 : 0) <= bottom };
  };
  // the rubbing is a picture of the words, never at the cost of reading them: it goes first when the page is short
  const L = [layout(10, true), layout(9, true), layout(10, false), layout(9, false)].find((o) => o.fits) || layout(9, false);
  if (L.rub) {
    const { ls, y: ry, h } = L.rub; p.rect(X, ry, WW + 1, h, 'I');
    for (let j = 0; j < h; j += 2) for (let x = X + (j % 4 ? 1 : 0); x < X + WW; x += 3) p.set(x, ry + j, 'i');
    p.hline(X, X + WW, ry, 'k'); p.hline(X, X + WW, ry + h - 1, 'k');
    ls.forEach((l, j) => HM.text(p, l, X + (WW >> 1) - (Wd(l) >> 1), ry + 5 + j * 10, 'V'));
  }
  if (L.cap) initial(p, e.lore[0].toUpperCase(), X, L.ty);
  inked(p, L.lines, L.ty + 1, L.lead);
  if (foot.length) { p.hline(X, X + 50, footY - 4, 'v'); foot.forEach((l, j) => HM.text(p, l, X, footY + j * 9, 'I')); }
  return top;
}
