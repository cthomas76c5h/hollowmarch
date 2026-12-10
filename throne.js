// The capital, painted (Act II's last chapter: capital.js; art direction: docs/DIRECTION.md, "Archaeological Romanticism").
// The capital's language is *a city built on top of an older one, on purpose*. Above (the hub): a square at night under
// the King's Star, the Regent's palace empty for twelve years with its lamps still lit by somebody, the Rolls-house and
// the Starward chapel facing each other across the cobbles, and in the middle the one thing the city could not build
// over: a well-head of gold-jointed stone with a blue ring round it, and an iron grille on top. Below (the battle): the
// Empire's squared stone, and under that the Well-City's, its joints run with gold; the old well in the great hall with
// the Star's light coming straight down it; the Throne at the east end, a plain stone seat.
import { ROWS } from './rules/tbmap.js';
import { ROWS as SQ_ROWS } from './rules/sqmap.js';
import { ROWS as CE_ROWS, DESK as CE_DESK } from './rules/cemap.js';
import { ROWS as KG_ROWS, KINGS as KG_KINGS, VARO as KG_VARO, STAIR as KG_STAIR } from './rules/kgmap.js';
import { ROWS as SH_ROWS, SEAT as SH_SEAT, BENCHES as SH_BENCHES, GAPS as SH_GAPS } from './rules/shmap.js';
import * as K from './paintkit.js';
const HM = window.HM;
const { Pix } = HM;

export const OX = 0, OY = 2;
const T = 16, W = 20, H = 11;
const h2 = K.h2;

// ---------------------------------------------------------------- the hub: the square above, the night before
export const HUB_ROWS = [
  '####################',
  '####################',
  '####################',
  '####............####',
  '####............####',
  '####............####',
  '####.....CC.....####',
  '....................',
  '....................',
  '....................',
  '##########.#########',
];
export const HUB = { rolls: [4, 5], chapel: [15, 5], well: [9, 6], gate: [9, 2], exit: [10, 10] };

function paintHub() {
  const p = new Pix(320, 180);
  const at = (x, y) => HUB_ROWS[Math.max(0, Math.min(H - 1, y))][Math.max(0, Math.min(W - 1, x))];
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) { // cobbles, blue-grey under the Star; worn paler down the middle
    const n = K.vnoise(X, Y, 10) * 0.6 + K.vnoise(X, Y, 3, 7) * 0.4, mid = 1 - Math.min(1, Math.abs(X - 168) / 120);
    const joint = (Y % 6 === 0) || ((X + ((Y / 6) | 0) * 4) % 9 === 0);
    p.set(X, Y, joint ? 'k' : K.ramp(X, Y, 0.35 + (n - 0.5) * 0.4 + mid * 0.15, ['k', 'I', 'i', 'l']));
  }
  // the sky: a strip of night over the palace roofs, and the King's Star in it, brighter than anything else
  for (let Y = 0; Y < 20; Y++) for (let X = 0; X < 320; X++) p.set(X, Y, K.ramp(X, Y, 0.15 + Y / 60, ['K', 'Z', 'k']));
  for (let k = 0; k < 30; k++) p.set(h2(k, 1) % 320, h2(1, k) % 16, k % 3 ? 'l' : 'm');
  { const sx = 236, sy = 8; for (let r = 1; r < 9; r++) for (let a = 0; a < 4; a++) { const d = [[1, 0], [-1, 0], [0, 1], [0, -1]][a]; p.set(sx + d[0] * r, sy + d[1] * r, r < 3 ? 'w' : r < 6 ? 'U' : 'T'); } p.set(sx, sy, 'W'); p.set(sx + 1, sy + 1, 'U'); p.set(sx - 1, sy - 1, 'U'); }
  // the Regent's palace: a long dark front, every window black, and its lamps lit anyway
  p.rect(0, 20, 320, 30, 'I'); p.hline(0, 319, 20, 'l');
  for (let X = 0; X < 320; X += 4) p.vline(X, 21, 49, 'k');
  for (let X = 12; X < 310; X += 26) { p.rect(X, 26, 8, 12, 'K'); p.hline(X, X + 7, 25, 'l'); }
  p.rect(140, 30, 40, 18, 'K'); p.rect(142, 32, 36, 16, 'k'); for (let X = 144; X < 178; X += 4) p.vline(X, 32, 47, 'I'); // the gate, barred
  for (const X of [128, 190]) K.lantern(p, X, 38);
  p.rect(100, 38, 6, 8, 'v'); p.rect(101, 39, 4, 1, 'x'); p.rect(101, 41, 3, 1, 'x'); // a proclamation, pasted over an older one
  // the Rebellion of the East, in relief: two figures at a table, hands clasped (capital.js 'relief'; docs/HISTORY.md)
  p.rect(66, 30, 28, 15, 'i'); p.rect(67, 31, 26, 13, 'l'); p.hline(70, 89, 40, 'I'); p.vline(72, 41, 43, 'I'); p.vline(87, 41, 43, 'I'); // the table
  for (const [X, f] of [[73, 1], [85, -1]]) { p.rect(X - 1, 33, 3, 3, 'I'); p.rect(X - 1, 36, 3, 4, 'I'); p.hline(X + f, X + f * 3, 37, 'I'); } // two men, reaching
  // the Guard's memorial: a column of names, and under the oldest, an older line (capital.js 'memorial')
  p.rect(212, 26, 10, 22, 'l'); p.rect(211, 46, 12, 2, 'i'); for (let Y = 28; Y < 42; Y += 2) p.hline(214, 219, Y, 'I'); p.hline(213, 220, 44, 'k');
  // the Rolls-house (west) and the Starward chapel (east), facing each other across the square
  p.rect(0, 50, 64, 58, 'i'); for (let Y = 54; Y < 108; Y += 5) for (let X = ((Y / 5) | 0) % 2 * 4; X < 64; X += 9) p.hline(X, X + 7, Y, 'I');
  p.rect(44, 78, 12, 14, 'k'); p.rect(46, 80, 8, 10, 'y'); for (let X = 47; X < 54; X += 2) p.vline(X, 80, 89, 'q'); // a lit window, and shelves in it
  K.warmPool(p, 66, 96, 14, 0.7);
  p.rect(256, 50, 64, 58, 'l'); p.rect(272, 86, 12, 22, 'k'); // the chapel, paler stone
  for (let r = 0; r < 5; r++) { p.set(278 + r, 72, 'Y'); p.set(278 - r, 72, 'Y'); p.set(278, 72 + r, 'Y'); p.set(278, 72 - r, 'Y'); } // the star over its door
  K.warmPool(p, 252, 100, 12, 0.5);
  // the well-head: the only stone in the square older than the city. Gold joints, a blue ring, an iron grille
  { const X0 = 144, Y0 = 96, X1 = 175, Y1 = 111;
    for (let Y = Y0 - 3; Y <= Y1 + 3; Y++) for (let X = X0 - 3; X <= X1 + 3; X++) { const d = Math.hypot((X - 160) / 19, (Y - 104) / 11); if (d < 1 && d > 0.84) p.set(X, Y, d > 0.92 ? 'B' : 'b'); }
    p.rect(X0 + 2, Y0 + 1, 28, 14, 'L'); for (let X = X0 + 2; X < X1 - 1; X += 7) p.vline(X, Y0 + 1, Y0 + 14, 'Y'); p.hline(X0 + 2, X1 - 2, Y0 + 7, 'y');
    p.rect(X0 + 5, Y0 + 3, 22, 9, 'K'); for (let X = X0 + 6; X < X1 - 4; X += 3) p.vline(X, Y0 + 3, Y0 + 11, 'I'); p.hline(X0 + 5, X1 - 5, Y0 + 7, 'I');
    for (let k = 0; k < 6; k++) p.set(X0 + 8 + k * 3, Y0 + 5 + (k % 2), 'U'); } // the Star's light, down in the dark under the grille
  // the south edge: the street the company came in by
  p.rect(0, 160, 160, 20, 'K'); p.rect(176, 160, 144, 20, 'K');
  K.vignette(p, 20);
  return p;
}

// ---------------------------------------------------------------- the battle: the halls under the capital
function paint(rows) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? '#' : rows[y][x]);
  const p = new Pix(320, 180);
  const tile = (X, Y) => [Math.floor((X - OX) / T), Math.floor((Y - OY) / T)];
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const [x, y] = tile(X, Math.max(OY, Y)), c = at(x, Math.min(H - 1, y));
    const n = K.vnoise(X, Y, 9) * 0.6 + K.vnoise(X, Y, 3, 4) * 0.4, east = X / 320;
    if (c === '#') { // rock: the Empire's squared blocks near the floor, raw dark behind
      const face = at(x, y + 1) !== '#';
      const joint = (Y % 8 === 0) || ((X + ((Y >> 3) % 2) * 6) % 12 === 0);
      p.set(X, Y, face ? (joint ? 'K' : K.ramp(X, Y, 0.35 + (n - 0.5) * 0.4, ['k', 'I', 'i'])) : K.ramp(X, Y, 0.15 + (n - 0.5) * 0.3, ['K', 'K', 'k']));
      continue;
    }
    if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.1 + n * 0.2, ['K', 'k'])); continue; } // the well: black water a long way down
    // the floor: squared flags near the door, the older gold-jointed stone further in
    const old = x >= 7, edge = X % 16 === 0 || Y % 16 === OY;
    if (edge) { p.set(X, Y, old && h2((X / 5) | 0, (Y / 5) | 0) % 4 === 0 ? (h2(X, Y) % 3 ? 'y' : 'Y') : 'k'); continue; } // the old joints: gold where the light catches them
    p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.35 + east * 0.08, old ? ['I', 'l', 'l', 'L'] : ['k', 'I', 'i', 'l']));
  }
  // the blue ring round the old well, and the Star's light coming straight down it
  { let x0 = W, y0 = H, x1 = 0, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === '~') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const cx = (x0 + x1 + 1) * T / 2, cy = OY + (y0 + y1 + 1) * T / 2, rx = (x1 - x0 + 1) * T / 2 + 4, ry = (y1 - y0 + 1) * T / 2 + 4;
    for (let Y = cy - ry - 2; Y <= cy + ry + 2; Y++) for (let X = cx - rx - 2; X <= cx + rx + 2; X++) { const d = Math.hypot((X - cx) / rx, (Y - cy) / ry); if (d < 1.06 && d > 0.9) p.set(X, Y, d > 0.98 ? 'B' : 'b'); }
    for (let Y = cy - ry + 6; Y < cy + ry - 6; Y++) for (let X = cx - 6; X <= cx + 6; X++) if (K.dither(X, Y, 0.45 - Math.abs(X - cx) / 16)) p.set(X, Y, Math.abs(X - cx) < 2 ? 'U' : 'T'); }
  // rubble: fallen blocks, squared
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'r') { const X = OX + x * T, Y = OY + y * T; K.shadowBlob(p, X + 8, Y + 12, 6, 2); p.rect(X + 3, Y + 6, 7, 6, 'i'); p.hline(X + 3, X + 9, Y + 6, 'L'); p.rect(X + 9, Y + 9, 4, 4, 'I'); }
  // the vaults: alcoves with a reading-ledge
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'T') { const X = OX + x * T, Y = OY + y * T; p.rect(X + 2, Y + 2, 12, 12, 'k'); p.rect(X + 4, Y + 8, 8, 3, 'y'); p.hline(X + 4, X + 11, Y + 8, 'Y'); p.rect(X + 6, Y + 5, 4, 3, 'v'); }
  // the west door: the capital's stair coming down, a little warmer
  for (let y = 0; y < H; y++) if (at(0, y) === '-') { const Y = OY + y * T; for (let k = 0; k < 4; k++) p.hline(0, 12 - k * 3, Y + k * 4, 'i'); }
  K.warmPool(p, 10, OY + 5 * T + 8, 18, 0.6);
  // the Throne: a plain stone seat on its dais, gold in its joints, hammered at
  { const [tx, ty] = [19, 5], X = OX + tx * T, Y = OY + ty * T;
    p.rect(X - 2, Y - 6, 16, 24, 'l'); p.rect(X, Y - 14, 12, 10, 'L'); p.vline(X + 6, Y - 14, Y + 17, 'Y'); p.hline(X - 2, X + 13, Y + 2, 'Y');
    p.rect(X + 2, Y - 4, 8, 6, 'K'); p.set(X + 3, Y - 3, 'k'); } // the broken seat
  for (const [x, y] of [[17, 3], [17, 7]]) { const X = OX + x * T + 8, Y = OY + y * T + 8; K.lantern(p, X, Y - 6); } // the Hand's torches on the dais
  K.vignette(p, 24);
  return p;
}

const PICS = new Map();
const canvasOf = (key, make) => {
  if (!PICS.has(key)) { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; make().draw(cv.getContext('2d')); PICS.set(key, cv); }
  return PICS.get(key);
};
let HPIC = null;
/** the square above, as painted (the hub walks it: capital.js) */
export const hubPicture = () => (HPIC = HPIC || paintHub());
/** the square the next night, for the battle in it (square.js): the hub's picture, the palace gate open, the market's carts out */
function paintSquare() {
  const src = hubPicture(), p = new Pix(320, 180);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) p.set(x, y, src.get(x, y));
  p.rect(142, 32, 36, 16, 'K'); // the gate, standing open: dark inside
  SQ_ROWS.forEach((r, ty) => [...r].forEach((ch, tx) => {
    if (ch !== 'r' || (ty === 6 && (tx === 9 || tx === 10))) return; // the well-head's rim is already painted
    const X = tx * T + 2, Y = ty * T + 4;
    p.rect(X, Y, 12, 7, 'q'); p.hline(X, X + 11, Y, 'y'); p.rect(X + 1, Y + 2, 10, 1, 'k'); // a market cart, its cloth thrown back
    for (const wx of [X + 2, X + 9]) { p.rect(wx - 1, Y + 7, 3, 3, 'K'); p.set(wx, Y + 8, 'I'); }
  }));
  return p;
}
export function drawSquare(c) { c.drawImage(canvasOf('square', paintSquare), 0, 0); }
export function drawThrone(c) { c.drawImage(canvasOf('throne', () => paint(ROWS)), 0, 0); }
export { ROWS };

// ---------------------------------------------------------------- the cellars under the palace (genealogist.js)
// Two ages, one wall between them. West of the old wall, Avarran brick in Clay, the wine racks and Crewe's archive:
// wooden stacks in brown, the rolls pale in them. East of it, the charter halls in Mist: big pale blocks, older than the
// kingdom, that the brick was built against. Crewe's desk at the far end under one lamp.
function paintCellars(rows) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? '#' : rows[y][x]);
  const p = new Pix(320, 180), OLD = 13; // the old wall's column: the charter halls east of it
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const x = Math.floor((X - OX) / T), y = Math.min(H - 1, Math.floor((Math.max(OY, Y) - OY) / T)), c = at(x, y);
    const n = K.vnoise(X, Y, 9) * 0.6 + K.vnoise(X, Y, 3, 4) * 0.4, old = x > OLD;
    if (c === '#') {
      const face = at(x, y + 1) !== '#';
      if (x >= OLD) { // the charter halls' stone: long pale blocks, fine joints
        const joint = (Y % 12 === 0) || ((X + ((Y / 12 | 0) % 2) * 12) % 24 === 0);
        p.set(X, Y, face ? (joint ? 'u' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.3, ['t', 'T', 'T'])) : K.ramp(X, Y, 0.2 + (n - 0.5) * 0.3, ['K', 'k', 'u']));
      } else { // Avarran brick: small, warm, mortared
        const joint = (Y % 4 === 0) || ((X + ((Y >> 2) % 2) * 4) % 8 === 0);
        p.set(X, Y, face ? (joint ? 's' : K.ramp(X, Y, 0.4 + (n - 0.5) * 0.4, ['s', 'r', 'R'])) : K.ramp(X, Y, 0.15 + (n - 0.5) * 0.3, ['K', 'k', 's']));
      }
      continue;
    }
    if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.15 + n * 0.25, ['K', 'u', 't'])); continue; } // the cistern
    const edge = X % 16 === 0 || Y % 16 === OY;
    if (old) { p.set(X, Y, edge ? 'u' : K.ramp(X, Y, 0.35 + (n - 0.5) * 0.3, ['k', 'u', 't', 'T'])); continue; } // big old flags
    const brickFloor = (Y % 6 === OY % 6) || ((X + ((Y / 6 | 0) % 2) * 6) % 12 === 0);
    p.set(X, Y, brickFloor ? 'K' : K.ramp(X, Y, 0.3 + (n - 0.5) * 0.35, ['K', 'k', 's', 'k']));
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y), X = OX + x * T, Y = OY + y * T;
    if (c === 'f' || c === 'v') { // the stacks: wooden shelving, end-on, rolls in the pigeonholes
      p.rect(X + 1, Y + 1, 14, 14, 'Q'); p.rect(X + 2, Y + 2, 12, 12, 'q');
      for (const sy of [Y + 5, Y + 10]) p.hline(X + 1, X + 14, sy, 'Q');
      for (let k = 0; k < 4; k++) { p.rect(X + 3 + k * 3, Y + 3, 2, 2, h2(x * 7 + k, y) % 3 ? 'v' : 'x'); p.rect(X + 3 + k * 3, Y + 7, 2, 2, h2(x, y * 5 + k) % 3 ? 'V' : 'x'); p.rect(X + 3 + k * 3, Y + 12, 2, 2, 'v'); }
      if (c === 'v') { p.rect(X + 4, Y + 6, 8, 4, 'w'); p.hline(X + 4, X + 11, Y + 6, 'V'); p.set(X + 7, Y + 8, 'D'); p.set(X + 8, Y + 8, 'D'); } // a roll laid out, a red mark on it
    }
    if (c === 'r') { // wine racks and tuns in the brick, reading-tables in the halls
      K.shadowBlob(p, X + 8, Y + 13, 6, 2);
      if (x < OLD) { p.rect(X + 2, Y + 4, 12, 9, 'Q'); for (const cx of [X + 5, X + 11]) { p.rect(cx - 2, Y + 6, 4, 4, 'r'); p.set(cx - 1, Y + 7, 'R'); } }
      else { p.rect(X + 2, Y + 6, 12, 5, 't'); p.hline(X + 2, X + 13, Y + 6, 'U'); p.rect(X + 3, Y + 11, 2, 3, 'u'); p.rect(X + 11, Y + 11, 2, 3, 'u'); }
    }
    if (c === 'T') { p.rect(X + 2, Y + 2, 12, 12, 'k'); p.rect(X + 4, Y + 8, 8, 3, 't'); p.hline(X + 4, X + 11, Y + 8, 'U'); } // a vault in the old stone
    if (c === '-' && x === 0) for (let k = 0; k < 4; k++) p.hline(0, 12 - k * 3, Y + k * 4, 'r'); // the stair down from the palace
    if (c === '-' && x > 0) for (let k = 0; k < 4; k++) p.hline(X + k * 3, X + 15, Y + 2 + k * 4, 'k'); // the old stair, going on down
  }
  // the old wall: where the brick stops. A pale seam down its west face
  for (let y = 0; y < H; y++) if (at(13, y) === '#') p.vline(OX + 13 * T, OY + y * T, OY + y * T + 15, 'T');
  // Crewe's desk, a lamp on it
  { const [dx, dy] = CE_DESK, X = OX + dx * T, Y = OY + dy * T; p.rect(X - 6, Y + 3, 18, 9, 'q'); p.hline(X - 6, X + 11, Y + 3, 'S'); p.rect(X - 3, Y + 4, 6, 3, 'w'); K.lantern(p, X + 6, Y - 2); K.warmPool(p, X + 2, Y + 6, 16, 0.5); }
  K.warmPool(p, 8, OY + 5 * T + 8, 14, 0.4); // the stair-light from the palace
  K.vignette(p, 24);
  return p;
}
export function drawCellars(c) { c.drawImage(canvasOf('cellars', () => paintCellars(CE_ROWS)), 0, 0); }

// ---------------------------------------------------------------- the processional way (processional.js)
// The Empire's own stone: big squared blocks, cut true, gone the colour of old bone in the dark. Imperial gold only in
// the line inlaid down the middle of the road and on the plinths. Colonnades either side; the kings and queens are
// units (art/kings.js), standing on plinths painted here. Varo's plinth, the last on the south file, is bare.
function paintWay(rows) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? '#' : rows[y][x]);
  const p = new Pix(320, 180);
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const x = Math.floor((X - OX) / T), y = Math.min(H - 1, Math.floor((Math.max(OY, Y) - OY) / T)), c = at(x, y);
    const n = K.vnoise(X, Y, 9) * 0.6 + K.vnoise(X, Y, 3, 6) * 0.4;
    if (c === '#') { const face = at(x, y + 1) !== '#';
      const joint = (Y % 10 === 0) || ((X + ((Y / 10 | 0) % 2) * 10) % 20 === 0);
      p.set(X, Y, face ? (joint ? 'k' : K.ramp(X, Y, 0.4 + (n - 0.5) * 0.3, ['I', 'i', 'x'])) : K.ramp(X, Y, 0.12 + (n - 0.5) * 0.3, ['K', 'K', 'k']));
      continue; }
    const road = y >= 4 && y <= 6, edge = (X - OX) % 32 === 0 || (Y - OY) % 16 === 0;
    p.set(X, Y, edge ? 'k' : K.ramp(X, Y, (road ? 0.42 : 0.3) + (n - 0.5) * 0.3, road ? ['I', 'i', 'x', 'x'] : ['k', 'I', 'i', 'i']));
  }
  // the gold line inlaid down the middle of the road, worn where it was walked
  for (let X = 0; X < 19 * T; X++) { const Y = OY + 5 * T + 8; if (h2(X, 3) % 9) p.set(X, Y, (X >> 2) % 3 ? 'y' : 'Y'); }
  // the colonnades: a column in every wall tile of rows 2 and 8, capitals catching the light
  for (const y of [2, 8]) for (let x = 0; x < W; x++) if (at(x, y) === '#') { const X = OX + x * T, Y = OY + y * T;
    p.rect(X + 4, Y - 4, 8, 20, 'i'); p.vline(X + 4, Y - 4, Y + 15, 'I'); p.vline(X + 11, Y - 4, Y + 15, 'x'); p.rect(X + 2, Y - 6, 12, 3, 'x'); p.hline(X + 2, X + 13, Y - 6, 'v'); p.rect(X + 2, Y + 14, 12, 2, 'k'); }
  // the plinths: one under every figure, gold-edged; Varo's bare
  for (const [x, y] of [...KG_KINGS, KG_VARO]) { const X = OX + x * T, Y = OY + y * T; p.rect(X + 1, Y + 9, 14, 7, 'x'); p.hline(X + 1, X + 14, Y + 9, 'v'); p.hline(X + 1, X + 14, Y + 15, 'y'); }
  { const [x, y] = KG_VARO, X = OX + x * T, Y = OY + y * T; p.rect(X + 2, Y + 3, 12, 7, 'x'); p.hline(X + 2, X + 13, Y + 3, 'v'); for (let k = 0; k < 6; k++) p.set(X + 4 + k * 2, Y + 6, 'k'); } // the bare block, a line of letters
  // the stair down at the east end, into the dark
  { const [x, y] = KG_STAIR, X = OX + x * T, Y = OY + y * T; for (let k = 0; k < 5; k++) p.rect(X + k * 3, Y - 8 + k, 16 - k * 3, 32 - k * 2, k % 2 ? 'k' : 'K'); }
  // the west gate from the city, a little paler
  for (let y = 4; y <= 6; y++) { const Y = OY + y * T; for (let k = 0; k < 4; k++) p.hline(0, 10 - k * 3, Y + k * 4, 'i'); }
  K.vignette(p, 24);
  return p;
}
export function drawWay(c) { c.drawImage(canvasOf('way', () => paintWay(KG_ROWS)), 0, 0); }

// ---------------------------------------------------------------- the floor of the shaft (shaft.js)
// The Well-City's own square, the oldest stone in the game: pale flagstones worn hollow, every joint run with gold. The
// shaft's rock rises round it into the dark. Lapis only in the benches; the one thing here that is not the city's is
// Morvane's seat on the well-head, dark wood and Veyr's violet cloth, facing out. The light from far above falls on
// the middle of the floor and leaves the edges in the dark. The Star's moving band is drawn over this by the battle.
function paintShaft(rows) {
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? '#' : rows[y][x]);
  const bench = new Set(SH_BENCHES.map(([x, y]) => `${x},${y}`));
  const p = new Pix(320, 180), cx = OX + SH_SEAT[0] * T + 8, cy = OY + SH_SEAT[1] * T + 8;
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const x = Math.floor((X - OX) / T), y = Math.min(H - 1, Math.floor((Math.max(OY, Y) - OY) / T)), c = at(x, y);
    const n = K.vnoise(X, Y, 9) * 0.6 + K.vnoise(X, Y, 3, 4) * 0.4;
    if (c === '#' && !bench.has(`${x},${y}`)) { const face = at(x, y + 1) !== '#' || bench.has(`${x},${y + 1}`);
      p.set(X, Y, face ? K.ramp(X, Y, 0.35 - ((Y - OY) % T) / T * 0.2 + (n - 0.5) * 0.35, ['K', 'k', 'u', 't']) : K.ramp(X, Y, 0.15 + (n - 0.5) * 0.3, ['K', 'K', 'k', 'u'])); // the shaft's rock
      continue; }
    // flagstones, irregular, each joint gold; lighter toward the middle where the light from above falls
    const lx = X - OX, ly = Y - OY, cell = ((lx / 12) | 0) + ((ly / 9) | 0) * 31, off = h2(cell, 5) % 4;
    const joint = (lx + off) % 12 === 0 || (ly + ((lx / 12) | 0) % 3) % 9 === 0;
    const lit = 1 - Math.min(1, Math.hypot(X - 160, Y - 92) / 190);
    p.set(X, Y, joint ? (h2(X, Y) % 5 ? 'y' : 'Y') : K.ramp(X, Y, 0.25 + lit * 0.45 + (n - 0.5) * 0.25, ['k', 'x', 'v', 'V']));
  }
  // the benches: blue stone, ring round the well-head, worn on the inside where people sat
  for (const [x, y] of SH_BENCHES) { const X = OX + x * T, Y = OY + y * T;
    p.rect(X + 1, Y + 3, 14, 11, 'B'); p.hline(X + 1, X + 14, Y + 3, 'b'); p.hline(X + 1, X + 14, Y + 13, 'k'); for (let k = 0; k < 3; k++) p.set(X + 3 + k * 4, Y + 8, 'b'); }
  // the well-head: a gold-jointed lip, and the dark going down
  for (let yy = -12; yy <= 12; yy++) for (let xx = -12; xx <= 12; xx++) { const d = Math.hypot(xx, yy);
    if (d < 12.5) p.set(cx + xx, cy + yy, d > 9.5 ? ((Math.atan2(yy, xx) * 7 | 0) % 2 ? 'Y' : 'v') : d > 8.5 ? 'k' : 'K'); }
  // Morvane's seat on the well-head, facing out (east, away from the ring): dark wood, violet cloth, too high
  { const X = cx - 6, Y = cy - 18; K.shadowBlob(p, cx, cy + 8, 7, 2);
    p.rect(X + 6, Y, 4, 22, 'Q'); p.vline(X + 9, Y, Y + 21, 's'); p.rect(X + 6, Y, 4, 2, 'q'); // the tall back, on the west side
    p.rect(X + 2, Y + 13, 12, 4, 'Q'); p.hline(X + 2, X + 13, Y + 13, 'q'); p.rect(X + 3, Y + 14, 9, 2, 'A'); p.hline(X + 3, X + 11, Y + 14, 'a'); // the seat, violet-covered
    p.vline(X + 3, Y + 17, Y + 24, 'Q'); p.vline(X + 12, Y + 17, Y + 24, 'Q'); }
  // the stair at the west, coming down from the dark
  for (let y = 4; y <= 6; y++) { const Y = OY + y * T; for (let k = 0; k < 4; k++) p.rect(0, Y + k * 4, 12 - k * 3, 3, k % 2 ? 'x' : 'v'); }
  // the rim of the old square: a line of small letters south of the ring
  { const X = OX + SH_GAPS.s[0] * T - 12, Y = OY + 9 * T + 12; for (let k = 0; k < 20; k++) if (h2(k, 7) % 4) p.set(X + k * 2, Y, 'y'); }
  K.vignette(p, 22);
  return p;
}
export function drawShaft(c) { c.drawImage(canvasOf('shaft', () => paintShaft(SH_ROWS)), 0, 0); }
