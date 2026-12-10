// Avel, painted (Act II: docs/ACT_II_PLAN.md; art direction: docs/DIRECTION.md, "Archaeological Romanticism").
// The charter city's belief is that an official history can be trusted, so its language is *the record and its erasure*:
// honey-pale old stone that never burned, laid in a far older bond than anything Avarran; on it, the College's newer halls
// in dark timber with shelves to the roof; twenty years of birch grown up through the rest; soot where the first fire
// stopped, exactly at the edge of the old stone. Ink-blue for the scholars' doors. One warm light: the reading-room lamp.
// One painter for both of Avel's grids (Sanctuary at dusk; the Nine Lamps at night), read tile by tile.
import { ROWS, LAMP_ROWS, LAMPS } from './rules/avmap.js';
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix } = HM;

export const OX = 0, OY = 2;
const T = 16, W = 20, H = 11;
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const h2 = K.h2;

function paint(rows, night) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : rows[y][x]);
  const p = new Pix(320, 180);
  const is = (x, y, set) => set.includes(at(x, y));
  const tileOf = (X, Y) => [Math.floor((X - OX) / T), Math.floor((Y - OY) / T)];
  const dim = night ? -0.14 : 0;

  // ---------------------------------------------------------------- the ground
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const [x, y] = tileOf(X, Math.max(OY, Y)), c = at(Math.min(W - 1, x), Math.min(H - 1, y)) || '.';
    const n = K.vnoise(X, Y, 12) * 0.7 + K.vnoise(X, Y, 4, 3) * 0.3, lx = ((X - Y * 0.5) / 320) * 0.12 + dim;
    if (c === 'o' || c === 'T' || c === 'F' || c === 'C' || c === 'h') { // the old stone: long slabs in a running bond far older than Avarre, honey-pale, no scorch
      const row = ((Y - OY) / 5) | 0, off = (row % 2) * 7, sx = (X - OX + off) % 14, sy = (Y - OY) % 5;
      p.set(X, Y, sx === 0 || sy === 0 ? 'x' : K.ramp(X, Y, 0.5 + (h2((X - OX + off) / 14 | 0, row) % 4) * 0.04 + (n - 0.5) * 0.35 + lx, ['x', 'v', 'v', 'V', 'w']));
      continue;
    }
    if (c === '-') { p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.5 + lx, ['q', 'x', 'x', 'v'])); continue; } // the walks: packed earth over stone
    if (c === 'v' || c === 'r') { p.set(X, Y, K.ramp(X, Y, 0.35 + (n - 0.5) * 0.4 + lx, c === 'r' ? ['K', 'k', 'I', 'k'] : ['Q', 'q', 'q', 'p'])); continue; } // timber halls (and, after, their ash)
    if (c === 'a' || c === 'b') { p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.4, ['K', 'k', 'I'])); continue; }
    if (c === '#') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.4 + lx, ['I', 'i', 'l', 'x'])); continue; } // ruined walls: grey rubble on honey footings
    if (c === 's' || c === '~') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.4 + lx, ['u', 't', 'T'])); continue; } // the cistern's water
    p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.5 + lx, ['h', 'g', 'g', 'G'])); // grass, and the ground under the birch
  }
  // soot: where the first fire stopped, on the edge of the old stone (the evidence, laid down plainly)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (is(x, y, 'oTFC') ) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (is(x + dx, y + dy, 'vf')) {
    for (let k = 0; k < T; k++) { const X = px(x) + (dx === 1 ? 15 : dx === -1 ? 0 : k), Y = py(y) + (dy === 1 ? 15 : dy === -1 ? 0 : k); if (h2(X, Y) % 3) p.set(X, Y, 'I'); }
  }

  // ---------------------------------------------------------------- the halls: dark timber, shelf-lines, a blue door
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'v') {
    const X = px(x), Y = py(y);
    for (let j = 2; j < T; j += 4) p.hline(X + 1, X + 14, Y + j, 'Q'); // the shelves, seen through the gaps in the boards
    for (let k = 3; k < T; k += 5) p.vline(X + k, Y, Y + 15, 's');
    if (!is(x, y - 1, 'v')) { p.hline(X, X + 15, Y, 'p'); p.hline(X, X + 15, Y + 1, 'q'); } // the eaves
    if (!is(x, y + 1, 'v') && x % 3 === 2) { p.rect(X + 6, Y + 10, 4, 6, 'B'); p.vline(X + 6, Y + 10, Y + 15, 'b'); } // a scholar's door, ink-blue
  }
  // ---------------------------------------------------------------- ruined walls: courses of the old stone, broken off
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === '#') {
    const X = px(x), Y = py(y);
    for (let j = 0; j < T; j += 4) p.hline(X, X + 15, Y + j, 'x');
    if (!is(x, y - 1, '#')) for (let k = 0; k < T; k += 5) p.rect(X + k, Y, 3, 2 + (h2(x, k) % 3), 'v');
  }
  // ---------------------------------------------------------------- birch: white trunks, pale leaves, twenty years of them
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'f') {
    const X = px(x) + 4 + (h2(x, y) % 8), Y = py(y) + 3;
    for (let j = 0; j < 11; j++) { p.set(X, Y + j, j % 4 === 1 ? 'k' : 'w'); p.set(X + 1, Y + j, j % 3 === 2 ? 'I' : 'm'); }
    K.leafClump(p, X + 1, Y + 1, 5, { seed: x * 13 + y, cool: true });
    if (h2(y, x) % 2) { const X2 = px(x) + 12 - (h2(x, y) % 5); for (let j = 4; j < 13; j++) p.set(X2, py(y) + j, j % 4 ? 'm' : 'k'); }
  }
  // ---------------------------------------------------------------- plinths, the reading room, the stair-house
  const plinth = (x, y, lit) => {
    const X = px(x) + 8, Y = py(y) + 10;
    p.rect(X - 4, Y - 2, 9, 5, 'V'); p.hline(X - 4, X + 4, Y + 3, 'x');
    p.vline(X, Y - 10, Y - 3, 'y'); p.rect(X - 2, Y - 13, 5, 4, lit ? 'F' : 'I'); p.set(X, Y - 14, 'y');
    if (lit) { K.warmPool(p, X, Y - 8, 10, 0.9); p.set(X, Y - 12, 'E'); }
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y);
    if (c === 'T') plinth(x, y, false);
    if (c === 'F') { // the reading room: a low old building with one window lit
      const X = px(x), Y = py(y); p.rect(X + 1, Y + 2, 14, 13, 'v'); p.hline(X, X + 15, Y + 1, 'V'); p.hline(X + 1, X + 14, Y + 14, 'x');
      p.rect(X + 5, Y + 6, 5, 5, 'F'); p.vline(X + 7, Y + 6, Y + 10, 'E'); K.warmPool(p, X + 7, Y + 12, 12, 1);
    }
    if (c === 'C') { // the stair-house: older still, square, a sun-disc over a door that opens downward
      const X = px(x), Y = py(y); p.rect(X + 1, Y + 1, 14, 14, 'V'); for (let j = 3; j < 15; j += 4) p.hline(X + 1, X + 14, Y + j, 'v');
      p.rect(X + 5, Y + 8, 6, 7, 'K'); K.sunStone(p, X + 8, Y + 4, 3);
    }
  }
  if (night) for (const [x, y] of LAMPS) if (at(x, y) === 'C') { K.warmPool(p, px(x) + 8, py(y) + 6, 8, 0.4); } // the stair-house's great lamp, cold
  K.vignette(p, night ? 40 : 24);
  return p;
}

const PICS = new Map();
const canvasOf = (key, rows, night) => {
  if (!PICS.has(key)) { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; paint(rows, night).draw(cv.getContext('2d')); PICS.set(key, cv); }
  return PICS.get(key);
};
let QPIC = null;
/** the College as painted (the hub walks it: charter.js) */
export const picture = () => (QPIC = QPIC || paint(ROWS, false));
export function drawAvel(c) { c.drawImage(canvasOf('avel', ROWS, false), 0, 0); }
export function drawLamps(c) { c.drawImage(canvasOf('lamps', LAMP_ROWS, true), 0, 0); }
export { ROWS, LAMP_ROWS };
