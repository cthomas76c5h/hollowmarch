// The processional way, expanded (rules/wide-deep.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20).
// What it was: the Empire's road for its kings and queens, from the city's gate down to the stair under the Star, cut in
// big squared blocks of its own stone, gold inlaid down the middle, the dead standing in stone in two files across it.
// Who built it: the Empire, king by king: the oldest figures at the city end, plain stone on plain plinths; the newest by
// the stair, gold-banded, their names cut deep. What happened to it: the city above left, and the way was buried. Water
// came through the vault at the city end (stains, roots, a broken vault and a shaft of grey daylight, rubble under it);
// the gold was walked thin down the middle by centuries of feet; the rearguard has lit the braziers by the stair, so the
// warm light is at the end the road was going to. The eighth review (Dec 15): quiet flat floors, light and shadow,
// height, history, progression toward something important. The light is deeplight.js's: flat bands, no field of dither.
import * as K from './paintkit.js';
import { PROCESSIONAL } from './rules/wide-deep.js';
import { pool, shaft, glow, lightOf, band, flags, grid, warm, brazier } from './deeplight.js';
const HM = window.HM;
const { Pix } = HM;
const h2 = K.h2;

export function makeProcessionalWide(T = 20) {
  const { ROWS: rows, TW, TH, KINGS, VARO, STAIR } = PROCESSIONAL;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? '#' : rows[y][x]);
  // the geometry, read from the data (31×17 since the scale review; it was 36×19): the files' rows and the road between,
  // the colonnades' rows, the aisles beyond them, where the hall's floor ends (the stair's vestibule beyond)
  const FILES = [...new Set(KINGS.map(([, y]) => y))].sort((a, b) => a - b), ROAD = [FILES[0], FILES[0] + 1, FILES[1]], MID = FILES[0] + 1;
  const COLS = [...Array(TH).keys()].filter((y) => y > 0 && y < TH - 1 && rows[y][1] === '#' && rows[y].includes('o'));
  const END = rows[1].lastIndexOf('o') + 1; // the hall's floor ends here
  const PIERS = [...new Set(KINGS.map(([x]) => x))]; // where the kings stand: the bays of the hall are set out from them
  const zone = (y) => (ROAD.includes(y) ? 'road' : y < COLS[0] || y > COLS[1] ? 'aisle' : 'walk');
  // the light: grey day through the breaks in the vault at the city end, the city's last light at the gate, the braziers
  // at the stair; the nave (the road) higher and lighter than the walks, the aisles under the low vaults darkest
  const BRAZIERS = [[END * T + Q(4), (ROAD[0] - 1) * T + Q(10)], [END * T + Q(4), (ROAD[2] + 1) * T + Q(2)]];
  const SHAFTS = [[7 * T + Q(8), 1 * T + Q(10), Q(26), Q(20)], [17 * T + Q(8), (TH - 3) * T + Q(10), Q(22), Q(18)], [2 * T, (COLS[0] + 2) * T, Q(18), Q(14)]];
  const ambient = (X, Y) => {
    const y = Math.floor(Y / T), z = zone(y), e = X / W;
    // the approved Act III study (director, Dec 16): the floor is read first. The walks are pale flags, the road a paler
    // runner; the aisles under the low vaults a step darker, never dark
    let v = z === 'road' ? 0.7 : z === 'walk' ? 0.68 : 0.5;
    if (y === 1 || y === TH - 2) v -= 0.06; // under the wall
    return v + e * 0.06;
  };
  const sources = [...BRAZIERS.map(([x, y]) => pool(x, y, Q(90), 0.16)), ...SHAFTS.map(([x, y, rx, ry]) => shaft(x, y, rx, ry, 0.32)), glow(0, ROAD[0] * T, 0, (ROAD[2] + 1) * T, Q(60), 0.16)];
  const heat = (X, Y) => BRAZIERS.reduce((s, [x, y]) => s + Math.max(0, 1 - Math.hypot(X - x, (Y - y) * 1.15) / Q(64)), 0);

  const GAPFIRES = [];
  // a compass star inlaid in the floor: long cardinal points, short diagonals, two tones (lit side, shaded side)
  const star = (p, cx, cy, r, ry = r, [c1, c2] = ['Y', 'y']) => { for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, Lr = k % 2 ? 0.55 : 1, w = k % 2 ? 0.2 : 0.16, tip = [cx + Math.sin(a) * r * Lr, cy - Math.cos(a) * ry * Lr];
    p.poly([tip, [cx + Math.sin(a + Math.PI / 2) * r * w, cy - Math.cos(a + Math.PI / 2) * ry * w], [cx, cy]], c1);
    p.poly([tip, [cx + Math.sin(a - Math.PI / 2) * r * w, cy - Math.cos(a - Math.PI / 2) * ry * w], [cx, cy]], c2); } };
  function paint() {
    GAPFIRES.length = 0;
    const p = new Pix(W, H), L = lightOf(W, H, ambient, sources);
    const ROADK = ['k', 'I', 'x', 'x', 'v', 'V'], STONE = ['k', 'I', 'i', 'l', 'l', 'L'];
    // in the braziers' reach a stone is lit warm as a whole: the glow steps out stone by stone, no disc
    const FIRE = [['k', 'I', 'i', 'x', 'v', 'V'], ['k', 'I', 'i', 'x', 'x', 'v'], ['k', 'I', 'i', 'l', 'x', 'v']]; // torchlight on stone: warm grey-brown, not salmon
    const lit = (cx, cy, cool) => { const h = heat(cx, cy); return h > 0.7 ? FIRE[0] : h > 0.45 ? FIRE[1] : h > 0.25 ? FIRE[2] : cool; };
    // ---------------------------------------------------------------- the floor: big squared flags, flat
    flags(p, L, W, 0, 0, W, H, grid(2 * T, T, T), (cx, cy) => lit(cx, cy, ROAD.includes(Math.floor(cy / T)) ? ROADK : STONE),
      (X, Y) => at(Math.floor(X / T), Math.floor(Y / T)) !== '#', { joint: 'shade', bias: 0.02, wear: 0 });
    // the aisles' flags are smaller (side ways, cheaper stone): re-cut them half-size where the light is low
    flags(p, L, W, 0, 0, W, H, grid(T, T, T >> 1), (cx, cy) => lit(cx, cy, STONE), (X, Y) => { const y = Math.floor(Y / T); return zone(y) === 'aisle' && at(Math.floor(X / T), y) !== '#'; }, { joint: 'shade', bias: 0.025 });
    // the aisles' low vaults: a rib springs from each pier across the aisle, and lies across the floor as a band of shadow
    for (const px of PIERS) for (const [y0, y1] of [[1, COLS[0]], [COLS[1] + 1, TH - 1]]) for (let Y = y0 * T; Y < y1 * T; Y++) for (let X = px * T + Q(2); X < px * T + Q(12); X++) { const c = p.get(X, Y); if (c && at(Math.floor(X / T), Math.floor(Y / T)) !== '#') p.set(X, Y, HM.SHADE[c]); }
    // ---------------------------------------------------------------- the walls
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      if (at(x, y) !== '#') continue;
      const X = x * T, Y = y * T;
      if (COLS.includes(y)) if (x < END && x > 0) continue; // the colonnades are drawn as colonnades, below
      const faceS = at(x, y + 1) !== '#', faceW = at(x - 1, y) !== '#', faceN = at(x, y - 1) !== '#';
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
        const XX = X + i, YY = Y + j, course = Q(7), jt = YY % course === 0 || (XX + (Math.floor(YY / course) % 2) * Q(10)) % Q(20) === 0;
        p.set(XX, YY, jt ? 'K' : 'k');
      }
      if (faceN) { p.hline(X, X + T - 1, Y, 'I'); p.hline(X, X + T - 1, Y + 1, 'i'); } // the coping catching the light from the hall
      if (faceW) { p.vline(X, Y, Y + T - 1, 'I'); }
    }
    // the north wall's face: tall dressed courses under a cornice, pilasters where the bays are, and what time did to it
    { const Y0 = 0, Y1 = T - 1;
      for (let X = T; X < END * T; X++) for (let Y = Y0; Y <= Y1; Y++) {
        const e = X / W, course = Q(5), jt = Y % course === 0 || (X + (Math.floor(Y / course) % 2) * Q(9)) % Q(18) === 0;
        const v = 0.25 + e * 0.18 + (Y / T) * 0.12 + L[Y * W + X] * 0.25;
        p.set(X, Y, jt ? 'K' : band(X, Y, v, ['k', 'I', 'i', 'l']));
      }
      p.hline(T, END * T - 1, 0, 'K'); p.hline(T, END * T - 1, Q(2), 'l'); p.hline(T, END * T - 1, Q(3), 'K'); // the cornice
      for (const px of PIERS) { const X = px * T + Q(3); // a pilaster: a flat column on the wall, a band of shadow beside it
        p.rect(X, Q(3), Q(10), T - Q(3), 'i'); p.vline(X, Q(3), T - 1, 'l'); p.vline(X + Q(10), Q(3), T - 1, 'K'); p.vline(X + Q(11), Q(3), T - 1, 'k');
        p.rect(X - Q(1), Q(3), Q(12), Q(2), 'L'); if (px >= PIERS[2]) { p.hline(X, X + Q(9), Q(5), 'y'); } }
      // the tablets between the pilasters: the kings' names, more of them, and gilded, toward the stair
      for (let b = 0; b < PIERS.length; b++) { const x0 = (b ? PIERS[b - 1] : 1) * T + Q(18), x1 = PIERS[b] * T - Q(2), cx = (x0 + x1) >> 1, w = Math.min(Q(36), x1 - x0 - Q(6));
        if (w < Q(10)) continue;
        p.rect(cx - (w >> 1), Q(7), w, Q(9), 'K'); p.rect(cx - (w >> 1) + 1, Q(8), w - 2, Q(7), b < 2 ? 'k' : 'I');
        for (let r = 0; r < 3; r++) for (let k = 0; k < w - Q(4); k += 2) if (h2(k + b * 31, r) % 5) p.set(cx - (w >> 1) + Q(2) + k, Q(9) + r * Q(2), b < 2 ? 'I' : b < 4 ? 'v' : 'Y');
        if (b === 0) for (let k = 0; k < w; k += 3) if (h2(k, 4) % 3 === 0) p.vline(cx - (w >> 1) + k, Q(8), Q(14), 'k'); // the first tablet, the oldest: half its names worn away
      }
      // the city end: water through the vault: dark stains down the courses, and roots let down from the cracks
      for (let k = 0; k < 9; k++) { const X = T + Q(4) + h2(k, 21) % (10 * T); const len = Q(8) + h2(21, k) % Q(10);
        for (let Y = Q(4); Y < Q(4) + len && Y < T; Y++) { p.set(X, Y, 'u'); if (h2(X, Y) % 3) p.set(X + 1, Y, 'k'); } }
      for (const [X, len] of [[6 * T + Q(6), Q(16)], [9 * T + Q(2), Q(22)], [9 * T + Q(9), Q(12)], [3 * T + Q(4), Q(10)]]) { let x = X; for (let Y = 0; Y < len; Y++) { p.set(x, Y, 'Q'); if (Y % 4 === 3) x += h2(x, Y) % 3 - 1; if (Y > len - 3) p.set(x + 1, Y, 'q'); } }
      // the stair end: banners of the last reigns, hung from the cornice, gold-fringed; one has come down
      for (const X of [(END - 7) * T + Q(6), (END - 2) * T + Q(6)]) { p.rect(X, Q(3), Q(8), T - Q(4), 'B'); p.vline(X, Q(3), T - 2, 'b'); p.rect(X + Q(2), Q(8), Q(4), Q(4), 'y'); p.set(X + Q(3), Q(9), 'Y'); for (let k = 0; k < Q(8); k += 2) p.set(X + k, T - 1, 'Y'); }
    }
    // the south wall: its top, seen from the hall, a coping and the dark behind
    p.hline(T, END * T - 1, (TH - 1) * T, 'I');
    // ---------------------------------------------------------------- the colonnades: a stylobate, columns, the architrave
    for (const y of COLS) {
      const Y = y * T;
      for (let x = 1; x < END; x++) {
        if (at(x, y) !== '#') continue;
        const X = x * T, l = at(x - 1, y) === '#', r = at(x + 1, y) === '#';
        // the screen wall between the columns: low, dark, its top lit; the floor's shadow beside it (south: the low aisle)
        p.rect(X, Y + Q(6), T, T - Q(6), 'k'); p.hline(X, X + T - 1, Y + Q(6), 'I'); p.hline(X, X + T - 1, Y + T - 1, 'K');
        if (!l) p.vline(X, Y + Q(6), Y + T - 1, 'i'); if (!r) p.vline(X + T - 1, Y + Q(6), Y + T - 1, 'K');
        // the column: tall, its shaft rising into the walk behind (we see the hall from the south and a little above)
        const cw = Q(9), cx = X + ((T - cw) >> 1), top = Y - Q(22), foot = Y + T - Q(2);
        for (let k = 0; k < cw; k++) p.vline(cx + k, top, foot, k < 2 ? 'I' : k > cw - 3 ? 'K' : k === 3 || k === 6 ? 'i' : 'l');
        p.rect(cx - Q(2), top - Q(3), cw + Q(4), Q(3), 'L'); p.hline(cx - Q(2), cx + cw + Q(2) - 1, top - Q(3), 'm'); p.hline(cx - Q(2), cx + cw + Q(2) - 1, top, 'K');
        p.rect(cx - Q(2), foot - Q(2), cw + Q(4), Q(3), 'I'); p.hline(cx - Q(2), cx + cw + Q(2) - 1, foot - Q(2), 'l');
        // the architrave: a beam from capital to capital, broken where the colonnade opens
        if (r) { p.rect(cx + cw, top - Q(2), T - cw, Q(2), 'i'); p.hline(cx + cw, cx + T - 1, top - Q(2), 'L'); }
        // its shadow on the floor behind it: a band, darker, the vault's rib above it
        for (let k = 0; k < Q(5); k++) for (let i = 0; i < T; i++) { const XX = X + i, YY = Y + T + k; if (at(x, y + 1) !== '#' && p.get(XX, YY)) p.set(XX, YY, HM.SHADE[p.get(XX, YY)]); }
      }
    }
    // between the columns, dark hangings from the architrave; the kingdom's banner, blue with the gold Star, on every third
    // column; a brazier on the column's foot each side of every opening (the approved study)
    for (const y of COLS) { const Y = y * T, top = Y - Q(22);
      const cols = []; for (let x = 1; x < END; x++) if (at(x, y) === '#') cols.push(x);
      for (const x of cols) if (at(x + 1, y) === '#' && x + 1 < END) { const X0 = x * T + Q(13), X1 = (x + 1) * T + Q(3);
        for (let X = X0; X < X1; X++) p.vline(X, top + 1, Y + Q(6) - 1, (X - X0) % 3 === 0 ? 'K' : 'k');
        p.hline(X0, X1 - 1, top + 1, 'I'); }
      cols.forEach((x, i) => { if (i % 3 !== 1) return; const cx = x * T + T / 2, by = top + 2;
        p.rect(cx - 6, by, 12, 22, 'B'); p.vline(cx - 6, by, by + 21, 'b'); p.hline(cx - 7, cx + 6, by, 'y');
        for (let k = 0; k < 3; k++) { p.set(cx - 5 + k * 5, by + 22, 'B'); p.set(cx - 4 + k * 5, by + 22, 'B'); }
        star(p, cx, by + 10, 5); });
      for (const x of cols) for (const d of [-1, 1]) if (at(x + d, y) === 'o' && x + d > 0 && x + d < END) GAPFIRES.push([x * T + T / 2 + d * Q(5), Y + T - Q(6)]);
    }
    for (const [X, Y] of GAPFIRES) brazier(p, X, Y, 0.8);
    // the openings in the colonnades: a worn threshold, paler, where everyone has gone through
    for (const y of COLS) for (let x = 1; x < END; x++) if (at(x, y) === 'o') { const X = x * T, Y = y * T; p.hline(X + 1, X + T - 2, Y + Q(7), 'i'); p.hline(X + 1, X + T - 2, Y + Q(13), 'k'); }
    // ---------------------------------------------------------------- the road: kerbs and the gold line
    // the runner's borders, gold; and the Star inlaid down the middle between each pair of figures, walked thin at the city
    // end (dull, broken), bright toward the stair
    for (const [Y, d] of [[ROAD[0] * T + 1, 1], [(ROAD[2] + 1) * T - 2, -1]]) for (let X = T; X < END * T; X++) { p.set(X, Y, 'y'); p.set(X, Y + d, 'Y'); p.set(X, Y - d, 'x'); }
    for (const x of [PIERS[0] / 2, ...PIERS.slice(1).map((p, i) => (p + PIERS[i]) / 2)]) { const age = x / END, cx = Math.round(x * T + T / 2), cy = MID * T + T / 2;
      star(p, cx, cy, Q(12), Q(10), age < 0.3 ? ['x', 'x'] : age < 0.6 ? ['y', 'x'] : ['Y', 'y']);
      if (age < 0.3) for (let k = 0; k < 14; k++) p.set(cx - Q(10) + h2(k, x) % Q(20), cy - Q(6) + h2(x, k) % Q(12), 'v'); }
    // ---------------------------------------------------------------- the plinths: the oldest plain and chipped, the newest gilded
    for (const [x, y] of [...KINGS, VARO]) {
      const X = x * T, Y = y * T, age = x / END, varo = x === VARO[0] && y === VARO[1];
      K.shadowBlob(p, X + T / 2, Y + T - 1, Q(9), Q(2));
      p.rect(X + Q(1), Y + Q(8), T - Q(2), T - Q(8), age < 0.4 ? 'I' : 'x'); p.hline(X + Q(1), X + T - Q(1) - 1, Y + Q(8), age < 0.4 ? 'i' : 'v'); p.hline(X + Q(1), X + T - Q(1) - 1, Y + T - 1, 'K');
      if (age < 0.4) { p.rect(X + Q(1), Y + Q(8), Q(2), Q(2), at(x, y - 1) ? 'k' : 'k'); p.set(X + T - Q(2), Y + T - Q(2), 'k'); } // chipped corners
      else { p.hline(X + Q(1), X + T - Q(1) - 1, Y + Q(10), 'y'); for (let k = Q(3); k < T - Q(3); k += 2) if (h2(k, x) % 3) p.set(X + k, Y + Q(12), age > 0.7 ? 'Y' : 'y'); }
      if (varo) { p.rect(X + Q(2), Y + Q(2), T - Q(4), Q(7), 'v'); p.hline(X + Q(2), X + T - Q(2) - 1, Y + Q(2), 'V'); for (let k = 0; k < 7; k++) p.set(X + Q(4) + k * 2, Y + Q(5), 'Y'); } // bare: his name cut, and nothing on it
    }
    // the first plinth's inscription, cut into the walk under Ilse: a band of letters, gold in the cuts
    { const X = KINGS[0][0] * T, Y = (KINGS[0][1] - 1) * T + Q(6); p.rect(X + Q(1), Y, T - Q(2), Q(5), 'k'); for (let k = 0; k < 7; k++) if (h2(k, 9) % 4) p.set(X + Q(3) + k * 2, Y + Q(2), 'y'); }
    // ---------------------------------------------------------------- what time left on the floor (flat, small: no obstacle)
    // under the breaks in the vault: rubble and a split block, roots trailing down to it
    for (const [sx, sy] of SHAFTS.slice(0, 2)) for (let k = 0; k < 7; k++) { const X = sx + (h2(k, sx) % Q(30)) - Q(15), Y = sy + (h2(sy, k) % Q(18)) - Q(9), s = 1 + (k % 3); p.rect(X, Y, s + 1, s, 'i'); p.set(X, Y + s, 'K'); p.set(X + s + 1, Y + s - 1, 'k'); }
    // the water that came in with the roots: a still puddle under the first break, the grey light lying in it
    { const [sx, sy] = SHAFTS[0], X = sx - Q(10), Y = sy + Q(10); p.ellipse(X, Y, Q(9), Q(3), 'u'); p.ellipse(X - Q(1), Y - Q(1), Q(6), Q(2), 't'); p.hline(X - Q(4), X + Q(2), Y - Q(1), 'T'); }
    // dust and motes hanging in the shafts of daylight
    for (const [sx, sy, rx, ry] of SHAFTS) for (let k = 0; k < 10; k++) p.set(sx + (h2(k, sx) % (2 * rx)) - rx, sy - ry - Q(6) + (h2(sy, k) % (2 * ry)), k % 3 ? 'T' : 'U');
    // a king fallen long ago from the oldest file: his head in the north aisle, a drum of a column in the south
    { const X = 3 * T + Q(4), Y = 1 * T + Q(4); K.shadowBlob(p, X + Q(4), Y + Q(8), Q(6), Q(2)); p.ellipse(X + Q(4), Y + Q(4), Q(4), Q(4), 'i'); p.ellipse(X + Q(3), Y + Q(3), Q(3), Q(3), 'l'); p.hline(X + Q(2), X + Q(4), Y + Q(4), 'I'); p.set(X + Q(5), Y + Q(3), 'K'); p.rect(X + Q(1), Y - Q(1), Q(6), Q(1), 'x'); } // the crown's band
    K.columnDrum(p, 11 * T + Q(2), (TH - 3) * T + Q(6), Q(12));
    // the banner that came down at the stair end: crumpled on the walk, its gold device still showing
    { const X = (END - 3) * T, Y = 1 * T + Q(6); p.poly([[X, Y], [X + Q(14), Y - Q(2)], [X + Q(18), Y + Q(5)], [X + Q(4), Y + Q(8)]], 'B'); p.line(X + Q(2), Y + Q(3), X + Q(14), Y + Q(2), 'b'); p.rect(X + Q(8), Y + Q(2), Q(3), Q(3), 'y'); }
    // ---------------------------------------------------------------- the stair down, at the end of everything
    { const [sx, sy] = STAIR, X = sx * T, Y = sy * T;
      // the vestibule's walls, dressed, and a portal round the stair: jambs, a lintel with the Star cut in it
      p.rect(X - Q(1), Y - T, Q(4), 3 * T, 'i'); p.vline(X - Q(1), Y - T, Y + 2 * T - 1, 'L');
      for (let k = 0; k < 7; k++) p.rect(X + Q(3) + k * Q(2), Y + k, T - Q(3) - k * Q(2), T - 2 * k, k % 2 ? 'k' : 'K'); // steps, going down into the dark
      p.rect(X - Q(2), Y - Q(4), Q(16), Q(4), 'v'); p.hline(X - Q(2), X + Q(13), Y - Q(4), 'V'); p.set(X + Q(6), Y - Q(2), 'Y'); p.set(X + Q(5), Y - Q(3), 'Y'); p.set(X + Q(7), Y - Q(3), 'Y');
      p.rect(X - Q(2), Y + T, Q(16), Q(3), 'x'); }
    for (const [X, Y] of BRAZIERS) brazier(p, X, Y, T / 16);
    // the gate from the city: steps up, west, into its last grey light
    for (const y of ROAD) { const Y = y * T; for (let k = 0; k < 5; k++) p.hline(0, Q(12) - k * Q(3), Y + k * Q(4), k % 2 ? 'T' : 't'); }
    // ---------------------------------------------------------------- the light's colour: warm by the braziers, grey in the shafts
    p.tint(HM.WARM, (X, Y) => { const c = p.get(X, Y); return heat(X, Y) > 0.5 && c !== 'K' && c !== 'k' && !'srRSFE'.includes(c) && at(Math.floor(X / T), Math.floor(Y / T)) === '#'; }, (END - 11) * T, 0, W, H); // the walls and columns by the fire
    K.vignette(p, Q(12));
    return p;
  }

  let cv = null;
  function draw(c) {
    if (!cv) { cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d')); }
    c.drawImage(cv, 0, 0);
  }
  const lights = BRAZIERS.map(([x, y]) => ({ x, y: y - Q(6), r: Q(26), c: 'E', flicker: 0.35 }));
  for (const y of COLS) for (let x = 1; x < END; x++) if (at(x, y) === '#') for (const d of [-1, 1]) if (at(x + d, y) === 'o') lights.push({ x: x * T + T / 2 + d * Q(5), y: y * T + T - Q(6) - 7, r: 9, c: 'E', flicker: 0.4 });
  return { T, W, H, draw, front: () => {}, ambience: { wind: 0, lights }, focus: [0, MID * T - 112] };
}
