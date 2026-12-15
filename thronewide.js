// The halls under the capital, expanded (rules/wide-throne.js; docs/EXPANSION.md), painted natively at a tile pitch of
// T (20). The originals' hand (throne.js paint, paintCellars), recomposed on the bigger ground, not scaled up:
//   the Throne Below: the Empire's squared stone over the Well-City's gold-jointed work; the old well in its blue ring
//     with the Star's light coming straight down it; the Throne on its dais at the east end, hammered at; the vaults.
//   the royal cellars: Avarran brick in Clay west of the old wall, the wine racks and Crewe's wooden stacks; past the wall
//     the charter halls in Mist, long pale blocks older than the kingdom; Crewe's desk under one lamp at the far end.
import * as K from './paintkit.js';
import { ROWS, TW, TH, LAMPS, CE_ROWS, CE_TW, CE_TH, CE_DESK, CE_OLD, CE_WATER } from './rules/wide-throne.js';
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
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y);
      const n = K.vnoise(X, Y, 11) * 0.6 + K.vnoise(X, Y, 4, 4) * 0.4, east = X / W;
      if (c === '#') { // rock: the Empire's squared blocks where they face the floor, raw dark behind
        const face = at(x, y + 1) !== '#' || built(x, y);
        const joint = (Y % half === 0) || ((X + ((Y / half | 0) % 2) * Q(6)) % blk === 0);
        p.set(X, Y, face ? (joint ? 'K' : K.ramp(X, Y, 0.35 + (n - 0.5) * 0.4, ['k', 'I', 'i'])) : K.ramp(X, Y, 0.15 + (n - 0.5) * 0.3, ['K', 'K', 'k']));
        continue;
      }
      if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.1 + n * 0.2, ['K', 'k'])); continue; } // the well: black water a long way down
      // the floor: squared flags near the door, the older gold-jointed stone further in
      const old = x >= OLD, edge = X % T === 0 || Y % T === 0;
      if (edge) { p.set(X, Y, old && h2((X / 5) | 0, (Y / 5) | 0) % 4 === 0 ? (h2(X, Y) % 3 ? 'y' : 'Y') : 'k'); continue; } // gold where the light catches the old joints
      p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.35 + east * 0.08, old ? ['I', 'l', 'l', 'L'] : ['k', 'I', 'i', 'l']));
    }
    // where a wall's face meets the floor: a dark line, and the blocks' shadow on the flags
    for (let y = 1; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) !== '#' && at(x, y - 1) === '#') for (let X = x * T; X < x * T + T; X++) { p.set(X, y * T, 'K'); for (let k = 1; k < Q(4); k++) if (K.dither(X, y * T + k, 0.5 - k / Q(8))) p.set(X, y * T + k, 'k'); }
    // the blue ring round the old well, and the Star's light coming straight down it
    { let x0 = TW, y0 = TH, x1 = 0, y1 = 0; for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '~') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      const cx = (x0 + x1 + 1) * T / 2, cy = (y0 + y1 + 1) * T / 2, rx = (x1 - x0 + 1) * T / 2 + Q(4), ry = (y1 - y0 + 1) * T / 2 + Q(4);
      for (let Y = cy - ry - 3; Y <= cy + ry + 3; Y++) for (let X = cx - rx - 3; X <= cx + rx + 3; X++) { const d = Math.hypot((X - cx) / rx, (Y - cy) / ry); if (d < 1.06 && d > 0.9) p.set(X, Y, d > 0.98 ? 'B' : 'b'); }
      for (let Y = cy - ry + Q(6); Y < cy + ry - Q(6); Y++) for (let X = cx - Q(7); X <= cx + Q(7); X++) if (K.dither(X, Y, 0.45 - Math.abs(X - cx) / Q(18))) p.set(X, Y, Math.abs(X - cx) < 2 ? 'U' : 'T');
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
    K.warmPool(p, Q(10), 8 * T + T / 2, Q(20), 0.6);
    // the colonnades' capitals: a pale band where each column meets the vault's shadow
    for (let y = 0; y < TH; y++) for (let x = 1; x < TW - 1; x++) if (at(x, y) === '#' && at(x, y - 1) !== '#' && at(x, y + 1) !== '#') { const X = x * T, Y = y * T;
      p.rect(X + Q(2), Y + Q(1), Q(12), Q(3), 'l'); p.hline(X + Q(2), X + Q(13), Y + Q(1), 'L'); p.hline(X + Q(3), X + Q(12), Y + Q(4), 'K'); K.shadowBlob(p, X + T / 2, Y + T + Q(2), Q(8), Q(2)); }
    // the dais: two low steps up to the Throne across the floor before it, each tread's nose gold-edged, its riser in shadow
    { const Y0 = 7 * T + Q(2), Y1 = 10 * T - Q(2);
      for (const [X, k] of [[25 * T + Q(4), 0], [26 * T + Q(4), 1]]) {
        for (let Y = Y0 + k * Q(3); Y < Y1 - k * Q(3); Y++) for (let x = X; x < W; x++) if (open(Math.floor(x / T), Math.floor(Y / T)) && K.dither(x, Y, 0.35 + k * 0.2)) p.set(x, Y, k ? 'L' : 'l');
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
    K.vignette(p, Q(24));
    return p;
  }
  let cv = null;
  function draw(c) { if (!cv) cv = canvasOf(W, H, paint); c.drawImage(cv, 0, 0); }
  const lights = LAMPS.map(([x, y]) => ({ x: x * T + T / 2 + 2, y: y * T + T / 2 - Q(6), r: Q(13), c: 'E', flicker: 0.4 }));
  return { T, W, H, draw, ambience: { wind: 0, lights }, focus: [0, 8 * T - 112] };
}

// ---------------------------------------------------------------- the royal cellars and the charter halls
export function makeCellarsWide(T = 20) {
  const W = CE_TW * T, H = CE_TH * T, Q = (n) => Math.round(n * T / 16), OLD = CE_OLD;
  const at = (x, y) => (x < 0 || y < 0 || x >= CE_TW || y >= CE_TH ? '#' : CE_ROWS[y][x]);
  const free = (x, y) => x > OLD && x < CE_TW - 1 && y > 0 && y < CE_TH - 1 && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => at(x + dx, y + dy) !== '#').length >= 2; // a pier in the halls
  function paint() {
    const p = new Pix(W, H), stoneRow = Q(12), brick = Q(4);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y);
      const n = K.vnoise(X, Y, 11) * 0.6 + K.vnoise(X, Y, 4, 4) * 0.4, old = x > OLD;
      if (c === '#') {
        const face = at(x, y + 1) !== '#' || free(x, y);
        if (x >= OLD) { // the charter halls' stone: long pale blocks, fine joints
          const joint = (Y % stoneRow === 0) || ((X + ((Y / stoneRow | 0) % 2) * stoneRow) % (stoneRow * 2) === 0);
          p.set(X, Y, face ? (joint ? 'u' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.3, ['t', 'T', 'T'])) : K.ramp(X, Y, 0.2 + (n - 0.5) * 0.3, ['K', 'k', 'u']));
        } else { // Avarran brick: small, warm, mortared
          const joint = (Y % brick === 0) || ((X + ((Y / brick | 0) % 2) * brick) % (brick * 2) === 0);
          p.set(X, Y, face ? (joint ? 's' : K.ramp(X, Y, 0.4 + (n - 0.5) * 0.4, ['s', 'r', 'R'])) : K.ramp(X, Y, 0.15 + (n - 0.5) * 0.3, ['K', 'k', 's']));
        }
        continue;
      }
      if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.15 + n * 0.25, ['K', 'u', 't'])); continue; } // the cistern
      const edge = X % T === 0 || Y % T === 0;
      if (old) { p.set(X, Y, edge ? 'u' : K.ramp(X, Y, 0.35 + (n - 0.5) * 0.3, ['k', 'u', 't', 'T'])); continue; } // big old flags
      const bf = Q(6), brickFloor = (Y % bf === 0) || ((X + ((Y / bf | 0) % 2) * bf) % (bf * 2) === 0);
      p.set(X, Y, brickFloor ? 'K' : K.ramp(X, Y, 0.3 + (n - 0.5) * 0.35, ['K', 'k', 's', 'k']));
    }
    // where a wall's face meets the floor: a dark line, and its shadow
    for (let y = 1; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) if (at(x, y) !== '#' && at(x, y - 1) === '#') for (let X = x * T; X < x * T + T; X++) { p.set(X, y * T, 'K'); for (let k = 1; k < Q(4); k++) if (K.dither(X, y * T + k, 0.5 - k / Q(8))) p.set(X, y * T + k, 'k'); }
    for (let y = 0; y < CE_TH; y++) for (let x = 0; x < CE_TW; x++) {
      const c = at(x, y), X = x * T, Y = y * T;
      if (c === 'f' || c === 'v') { // the stacks: wooden shelving, end-on, rolls in the pigeonholes
        p.rect(X + 1, Y + 1, T - 2, T - 2, 'Q'); p.rect(X + 2, Y + 2, T - 4, T - 4, 'q');
        for (const sy of [Y + Q(5), Y + Q(10)]) p.hline(X + 1, X + T - 2, sy, 'Q');
        for (let k = 0; k < 5; k++) { const rx = X + Q(2) + k * Q(2.6); p.rect(rx, Y + Q(3), Q(2), Q(2), h2(x * 7 + k, y) % 3 ? 'v' : 'x'); p.rect(rx, Y + Q(7), Q(2), Q(2), h2(x, y * 5 + k) % 3 ? 'V' : 'x'); p.rect(rx, Y + Q(12), Q(2), Q(2), h2(x + k, y + 3) % 4 ? 'v' : 'w'); }
        if (c === 'v') { p.rect(X + Q(4), Y + Q(6), Q(8), Q(4), 'w'); p.hline(X + Q(4), X + Q(11), Y + Q(6), 'V'); p.set(X + Q(7), Y + Q(8), 'D'); p.set(X + Q(8), Y + Q(8), 'D'); } // a roll laid out, a red mark on it
      }
      if (c === 'r') { // wine racks and tuns in the brick, reading-tables in the halls
        K.shadowBlob(p, X + Q(8), Y + Q(13), Q(7), Q(2));
        if (x < OLD) { p.rect(X + Q(2), Y + Q(4), Q(12), Q(9), 'Q'); for (const cx of [X + Q(5), X + Q(11)]) { p.rect(cx - Q(2), Y + Q(6), Q(4), Q(4), 'r'); p.set(cx - 1, Y + Q(7), 'R'); p.set(cx, Y + Q(8), 'k'); } }
        else { p.rect(X + Q(2), Y + Q(6), Q(12), Q(5), 't'); p.hline(X + Q(2), X + Q(13), Y + Q(6), 'U'); p.rect(X + Q(3), Y + Q(11), Q(2), Q(3), 'u'); p.rect(X + Q(11), Y + Q(11), Q(2), Q(3), 'u'); p.rect(X + Q(5), Y + Q(7), Q(5), Q(2), 'w'); }
      }
      if (c === 'T') { p.rect(X + Q(2), Y + Q(2), Q(12), Q(12), 'k'); p.rect(X + Q(4), Y + Q(8), Q(8), Q(3), 't'); p.hline(X + Q(4), X + Q(11), Y + Q(8), 'U'); } // a vault in the old stone
      if (c === '-' && x === 0) for (let k = 0; k < 5; k++) p.hline(0, Q(13) - k * Q(3), Y + k * Q(4), 'r'); // the stair down from the palace
      if (c === '-' && x > 0) for (let k = 0; k < 5; k++) p.hline(X + k * Q(3), X + T - 1, Y + Q(2) + k * Q(3), 'k'); // the old stair, going on down
    }
    // the halls' piers: pale capitals where a pier stands free
    for (let y = 0; y < CE_TH; y++) for (let x = OLD + 1; x < CE_TW - 1; x++) if (at(x, y) === '#' && at(x, y - 1) !== '#') { const X = x * T, Y = y * T; p.rect(X + Q(1), Y + Q(1), Q(14), Q(3), 'T'); p.hline(X + Q(1), X + Q(14), Y + Q(1), 'U'); }
    // the charter halls' floor: loose leaves the expedition dropped, and a trail of them to the stair down
    for (let k = 0; k < 26; k++) { const x = OLD + 1 + h2(k, 11) % (CE_TW - OLD - 2), y = 1 + h2(11, k) % (CE_TH - 2); if (at(x, y) !== 'o') continue;
      const X = x * T + h2(k, 3) % (T - 6), Y = y * T + h2(3, k) % (T - 5); p.rect(X, Y, Q(3), Q(2), k % 3 ? 'U' : 'w'); p.set(X + 1, Y + 1, 'u'); }
    for (let k = 0; k < 5; k++) { const X = (17 + k) * T + Q(4) + (k % 2) * Q(5), Y = (CE_TH - 4) * T + Q(5) + k * Q(4); if (at(Math.floor(X / T), Math.floor(Y / T)) === 'o') { p.rect(X, Y, Q(3), Q(2), 'U'); p.set(X, Y, 'w'); } }
    // the old wall: where the brick stops. A pale seam down its west face
    for (let y = 0; y < CE_TH; y++) if (at(OLD, y) === '#') p.vline(OLD * T, y * T, y * T + T - 1, 'T');
    // Crewe's desk, a lamp on it, and his ink-case
    { const [dx, dy] = CE_DESK, X = dx * T - Q(4), Y = dy * T;
      p.rect(X - Q(6), Y + Q(3), Q(18), Q(9), 'q'); p.hline(X - Q(6), X + Q(11), Y + Q(3), 'S'); p.rect(X - Q(3), Y + Q(4), Q(6), Q(3), 'w'); p.rect(X + Q(4), Y + Q(5), Q(2), Q(2), 'K');
      K.lantern(p, X + Q(6), Y - Q(2)); K.warmPool(p, X + Q(2), Y + Q(6), Q(18), 0.5); }
    K.warmPool(p, Q(9), CE_DESK[1] * T + T / 2, Q(16), 0.4); // the stair-light from the palace
    K.vignette(p, Q(24));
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
      Qd.rect(0, 0, T, T, 'K'); Qd.rect(2, T - Q(5), T - 4, Q(4), 'u'); Qd.hline(0, T - 1, 0, 'T'); Qd.rect(1, 1, Q(4), Q(3), 't'); Qd.rect(T - Q(5), 2, Q(4), Q(3), 't');
      Qd.draw(c, X, Y);
    }
  }
  const [dx, dy] = CE_DESK;
  return { T, W, H, draw, ambience: { wind: 0, lights: [{ x: dx * T - Q(4) + Q(6) + 2, y: dy * T - Q(4), r: Q(14), c: 'E', flicker: 0.3 }] }, focus: [0, CE_DESK[1] * T - 112] };
}
