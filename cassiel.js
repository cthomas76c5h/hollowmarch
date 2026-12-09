// Cassiel, painted (Act II: docs/ACT_II_PLAN.md; the storybook night: docs/DIRECTION.md, "Art direction").
// Morna's great port at night: moonlit cobbles and clay roofs, a lantern on every counting house, the vault's old
// verdigris dome on its hill with wisteria over the wall, and the moon lying on the harbour. One painter for both of
// Cassiel's grids (the moneychangers' quarter and the harbour chain), read tile by tile.
import { ROWS, CHAIN_ROWS } from './rules/csmap.js';
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix, SHADE } = HM;

export const OX = 0, OY = 2;
const T = 16, W = 20, H = 11;
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const h2 = K.h2;

function paint(rows) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : rows[y][x]);
  const p = new Pix(320, 180);
  const is = (x, y, set) => set.includes(at(x, y));
  const tileOf = (X, Y) => [Math.floor((X - OX) / T), Math.floor((Y - OY) / T)];

  // ---------------------------------------------------------------- the ground: cobbles and yards, moon-pale, worn
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const [x, y] = tileOf(X, Math.max(OY, Y)), c = at(Math.min(W - 1, x), Math.min(H - 1, y)) || '.';
    const n = K.vnoise(X, Y, 14) * 0.7 + K.vnoise(X, Y, 4, 7) * 0.3, lx = ((X - Y * 0.5) / 320) * 0.12;
    if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.45 + lx + (Y % 3 === 0 ? 0.05 : 0), ['K', 'k', 'u', 'u', 't'])); continue; } // Morna's sea: green-black, not the Hollowwood's lilac
    if (c === 'o' || c === 'C') { // flagstones: worn slabs of different sizes, moon-grey, a little moss in the joints
      const row = ((Y - OY) / 7) | 0, off = (row % 2) * 5 + (h2(row, 3) % 3), sx = (X - OX + off) % 11, sy = (Y - OY) % 7;
      const joint = sx === 0 || sy === 0;
      const slab = (h2((X - OX + off) / 11 | 0, row) % 5) * 0.04; // each slab its own wear
      p.set(X, Y, joint ? (h2(X, Y) % 4 === 0 ? 'h' : 'I') : K.ramp(X, Y, 0.42 + slab + (n - 0.5) * 0.4 + lx, ['I', 'i', 'i', 'l', 'L']));
      continue;
    }
    if (c === '-' || c === '=') { // cobbles: round stones with dark joints
      const cx = (X - OX) % 4, cy = (Y - OY + ((X - OX) >> 2) * 2) % 4;
      p.set(X, Y, cx === 0 || cy === 0 ? 'I' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.5 + lx + (cx === 1 && cy === 1 ? 0.15 : 0), ['i', 'l', 'L', 'm']));
      continue;
    }
    if (c === 'h' || c === 'f' || c === 'd') { p.set(X, Y, K.ramp(X, Y, 0.38 + (n - 0.5) * 0.5 + lx, c === 'd' ? ['x', 'l', 'v', 'V'] : ['u', 'h', 't', 'g', 'G'])); continue; }
    p.set(X, Y, K.ramp(X, Y, 0.4 + (n - 0.5) * 0.5 + lx, ['k', 's', 'I', 's', 'i'])); // yards: packed clay, the town's own earth
  }

  // ---------------------------------------------------------------- the harbour: the moon lying on it, moored boats
  const water = (X, Y) => { const [x, y] = tileOf(X, Y); return at(x, y) === '~'; };
  for (let k = 0; k < 140; k++) { const X = h2(k, 11) % 320, Y = h2(11, k) % 180; if (water(X, Y) && water(X + 3, Y)) { p.hline(X, X + 2 + (k % 3), Y, k % 4 ? 't' : 'T'); } } // ripples
  { const cols = []; for (let x = 0; x < W; x++) { let n = 0; for (let y = 0; y < H; y++) if (at(x, y) === '~') n++; cols.push(n); }
    const mx = cols.indexOf(Math.max(...cols)), my = rows.findIndex((r) => r.includes('~'));
    K.moonOnWater(p, px(rows === ROWS ? 12 : 7) + 8, py(rows === ROWS ? my : 4) + 10, water);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === '~' && at(x, y - 1) && !'~='.includes(at(x, y - 1))) { p.hline(px(x), px(x) + 15, py(y), 'I'); p.hline(px(x), px(x) + 15, py(y) + 1, 'k'); } } // the quay's stone lip

  // ---------------------------------------------------------------- piers: weathered planks on posts
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === '=') {
    const X = px(x), Y = py(y), along = is(x, y - 1, '=-.#') || is(x, y + 1, '=-.#'); // planks run out from the land
    for (let j = 0; j < T; j++) for (let k = 3; k < 13; k++) { const plank = along ? j % 3 === 2 : k % 3 === 2; p.set(X + k, Y + j, plank ? 'I' : K.ramp(X + k, Y + j, 0.5 + (K.vnoise(X + k, Y + j, 2) - 0.5) * 0.5, ['i', 'l', 'L'])); }
    for (let j = 0; j < T; j++) { p.set(X + 2, Y + j, 'k'); p.set(X + 13, Y + j, 'k'); }
    for (const [dx, dy] of [[1, 2], [13, 2], [1, 12], [13, 12]]) { p.rect(X + dx, Y + dy, 2, 3, 'k'); p.set(X + dx + 1, Y + dy, 'x'); }
    if (h2(x, y) % 2 && is(x + 1, y, '~')) { const bx = X + 15, by = Y + 4; for (let j = 0; j < 8; j++) p.hline(bx, bx + 4 - Math.abs(j - 4) / 2, by + j, j < 2 ? 'R' : 'r'); p.vline(bx + 2, by - 6, by + 2, 'x'); } // a moored boat
  }

  // ---------------------------------------------------------------- buildings: clay roofs in rows, dark eaves, lit windows below
  const roofed = (x, y) => at(x, y) === '#';
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (roofed(x, y)) {
    const X = px(x), Y = py(y), vault = rows === ROWS && x >= 12 && y <= 3;
    if (vault) { // the vault wall: pale old stone, coursed, battlemented, wisteria over it here and there
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) { const course = (j % 5 === 0) || ((k + (j / 5 | 0) * 4) % 8 === 0); p.set(X + k, Y + j, course ? 'l' : K.ramp(X + k, Y + j, 0.55 + (K.vnoise(X + k, Y + j, 3) - 0.5) * 0.4, ['L', 'm', 'V'])); }
      if (!roofed(x, y - 1)) for (let k = 0; k < T; k += 4) p.rect(X + k, Y, 2, 2, 'I');
      if (!roofed(x, y + 1) || y === 3) { p.hline(X, X + 15, Y + 15, 'k'); if (h2(x, y) % 2) for (let j = 6; j < 15; j++) if (h2(x, j) % 3) p.set(X + 3 + (h2(x, y) % 9), Y + j, 'n'); } // old stone: green weather-streaks under the coping, nothing growing
      continue;
    }
    K.shadowBlob(p, X + 8, Y + 10, 9, 7);
    for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) { // pantiles: rows of half-rounds, lit on the moon side
      const row = j % 4, tile = (k + ((j >> 2) % 2) * 2) % 4, lit = tile === 1 || (tile === 2 && row < 2);
      p.set(X + k, Y + j, row === 3 ? 's' : lit ? (row === 0 ? 'S' : 'R') : 'r');
    }
    if (!roofed(x, y - 1)) p.hline(X, X + 15, Y, 'R');
    if (!roofed(x - 1, y)) p.vline(X, Y, Y + 15, 's');
    if (!roofed(x, y + 1)) { p.hline(X, X + 15, Y + 14, 'k'); p.hline(X, X + 15, Y + 15, 'K'); if (h2(x, y) % 3 !== 1) { p.rect(X + 5, Y + 15, 2, 1, 'F'); K.warmPool(p, X + 6, Y + 19, 6, 0.6); } } // the eave, and a lit window under it
    if (h2(x, y) % 5 === 0) { p.rect(X + 10, Y + 3, 3, 4, 'I'); p.set(X + 11, Y + 2, 'l'); p.set(X + 11, Y + 1, 'L'); } // a chimney, smoking
  }

  // ---------------------------------------------------------------- the vault hill: terraced turf, cypress, the stair
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'h') {
    const X = px(x), Y = py(y);
    for (let j = 0; j < T; j += 5) p.hline(X, X + 15, Y + j + 3, 'h');
    if (h2(x, y) % 3 === 0) K.yew(p, X + 8, Y + 6, 4, x + y); // a few cypresses, and bare turf between
  }

  // ---------------------------------------------------------------- the old wood behind the town (the forest way comes out of it)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'f') K.yew(p, px(x) + 8, py(y) + 6, 6, x * 9 + y); // dark cypress and holm-oak: a southern wood, nothing in flower

  // ---------------------------------------------------------------- counting houses: a lit door, a coin-sign, a lantern
  const counting = (x, y, strong) => {
    const X = px(x) + 8, Y = py(y) + 12;
    K.warmPool(p, X, Y + 2, 12, 0.9);
    p.rect(X - 7, Y - 8, 15, 9, 'l'); for (let k = -7; k <= 7; k += 3) p.vline(X + k, Y - 8, Y, 'i'); // a stone front
    for (let j = -13; j <= -8; j++) p.hline(X - 8 + (j + 13 > 3 ? 0 : 1), X + 8 - (j + 13 > 3 ? 0 : 1), Y + j, j === -8 ? 's' : (j % 2 ? 'R' : 'r')); // its own little roof
    p.rect(X - 2, Y - 5, 4, 5, 'E'); p.rect(X - 1, Y - 4, 2, 4, 'F'); // the door, open late
    if (strong) { p.rect(X + 3, Y - 6, 3, 3, 'Y'); p.set(X + 4, Y - 5, 'y'); } // a strongbox
    else { p.ellipse(X + 5, Y - 4, 2, 2, 'Y'); p.set(X + 5, Y - 4, 'y'); p.vline(X + 5, Y - 8, Y - 7, 'k'); } // the coin-sign
  };
  // watch posts: a round stone tower-top with a brazier
  const post = (x, y) => {
    const X = px(x) + 8, Y = py(y) + 8;
    K.shadowBlob(p, X, Y + 2, 8, 6);
    for (let j = -7; j <= 7; j++) for (let k = -7; k <= 7; k++) { const d = Math.hypot(k, j); if (d > 7.4) continue; p.set(X + k, Y + j, d > 6.2 ? ((k + j) & 1 ? 'I' : 'l') : K.ramp(X + k, Y + j, 0.5 + (k * 0.4 - j * 0.6) / 14, ['i', 'l', 'L', 'm'])); }
    K.warmPool(p, X, Y, 8, 1); p.ellipse(X, Y, 2, 2, 'D'); p.set(X, Y, 'F'); p.set(X - 1, Y - 1, 'E'); p.set(X + 1, Y - 2, 'F');
  };
  // the strongroom: an old verdigris dome, a gold finial; older than Bain, older than Morna's mint
  const dome = (x, y) => {
    const X = px(x) + 8, Y = py(y) + 9;
    for (let j = -8; j <= 6; j++) for (let k = -8; k <= 8; k++) { const d = (k * k) / 64 + (j * j) / 56; if (d > 1) continue; p.set(X + k, Y + j, d > 0.82 ? 'u' : K.ramp(X + k, Y + j, 0.5 + (k * 0.4 - j * 0.6) / 10, ['u', 'n', 'N', 'U'])); }
    for (let k = -6; k <= 6; k += 3) p.vline(X + k, Y - 6 + Math.abs(k) / 2, Y + 5, 'n');
    p.vline(X, Y - 11, Y - 8, 'y'); p.set(X, Y - 12, 'Y'); p.set(X + 1, Y - 11, 'F');
  };
  // the sailors' chapel: a star over the door, candles inside
  const chapel = (x, y) => {
    const X = px(x) + 8, Y = py(y) + 12; K.warmPool(p, X, Y + 1, 10, 0.7);
    p.rect(X - 6, Y - 9, 13, 10, 'L'); p.hline(X - 7, X + 7, Y - 10, 'l'); p.rect(X - 2, Y - 6, 4, 6, 'k'); p.set(X - 1, Y - 3, 'F'); p.set(X + 1, Y - 2, 'E');
    p.set(X, Y - 13, 'w'); p.set(X - 1, Y - 13, 'm'); p.set(X + 1, Y - 13, 'm'); p.set(X, Y - 14, 'm'); p.set(X, Y - 12, 'm');
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y);
    if (c === 'v') counting(x, y, rows === ROWS && y === 1 && x >= 13);
    if (c === 'F') post(x, y);
    if (c === 'T') chapel(x, y);
    if (c === 'C') { if (rows === ROWS) dome(x, y); else winchHouse(p, x, y); }
  }
  // the vault gate: a sun-disc carved over it, as at every old door in Avarre
  if (rows === ROWS) K.sunStone(p, px(15) + 8, py(3) + 3, 4);

  // lanterns along the streets and the quay
  for (let x = 2; x < W; x += 7) for (const y of rows.map((r, j) => (r.split('').filter((ch) => ch === '-').length > 14 ? j : -1)).filter((j) => j >= 0)) if (!is(x, y - 1, '#~')) K.lantern(p, px(x) + 2, py(y) - 2);

  K.vignette(p, 24);
  return p;
}

/** the chain-house at the end of the mole: a squat stone tower, the great winch, the chain going down into the water */
function winchHouse(p, x, y) {
  const X = px(x) + 8, Y = py(y) + 8;
  K.warmPool(p, X - 4, Y + 4, 9, 0.8);
  p.ellipse(X, Y, 6, 6, 'I'); p.ellipse(X, Y, 4, 4, 'k'); // the drum of the winch
  for (let a = 0; a < 8; a++) { const t = (a * Math.PI) / 4; p.line(X, Y, Math.round(X + Math.cos(t) * 6), Math.round(Y + Math.sin(t) * 6), 'i'); }
  p.ellipse(X, Y, 1, 1, 'l');
  for (let k = 0; k < 10; k++) p.set(X - 7 - k, Y - 1 + (k % 2), k % 2 ? 'I' : 'i'); // the chain, out along the mole edge to the water
  p.set(X - 4, Y + 5, 'F'); p.set(X - 4, Y + 6, 'E'); // a lamp on the winch-post
}

const PICS = new Map();
const canvasOf = (rows) => {
  if (!PICS.has(rows)) { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; paint(rows).draw(cv.getContext('2d')); PICS.set(rows, cv); }
  return PICS.get(rows);
};
let QPIC = null;
/** the quarter as painted (the hub walks it: morna.js) */
export const picture = () => (QPIC = QPIC || paint(ROWS));
export function drawCassiel(c) { c.drawImage(canvasOf(ROWS), 0, 0); }
export function drawHarbour(c) { c.drawImage(canvasOf(CHAIN_ROWS), 0, 0); }
export { ROWS, CHAIN_ROWS };
