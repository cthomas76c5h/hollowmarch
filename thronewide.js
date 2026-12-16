// The halls under the capital, expanded (rules/wide-throne.js; docs/EXPANSION.md), painted natively at a tile pitch of
// T (20). The eighth review (Dec 15): quiet floors in flat stones, light from what is drawn (deeplight.js), each place
// showing what it was for, who built it, and what happened to it:
//   the Throne Below: built by the Well-City (the gold-jointed hall round the old well, the blue ring), built over by the
//     Empire (the squared anteroom at the stair's foot); what happened: the Hand came down with picks and torches, the
//     vaults are torn open, blocks have fallen, the Throne is hammered at. Light: the Star's, straight down the well; the
//     Hand's torches on the dais; the palace's, a little, down the well-stair.
//   the cellars: built by Avarran clerks (brick, racks, Crewe's stacks) against a far older wall; past it, the charter
//     halls of Mist stone. What happened: Crewe's clerks at the rolls with their knives, the expedition's leaves dropped in
//     the halls. Light: the sconces of the book-bays and Crewe's lamp (the approved Act III study, Dec 16). The originals' hand (throne.js paint, paintCellars), recomposed on the bigger ground, not scaled up:
//   the Throne Below: the Empire's squared stone over the Well-City's gold-jointed work; the old well in its blue ring
//     with the Star's light coming straight down it; the Throne on its dais at the east end, hammered at; the vaults.
//   the royal cellars: Avarran brick in Clay west of the old wall, the wine racks and Crewe's wooden stacks; past the wall
//     the charter halls in Mist, long pale blocks older than the kingdom; Crewe's desk under one lamp at the far end.
import * as K from './paintkit.js';
import { ROWS, TW, TH, LAMPS, CE_ROWS, CE_TW, CE_TH, CE_DESK, CE_OLD, CE_WATER } from './rules/wide-throne.js';
import { pool, shaft, glow, lightOf, band, flags, grid } from './deeplight.js';
const HM = window.HM;
const { Pix } = HM;
const h2 = K.h2;

const canvasOf = (W, H, paint) => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); return cv; };

// ---------------------------------------------------------------- the Throne Below
export function makeThroneWide(T = 20) {
  const W = TW * T, H = TH * T, Q = (n) => Math.round(n * T / 16);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : ROWS[y][x]);
  const THRONE = [27, 8], OLD = 10; // the older stone begins where the anteroom ends (old column 7)
  // a wall that stands in the halls (a pier, a column, a vault's wall) is dressed stone all over; only the rock the halls
  // were cut from is raw and dark
  const open = (x, y) => at(x, y) !== '#';
  const built = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([dx, dy]) => open(x + dx, y + dy)) && x > 0 && x < TW - 1 && y > 0 && y < TH - 1;
  function paint() {
    const p = new Pix(W, H), half = Q(8), blk = Q(12);
    // the light: the Star's straight down the well, the Hand's torches on the dais, the palace's down the well-stair
    const WELL = [14 * T, 8 * T + T / 2];
    const L = lightOf(W, H, (X) => 0.34 + (X / W) * 0.06, [shaft(WELL[0], WELL[1], Q(70), Q(52), 0.3), ...LAMPS.map(([x, y]) => pool(x * T + T / 2, y * T + T / 2, Q(64), 0.3)), glow(0, 7 * T, 0, 10 * T, Q(70), 0.22)]);
    const heat = (X, Y) => LAMPS.reduce((s, [x, y]) => s + Math.max(0, 1 - Math.hypot(X - x * T - T / 2, Y - y * T - T / 2) / Q(52)), 0) + Math.max(0, 1 - Math.hypot(X, (Y - 8.5 * T) * 0.8) / Q(52)) * 0.8;
    const fire = (cx, cy, cool) => { const h = heat(cx, cy); return h > 0.7 ? ['K', 'k', 'I', 'i', 'x', 'v'] : cool; }; // torchlight on stone: a warm brown, not a coloured disc
    const EMPIRE = ['K', 'k', 'I', 'i', 'l', 'L'], WELLCITY = ['K', 'k', 'I', 'l', 'L', 'm'];
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y);
      const n = K.vnoise(X, Y, 11) * 0.6 + K.vnoise(X, Y, 4, 4) * 0.4;
      if (c === '#') { // rock: the Empire's squared blocks where they face the floor, raw dark behind
        const face = at(x, y + 1) !== '#' || built(x, y);
        const joint = (Y % half === 0) || ((X + ((Y / half | 0) % 2) * Q(6)) % blk === 0);
        p.set(X, Y, face ? (joint ? 'K' : band(X, Y, 0.3 + L[Y * W + X] * 0.5 + (n - 0.5) * 0.1, ['k', 'I', 'i', 'l'], 0)) : 'K');
        continue;
      }
      if (c === '~') { p.set(X, Y, n > 0.62 ? 'k' : 'K'); continue; } // the well: black water a long way down
    }
    // the floor: the Empire's squared flags in the anteroom, the Well-City's great gold-jointed slabs in the hall
    flags(p, L, W, 0, 0, OLD * T, H, grid(T, T, T >> 1), (cx, cy) => fire(cx, cy, EMPIRE), (X, Y) => { const c = at(Math.floor(X / T), Math.floor(Y / T)); return c !== '#' && c !== '~'; }, { joint: 'shade', bias: 0.015 });
    flags(p, L, W, OLD * T, 0, W, H, grid(2 * T, 2 * T, T, 0, T / 2), (cx, cy) => fire(cx, cy, WELLCITY), (X, Y) => { const c = at(Math.floor(X / T), Math.floor(Y / T)); return c !== '#' && c !== '~'; }, { joint: 'shade', bias: 0.015 });
    // the old joints were laid in gold: it shows where the light reaches them
    for (let Y = T / 2; Y < H; Y += 2 * T) for (let X = OLD * T; X < W; X++) if (at(Math.floor(X / T), Math.floor(Y / T)) === 'o' && L[Y * W + X] > 0.28 && h2(X >> 2, Y) % 3) p.set(X, Y, 'y');
    for (let X = OLD * T; X < W; X += 2 * T) for (let Y = 0; Y < H; Y++) { const XX = X + (Math.floor((Y - T / 2) / (2 * T)) % 2 ? T : 0); if (at(Math.floor(XX / T), Math.floor(Y / T)) === 'o' && L[Y * W + XX] > 0.28 && h2(Y >> 2, XX) % 3) p.set(XX, Y, 'y'); }
    // where a wall's face meets the floor: a dark line, and the blocks' shadow on the flags
    for (let y = 1; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) !== '#' && at(x, y - 1) === '#') for (let X = x * T; X < x * T + T; X++) { p.set(X, y * T, 'K'); for (let k = 1; k < Q(4); k++) { const c = p.get(X, y * T + k); if (c) p.set(X, y * T + k, HM.SHADE[c]); } }
    // the blue ring round the old well, and the Star's light coming straight down it
    { let x0 = TW, y0 = TH, x1 = 0, y1 = 0; for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '~') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      const cx = (x0 + x1 + 1) * T / 2, cy = (y0 + y1 + 1) * T / 2, rx = (x1 - x0 + 1) * T / 2 + Q(4), ry = (y1 - y0 + 1) * T / 2 + Q(4);
      for (let Y = cy - ry - 3; Y <= cy + ry + 3; Y++) for (let X = cx - rx - 3; X <= cx + rx + 3; X++) { const d = Math.hypot((X - cx) / rx, (Y - cy) / ry); if (d < 1.06 && d > 0.9) p.set(X, Y, d > 0.98 ? 'B' : 'b'); }
      for (let Y = cy - ry + Q(5); Y < cy + ry - Q(5); Y++) for (let X = cx - Q(5); X <= cx + Q(5); X++) { const d = Math.abs(X - cx); p.set(X, Y, d < 2 ? 'U' : d < Q(3) ? 'T' : 't'); } // the Star's light, straight down
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; p.set(Math.round(cx + Math.cos(a) * (rx + 1)), Math.round(cy + Math.sin(a) * (ry + 1)), 'Y'); } } // gold studs in the ring
    // rubble: fallen blocks, squared
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'r') { const X = x * T, Y = y * T, s = h2(x, y) % 2;
      K.shadowBlob(p, X + Q(8), Y + Q(13), Q(7), Q(2)); p.rect(X + Q(3), Y + Q(6), Q(8), Q(6), 'i'); p.hline(X + Q(3), X + Q(10), Y + Q(6), 'L'); p.rect(X + Q(10), Y + Q(9), Q(4), Q(4), 'I'); p.hline(X + Q(10), X + Q(13), Y + Q(9), 'l');
      if (s) { p.rect(X + Q(1), Y + Q(11), Q(3), Q(3), 'I'); p.set(X + Q(1), Y + Q(11), 'l'); } }
    // the vaults: alcoves with a reading-ledge and a torn page on it
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'T') { const X = x * T, Y = y * T;
      p.rect(X + Q(2), Y + Q(2), Q(12), Q(12), 'k'); p.rect(X + Q(3), Y + Q(1), Q(10), 1, 'I'); p.rect(X + Q(4), Y + Q(8), Q(8), Q(3), 'y'); p.hline(X + Q(4), X + Q(11), Y + Q(8), 'Y'); p.rect(X + Q(6), Y + Q(5), Q(4), Q(3), 'v'); p.set(X + Q(7), Y + Q(6), 'x'); }
    // the west door: the capital's stair coming down, a little warmer
    for (let y = 0; y < TH; y++) if (at(0, y) === '-') { const Y = y * T; for (let k = 0; k < 5; k++) p.hline(0, Q(13) - k * Q(3), Y + k * Q(4), 'i'); }
    // the colonnades' capitals: a pale band where each column meets the vault's shadow
    for (let y = 0; y < TH; y++) for (let x = 1; x < TW - 1; x++) if (at(x, y) === '#' && at(x, y - 1) !== '#' && at(x, y + 1) !== '#') { const X = x * T, Y = y * T;
      p.rect(X + Q(2), Y + Q(1), Q(12), Q(3), 'l'); p.hline(X + Q(2), X + Q(13), Y + Q(1), 'L'); p.hline(X + Q(3), X + Q(12), Y + Q(4), 'K'); K.shadowBlob(p, X + T / 2, Y + T + Q(2), Q(8), Q(2)); }
    // the dais: two low steps up to the Throne across the floor before it, each tread's nose gold-edged, its riser in shadow
    { const Y0 = 7 * T + Q(2), Y1 = 10 * T - Q(2);
      for (const [X, k] of [[25 * T + Q(4), 0], [26 * T + Q(4), 1]]) {
        for (let Y = Y0 + k * Q(3); Y < Y1 - k * Q(3); Y++) for (let x = X; x < W; x++) if (open(Math.floor(x / T), Math.floor(Y / T))) { const c = p.get(x, Y); p.set(x, Y, (x + Y * 3) % 47 === 0 ? 'y' : HM.LIGHT[c] || c); }
        p.vline(X, Y0 + k * Q(3), Y1 - k * Q(3), 'y'); p.vline(X - 1, Y0 + k * Q(3), Y1 - k * Q(3), 'k');
        p.hline(X, W - 1, Y0 + k * Q(3), 'Y'); p.hline(X, W - 1, Y1 - k * Q(3), 'k'); } }
    // the Throne: a plain stone seat, gold in its joints, hammered at
    { const [tx, ty] = THRONE, X = tx * T + Q(1), Y = ty * T;
      p.rect(X - Q(2), Y - Q(6), Q(15), Q(24), 'l'); p.rect(X, Y - Q(15), Q(11), Q(10), 'L'); p.vline(X + Q(6), Y - Q(15), Y + Q(17), 'Y'); p.hline(X - Q(2), X + Q(12), Y + Q(2), 'Y');
      p.rect(X + Q(2), Y - Q(4), Q(8), Q(6), 'K'); p.set(X + Q(3), Y - Q(3), 'k'); p.set(X + Q(8), Y - Q(2), 'I'); // the broken seat
      for (const [dx, dy] of [[-6, 10], [-8, 14], [-5, 15]]) p.set(X + Q(dx), Y + Q(dy), 'L'); } // chips of it on the steps
    for (const [x, y] of LAMPS) { const X = x * T + T / 2, Y = y * T + T / 2; K.lantern(p, X, Y - Q(6)); } // the Hand's torches on the dais
    // the Hand's sappers' gear by the dais: a pick and a coil of rope
    { const X = 23 * T, Y = 8 * T + Q(4); p.hline(X + Q(2), X + Q(12), Y + Q(8), 'Q'); p.rect(X + Q(10), Y + Q(5), Q(3), Q(5), 'I'); for (let a = 0; a < 6; a++) p.set(X + Q(4) + Math.round(Math.cos(a) * Q(3)), Y + Q(3) + Math.round(Math.sin(a) * Q(2)), 'q'); }
    K.vignette(p, Q(10));
    return p;
  }
  let cv = null;
  function draw(c) { if (!cv) cv = canvasOf(W, H, paint); c.drawImage(cv, 0, 0); }
  const lights = LAMPS.map(([x, y]) => ({ x: x * T + T / 2 + 2, y: y * T + T / 2 - Q(6), r: Q(13), c: 'E', flicker: 0.4 }));
  return { T, W, H, draw, ambience: { wind: 0, lights }, focus: [0, 8 * T - 112] };
}

// ---------------------------------------------------------------- the royal cellars and the charter halls
// Painted after the approved Act III study (director, Dec 16: experiments/art/tools/cellars_study.py; DIRECTION.md "Act III
// environments"). The floor is lit and read first: warm grey flags laid in courses on the archive side, the older floor
// beyond the old wall in big pale slabs, a tile each. The light is in what is drawn (a sconce on every other pier of the
// north wall's book-bays, Crewe's lamp), not pools in a dark. The old wall and the halls' stone are the older, stranger
// Mist stone, kept to the walls so the contrast reads without breaking the place in two. Drawn at T = 20.
export function makeCellarsWide(T = 20) {
  const W = CE_TW * T, H = CE_TH * T, OLD = CE_OLD;
  const at = (x, y) => (x < 0 || y < 0 || x >= CE_TW || y >= CE_TH ? '#' : CE_ROWS[y][x]);
  const hh = (a, b) => h2(a, b) % 100;
  const sconces = [];
  function paint() {
    const p = new Pix(W, H, 'K');
    const shadeRect = (x0, y0, x1, y1) => { for (let Y = y0; Y < y1; Y++) for (let X = x0; X < x1; X++) { const c = p.get(X, Y); if (c && HM.SHADE[c]) p.set(X, Y, HM.SHADE[c]); } };
    // ---- floors
    const warmFloor = (X0, Y0) => { for (let Y = Y0; Y < Y0 + T; Y++) for (let X = X0; X < X0 + T; X++) {
      const row = Math.floor(Y / 10), off = row % 2 ? 10 : 0, w = row % 3 === 1 ? 10 : 20, col = Math.floor((X + off) / w);
      const c = hh(col, row) < 22 ? 'v' : 'x', ly = Y % 10;
      p.set(X, Y, ly === 9 || (X + off) % w === 0 ? 'k' : ly === 0 && c === 'x' ? 'v' : c); } };
    const coldFloor = (X0, Y0) => { for (let Y = Y0; Y < Y0 + T; Y++) for (let X = X0; X < X0 + T; X++) {
      const c = hh(Math.floor(X / T) + 31, Math.floor(Y / T)) < 25 ? 'L' : 'l', lx = X % T, ly = Y % T;
      p.set(X, Y, lx === 0 || ly === 0 ? 'I' : ly === 1 ? (c === 'L' ? 'm' : 'L') : c); } };
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) {
      const c = at(x, y); if (c === '#' || c === '~') continue;
      (x >= OLD ? coldFloor : warmFloor)(x * T, y * T);
    }
    // ---- walls
    const dressed = (X, Y, a = 'l', b = 'i') => { p.rect(X, Y, T, T, a); for (let k = 0; k < T; k += 5) p.hline(X, X + T - 1, Y + k, b);
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) if ((X + i + (Math.floor(j / 5) % 2 ? 5 : 0)) % 10 === 0) p.set(X + i, Y + j, b); };
    const oldStone = (X, Y) => { for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const XX = X + i, YY = Y + j;
      const joint = YY % 13 === 12 || (XX + Math.floor(YY / 13) * 7) % 20 === 0, n = K.vnoise(XX, YY, 18, 3);
      p.set(XX, YY, joint ? 'u' : n > 0.62 ? 'T' : 't'); } };
    const bay = (X, Y, seed) => { // a book-bay in the north wall: a dressed-stone frame, an arch, three shelves of rolls
      dressed(X, Y); const cx = X + 10;
      for (let yy = Y + 3; yy < Y + T; yy++) {
        const hw = yy >= Y + 8 ? 7 : Math.floor(Math.sqrt(Math.max(0, 49 - (Y + 8 - yy) ** 2 * 1.6)));
        if (hw <= 0) continue;
        p.hline(cx - hw, cx + hw - 1, yy, 'Q'); p.set(cx - hw - 1, yy, 'L'); p.set(cx + hw, yy, 'I');
      }
      p.hline(cx - 7, cx + 6, Y + T - 1, 's');
      for (const sy of [Y + 7, Y + 12, Y + 17]) {
        p.hline(cx - 7, cx + 6, sy + 2, 'q');
        for (let xx = cx - 6, k = 0; xx < cx + 5; xx += 3, k++) { const r = hh(seed * 13 + k, sy); if (r < 15) continue;
          const c = r > 45 ? 'V' : 'v'; p.set(xx, sy, c); p.set(xx + 1, sy, c); p.set(xx, sy + 1, c); p.set(xx + 1, sy + 1, 'x'); if (r > 90) p.set(xx + 1, sy, 'D'); }
      } };
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) {
      if (at(x, y) !== '#') continue; const X = x * T, Y = y * T;
      if (y === 0 && x > 0 && x < OLD) bay(X, Y, x);
      else if (x >= OLD) oldStone(X, Y);
      else dressed(X, Y, y === CE_TH - 1 || x === 0 ? 'i' : 'l', y === CE_TH - 1 || x === 0 ? 'I' : 'i');
    }
    // the piers between the wine cellar and the stacks: lit on the west, shaded on the east
    for (let y = 0; y < CE_TH; y++) if (at(6, y) === '#' && y > 0 && y < CE_TH - 1) { p.vline(6 * T, y * T, y * T + T - 1, 'L'); p.vline(7 * T - 1, y * T, y * T + T - 1, 'I'); }
    // the north wall's foot, and the south wall's top edge
    p.hline(0, OLD * T - 1, T - 1, 'k'); p.hline(OLD * T, W - 1, T - 1, 'u');
    p.hline(T, W - T - 1, (CE_TH - 1) * T, 'L');
    // a sconce on every other pier of the book-bays
    for (let x = 2; x < OLD; x += 2) { const X = x * T; p.rect(X - 1, 9, 3, 3, 'y'); p.rect(X - 1, 6, 3, 3, 'F'); p.set(X, 5, 'E'); sconces.push([X, 8]); }
    // the old wall's west face: the brick's mortar squeezed against it, and the masons' line by the door
    for (let Y = 0; Y < (CE_TH - 1) * T; Y++) if (at(OLD, Math.floor(Y / T)) === '#') p.set(OLD * T - 1, Y, Y % 3 ? 'x' : 'v');
    for (let k = 0; k < 9; k++) p.set(OLD * T - 1, 5 * T + 6 + k, k % 2 ? 'v' : 'V');
    // ---- the halls' columns: round, on a plinth, rising into the tile above
    for (let y = 1; y < CE_TH - 1; y++) for (let x = OLD + 1; x < CE_TW - 1; x++) {
      if (at(x, y) !== '#' || at(x, y - 1) === '#' || at(x, y + 1) === '#') continue;
      const X = x * T, Y = y * T; coldFloor(X, Y);
      p.rect(X + 1, Y + 12, 18, 8, 'i'); p.hline(X + 1, X + 18, Y + 12, 'L'); p.hline(X + 1, X + 18, Y + 19, 'I');
      for (let xx = X + 4; xx < X + 16; xx++) p.vline(xx, Y - 8, Y + 11, xx < X + 7 ? 'm' : xx < X + 11 ? 'L' : xx < X + 14 ? 'l' : 'i');
      p.rect(X + 2, Y - 11, 16, 4, 'L'); p.hline(X + 2, X + 17, Y - 11, 'm'); p.hline(X + 2, X + 17, Y - 7, 'i');
      shadeRect(X + 4, Y + T, X + 20, Y + T + 4);
    }
    // ---- the stacks: tall wooden presses, roll-ends in the pigeonholes; the records on reading slopes pulled out
    const press = (X0, Y0, X1, Y1, seed) => {
      p.rect(X0, Y0, X1 - X0, Y1 - Y0, 'Q'); p.hline(X0, X1 - 1, Y0, 'q'); p.hline(X0, X1 - 1, Y0 + 1, 'q');
      for (let y = Y0 + 4; y < Y1 - 2; y += 5) {
        p.hline(X0 + 1, X1 - 2, y + 4, 's');
        for (let xx = X0 + 2, k = 0; xx < X1 - 3; xx += 3, k++) { const r = hh(seed * 7 + k, y); if (r < 10) { xx += 2; continue; }
          const c = r > 35 ? 'V' : 'v'; p.set(xx, y + 1, c); p.set(xx + 1, y + 1, c); p.set(xx, y + 2, c); p.set(xx + 1, y + 2, 'x'); if (r > 93) p.set(xx + 1, y + 1, 'D'); }
      }
      for (let xx = X0; xx < X1; xx += T) p.vline(xx, Y0, Y1 - 1, 's'); p.vline(X1 - 1, Y0, Y1 - 1, 's');
    };
    for (const [y0, y1] of [[1, 3], [10, 12]]) {
      for (let x = 0; x < OLD; x++) if ('fv'.includes(at(x, y0))) press(x * T, y0 * T, x * T + T, y1 * T - 3, x * 7 + y0);
      const xs = [...Array(OLD).keys()].filter((x) => 'fv'.includes(at(x, y0))); if (!xs.length) continue;
      p.rect(xs[0] * T, y1 * T - 3, (xs[xs.length - 1] + 1 - xs[0]) * T, 3, 'K');
      if (y1 * T < H - T) shadeRect(xs[0] * T + 2, y1 * T, (xs[xs.length - 1] + 1) * T + 2, y1 * T + 4);
    }
    const slope = (X, Y, stone) => { // a reading slope, the roll open on it, a gold-ribboned tie
      p.rect(X + 3, Y + 9, 14, 8, stone ? 'l' : 'q'); p.hline(X + 3, X + 16, Y + 9, stone ? 'L' : 'p');
      p.rect(X + 5, Y + 10, 10, 5, 'w'); p.hline(X + 5, X + 14, Y + 12, 'v'); p.hline(X + 6, X + 12, Y + 14, 'v'); p.set(X + 15, Y + 11, 'Y'); p.set(X + 16, Y + 12, 'y');
      if (stone) shadeRect(X + 4, Y + 17, X + 18, Y + 19);
    };
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) if (at(x, y) === 'v') slope(x * T, y * T, x > OLD);
    // ---- cover: barrels racked at the wine cellar's ends, crates in the archive, stone reading-tables in the halls
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) {
      if (at(x, y) !== 'r') continue; const X = x * T, Y = y * T;
      K.shadowBlob(p, X + 10, Y + 16, 8, 2);
      if (x < 6 && (y === 1 || y === CE_TH - 2)) for (let k = 0; k < 2; k++) { p.ellipse(X + 5 + k * 10, Y + 10, 4, 6, 'Q'); p.vline(X + 5 + k * 10, Y + 5, Y + 15, 's'); p.hline(X + 2 + k * 10, X + 8 + k * 10, Y + 7, 'x'); p.hline(X + 2 + k * 10, X + 8 + k * 10, Y + 13, 'x'); p.set(X + 3 + k * 10, Y + 9, 'q'); }
      else if (x < OLD) { p.rect(X + 3, Y + 6, 9, 9, 'q'); p.hline(X + 3, X + 11, Y + 6, 'p'); p.vline(X + 11, Y + 6, Y + 14, 'Q'); p.hline(X + 3, X + 11, Y + 10, 'Q');
        p.rect(X + 11, Y + 10, 6, 6, 'q'); p.hline(X + 11, X + 16, Y + 10, 'p'); p.vline(X + 16, Y + 10, Y + 15, 'Q'); }
      else { p.rect(X + 2, Y + 6, 16, 6, 'L'); p.hline(X + 2, X + 17, Y + 6, 'm'); p.rect(X + 3, Y + 12, 3, 4, 'i'); p.rect(X + 14, Y + 12, 3, 4, 'i'); p.rect(X + 6, Y + 7, 6, 3, 'w'); p.set(X + 13, Y + 8, 'Y'); }
    }
    // ---- the cistern under the old wall: black water, one pale ring where a drip falls
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) if (at(x, y) === '~') {
      const X = x * T, Y = y * T; p.rect(X, Y, T, T, 'k'); p.ellipse(X + 10, Y + 9, 7, 3, 'u'); p.ellipse(X + 10, Y + 9, 5, 2, 'k'); p.hline(X, X + T - 1, Y, 't'); }
    // ---- the stairs: the palace's coming down at the west, warm brick treads; the old stair going on down, into nothing
    for (let y = 0; y < CE_TH; y++) {
      if (at(0, y) === '-') for (let k = 0; k < 5; k++) { p.rect(0, y * T + k * 4, 13 - k * 3, 4, k % 2 ? 'v' : 'V'); p.hline(0, 12 - k * 3, y * T + k * 4 + 3, 'x'); }
      for (let x = 1; x < CE_TW; x++) if (at(x, y) === '-') for (let k = 0; k < 6; k++) p.rect(x * T + k * 2, y * T + k * 3, T - k * 2, 3, ['i', 'I', 'I', 'k', 'k', 'K'][k]);
    }
    // ---- alcoves in the old stone: stone chests let into the wall
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) if (at(x, y) === 'T') { const X = x * T, Y = y * T;
      if (at(x - 1, y) !== '#') coldFloor(X, Y); p.rect(X + 2, Y + 4, 16, 12, 'l'); p.hline(X + 2, X + 17, Y + 4, 'L'); p.rect(X + 2, Y + 14, 16, 2, 'I'); }
    // ---- the expedition's loose leaves in the halls, a trail of them to the stair down
    for (let k = 0; k < 22; k++) { const x = OLD + 1 + h2(k, 11) % (CE_TW - OLD - 2), y = 1 + h2(11, k) % (CE_TH - 2); if (at(x, y) !== 'o') continue;
      const X = x * T + h2(k, 3) % (T - 6), Y = y * T + h2(3, k) % (T - 5); p.rect(X, Y, 3, 2, k % 3 ? 'V' : 'w'); p.set(X + 1, Y + 1, 'v'); }
    // ---- Crewe's desk, papers everywhere, the lamp on it, drafts dropped on the floor
    { const [dx, dy] = CE_DESK, X = dx * T, Y = dy * T;
      p.rect(X - 6, Y + 4, 26, 12, 'Q'); p.hline(X - 6, X + 19, Y + 4, 'q'); shadeRect(X - 6, Y + 16, X + 20, Y + 19);
      for (let k = 0; k < 9; k++) p.rect(X - 4 + h2(k, 5) % 20, Y + 5 + h2(5, k) % 8, 4, 3, k % 2 ? 'w' : 'V');
      p.rect(X + 8, Y - 2, 3, 7, 'y'); p.rect(X + 7, Y - 4, 5, 3, 'F');
      for (let k = 0; k < 14; k++) p.set(X - 14 + h2(k, 9) % 12, Y + 18 + h2(9, k) % 14, 'V'); }
    // ---- shade: each wall's foot, the old wall's east face; then the flames' small warm halos
    for (let y = 1; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) if (at(x, y) !== '#' && at(x, y - 1) === '#' && !(y - 1 === 0)) shadeRect(x * T, y * T, x * T + T, y * T + 3);
    shadeRect(0, T, W, T + 3);
    for (let y = 0; y < CE_TH; y++) if (at(OLD, y) === '#' && y > 0 && y < CE_TH - 1) shadeRect((OLD + 1) * T, y * T, (OLD + 1) * T + 4, y * T + T);
    const halo = (x, y, r) => p.tint(HM.WARM, (X, Y) => { const d = Math.hypot(X - x, (Y - y) * 1.3); return d < r * 0.55 || (d < r && (X + Y) % 2 === 0); }, Math.floor(x - r), Math.floor(y - r), Math.ceil(x + r), Math.ceil(y + r));
    for (const [x, y] of sconces) halo(x, y, 7);
    halo(CE_DESK[0] * T + 9, CE_DESK[1] * T - 3, 10);
    K.vignette(p, 12);
    return p;
  }
  let cv = null;
  /** B: the battle, if there is one: the old wall gives by the cistern when the counters come up the water-road */
  function draw(c, now, B) {
    if (!cv) cv = canvasOf(W, H, paint);
    c.drawImage(cv, 0, 0);
    const [wx, wy] = CE_WATER;
    if (B && B.M && B.M.w === CE_TW && B.M.t[wy * CE_TW + wx] !== '#') { // the breach: dark water-road under fallen stone
      const X = wx * T, Y = wy * T, Qd = new Pix(T, T);
      Qd.rect(0, 0, T, T, 'K'); Qd.rect(2, T - 6, T - 4, 5, 'u'); Qd.hline(0, T - 1, 0, 'T'); Qd.rect(1, 1, 5, 4, 't'); Qd.rect(T - 6, 2, 5, 4, 't');
      Qd.draw(c, X, Y);
    }
  }
  const [dx, dy] = CE_DESK, lit = [{ x: dx * T + 9, y: dy * T - 3, r: 14, c: 'E', flicker: 0.3 }];
  for (let x = 2; x < OLD; x += 2) lit.push({ x: x * T, y: 7, r: 8, c: 'E', flicker: 0.4 });
  return { T, W, H, draw, ambience: { wind: 0, lights: lit }, focus: [0, CE_DESK[1] * T - 112] };
}
