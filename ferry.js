// The upper ferry, painted (Act II: Thale's exile; art direction: docs/DIRECTION.md, "Archaeological Romanticism").
// The exile's belief to test is that loyalty requires obedience, and its language is *a discipline kept with nobody to
// keep it for*: a cold slate dawn on the Hollow where it comes down out of the mountains; rust bracken on the hills; one
// grey stone house with a turf roof, its woodpile stacked as squarely as a court ledger; and on a line by the door, the
// only colour of the old life, an oxblood chamberlain's coat hung out to air and never worn. One warm light: the ferry
// lantern at the landing, where the rope goes over the water.
import { ROWS, LANDING, BEACON, BYRE } from './rules/thmap.js';
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix } = HM;

export const OX = 0, OY = 2;
const T = 16, W = 20, H = 11;
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const h2 = K.h2;

function paint(rows) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : rows[y][x]);
  const p = new Pix(320, 180);
  const is = (x, y, set) => set.includes(at(x, y));
  const tileOf = (X, Y) => [Math.floor((X - OX) / T), Math.floor((Y - OY) / T)];

  // ---------------------------------------------------------------- the ground: dawn light from the east, off the snow
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const [x, y] = tileOf(X, Math.max(OY, Y)), c = at(Math.min(W - 1, x), Math.min(H - 1, y)) || '.';
    const n = K.vnoise(X, Y, 12) * 0.7 + K.vnoise(X, Y, 4, 3) * 0.3, lx = ((X - 160) / 320) * 0.1;
    if (c === '~') { // the Hollow, fast and dark under the mountains; the current drawn in pale threads
      const thread = (h2((X / 9) | 0, Y) % 23 === 0) || ((X + Y * 3 + ((Y * 7) % 11)) % 29 === 0);
      p.set(X, Y, thread ? 'T' : K.ramp(X, Y, 0.38 + (n - 0.5) * 0.35 + lx, ['k', 'u', 'u', 't']));
      continue;
    }
    if (c === 'M') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.5 + lx + (Y < 40 ? 0.12 : 0), ['I', 'i', 'l', 'L', 'm'])); continue; } // slate, and old snow on the tops
    if (c === '-') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.45 + lx, ['q', 'x', 'x', 'v'])); continue; } // the bank road: packed earth
    if (c === 'o') { p.set(X, Y, (X + Y) % 5 === 0 ? 'Q' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.3, ['Q', 'q', 'p'])); continue; } // the landing: tarred planks
    if (c === 'h') { p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.6 + lx, ['s', 'r', 'h', 'R', 'g'])); continue; } // the hill: rust bracken through thin grass
    if (c === 'v') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.3, ['I', 'i', 'l'])); continue; } // the house's stone, under its roof
    p.set(X, Y, K.ramp(X, Y, 0.42 + (n - 0.5) * 0.5 + lx, ['u', 'h', 'g', 'g', 'G'])); // meadow, cold-green in the morning
  }
  // the bank: a line of shingle where the meadow meets the river
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!is(x, y, '~M') && is(x, y - 1, '~')) for (let k = 0; k < T; k++) { const X = px(x) + k, Y = py(y); p.set(X, Y, h2(X, 1) % 3 ? 'x' : 'v'); if (h2(X, 2) % 4 === 0) p.set(X, Y + 1, 'x'); }

  // ---------------------------------------------------------------- alder and bracken: dark leaves, rust underneath
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'f') {
    const X = px(x) + 4 + (h2(x, y) % 7), Y = py(y) + 4;
    for (let j = 0; j < 4; j++) { p.set(X + (h2(j, x) % 9) - 3, Y + 9 + (j % 2), 'r'); p.set(X + (h2(x, j) % 9) - 4, Y + 10, 'R'); } // bracken at the foot
    p.vline(X, Y + 3, Y + 11, 'q'); p.vline(X + 1, Y + 4, Y + 11, 'Q');
    K.leafClump(p, X + 1, Y + 1, 5, { seed: x * 17 + y * 3, cool: true });
  }

  // ---------------------------------------------------------------- the ferry-house: grey stone, turf roof, a squared woodpile
  {
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'v') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const X0 = px(x0) + 1, Y0 = py(y0) + 4, X1 = px(x1) + 14, Y1 = py(y1) + 15;
    K.shadowBlob(p, (X0 + X1) >> 1, Y1, (X1 - X0) >> 1, 3);
    p.rect(X0, Y0 + 6, X1 - X0 + 1, Y1 - Y0 - 5, 'i'); // the walls
    for (let Y = Y0 + 8; Y < Y1; Y += 4) for (let X = X0 + ((Y >> 2) % 2) * 3; X < X1; X += 6) p.hline(X, X + 4, Y, 'I'); // coursed stone
    for (let j = 0; j < 7; j++) p.hline(X0 - 2 + j, X1 + 2 - j, Y0 + j, j === 0 ? 'h' : j % 2 ? 'g' : 'h'); // the turf roof
    p.rect(X0 + 6, Y1 - 9, 5, 9, 'Q'); p.vline(X0 + 6, Y1 - 9, Y1, 'K'); // the door, west, onto the road
    p.rect(X1 - 9, Y0 + 10, 4, 3, 'k'); // one small window
    // the woodpile against the south wall, stacked square: a court's habit, kept with nobody to see it
    for (let j = 0; j < 3; j++) for (let k = 0; k < 6; k++) { const X = X0 + 14 + k * 3, Y = Y1 - 4 - j * 3; p.rect(X, Y, 3, 3, 'q'); p.set(X + 1, Y + 1, 'p'); }
    // the line by the door, and on it the oxblood coat of a Lord Chamberlain, aired and never worn
    const LX = X0 - 12, LY = Y0 + 6; p.vline(LX, LY, Y1, 'Q'); p.hline(LX, X0 - 1, LY, 'k');
    p.rect(LX + 3, LY + 1, 7, 9, 's'); p.rect(LX + 4, LY + 1, 5, 8, 'r'); p.vline(LX + 6, LY + 1, LY + 8, 'Y'); p.set(LX + 6, LY + 3, 'F'); // its chain-of-office stitching, gold
  }
  // ---------------------------------------------------------------- the landing: the rope over the water, and the lantern
  {
    const [lx, ly] = LANDING, X = px(lx) + 8, Y = py(ly) + 4;
    for (let k = 0; Y - k >= OY; k++) p.set(X + ((k / 6) | 0) % 2, Y - k, k % 3 ? 'Q' : 'q'); // the ferry rope, sagging north across the Hollow
    p.rect(X - 6, Y - 3, 12, 4, 'Q'); p.hline(X - 6, X + 5, Y - 3, 'q'); // the flat-boat, drawn up
    p.vline(X + 6, Y - 2, Y + 8, 'k'); K.lantern(p, X + 5, Y - 6); K.warmPool(p, X + 6, Y + 2, 12, 0.8);
  }
  // ---------------------------------------------------------------- the beacon on the hill: a cairn with a cold fire-basket
  {
    const [bx, by] = BEACON, X = px(bx) + 8, Y = py(by) + 12;
    for (let j = 0; j < 4; j++) p.hline(X - 5 + j, X + 5 - j, Y - j, j % 2 ? 'i' : 'l');
    p.vline(X, Y - 10, Y - 4, 'K'); p.rect(X - 3, Y - 13, 7, 3, 'k'); p.hline(X - 3, X + 3, Y - 14, 'I'); // the basket, unlit
  }
  // ---------------------------------------------------------------- the byre: a hurdle pen where the mule is kept
  {
    const [mx, my] = BYRE, X = px(mx), Y = py(my);
    for (let k = 0; k < 16; k += 5) p.vline(X + k, Y + 6, Y + 14, 'Q');
    p.hline(X, X + 15, Y + 8, 'q'); p.hline(X, X + 15, Y + 12, 'q');
  }
  K.vignette(p, 22);
  return p;
}

const PICS = new Map();
const canvasOf = (key, rows) => {
  if (!PICS.has(key)) { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; paint(rows).draw(cv.getContext('2d')); PICS.set(key, cv); }
  return PICS.get(key);
};
let QPIC = null;
/** the upper ferry as painted (the hub walks it: exile.js) */
export const picture = () => (QPIC = QPIC || paint(ROWS));
export function drawFerry(c) { c.drawImage(canvasOf('exile', ROWS), 0, 0); }
export { ROWS };
