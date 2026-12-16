// The Square, expanded (rules/wide-square.js; docs/EXPANSION.md), painted natively at a tile pitch of T (20). The
// capital's hand (throne.js paintHub/paintSquare), recomposed on the bigger ground: night under the King's Star, the
// brightest thing in the sky; blue-grey cobbles worn paler where the city walks; the Regent's long dark palace with
// every window black and its lamps lit anyway, its gate standing open now and Veyr's violet hung on its front; the
// Rebellion of the East in relief, the Guard's memorial, a proclamation over an older one; the Rolls-house's lit
// shelves and the Starward chapel's star facing each other across the square; the market's carts still out; and in
// the middle the one stone older than the city, the gold-jointed well-head with its blue ring and its iron grille.
// The houses are roofs (only a flier goes up there) with their fronts to the street. Drawn for its tiles at this
// size, not scaled from the 16px picture.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH, WELL, GATE } from './rules/wide-square.js';
const HM = window.HM;
const { Pix } = HM;

export function makeSquareWide(T = 20) {
  const W = TW * T, H = TH * T, Q = (n) => Math.round(n * T / 16);
  const px = (x) => x * T, py = (y) => y * T;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? 'R' : rows[y][x]);
  const open = (c) => c === 'o' || c === 'r';
  const MID = px(GATE[0] + 1); // the square's middle, and the south street's
  const WX = px(WELL[0] + 1), WY = py(WELL[1]) + T / 2, RING = Q(44), SQUASH = 1.8; // the old paving round the well-head, seen a little from the south
  const STAR = [Math.round(W * 0.74), Q(8)];
  const LAMPS = [[px(GATE[0] - 1) - Q(4), py(3) + Q(10)], [px(GATE[0] + 2) + Q(2), py(3) + Q(10)]]; // either side of the gate
  const HOUSE_LAMPS = [[px(22) + Q(1), py(12) + Q(9)], [px(9) - Q(1), py(16) + Q(9)], [px(16) + Q(3), py(16) + Q(9)], [px(5) - Q(2), py(17) + Q(9)], [px(21) + Q(1), py(17) + Q(9)], [px(26) - Q(4), py(17) + Q(9)]];

  function paint() {
    const p = new Pix(W, H);
    // ---- the ground: cobbles everywhere the city walks, worn paler down the square's middle and along the street
    const wear = (X, Y) => {
      const ty = Y / T;
      let w = 0;
      if (ty >= 4 && ty < 13 || ty >= 16) w = Math.max(w, 1 - Math.min(1, Math.abs(X - MID) / Q(56))); // gate to south street
      if (ty >= 13 && ty < 16) w = Math.max(w, 1 - Math.min(1, Math.abs(Y - py(14) - T / 2) / Q(26))); // the street
      return w;
    };
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const c = at(Math.floor(X / T), Math.floor(Y / T));
      if (!open(c)) { p.set(X, Y, 'k'); continue; }
      const n = K.vnoise(X, Y, 12) * 0.6 + K.vnoise(X, Y, 4, 7) * 0.4, row = Math.floor(Y / 7);
      const joint = (Y % 7 === 0) || ((X + row * 5) % 11 === 0);
      // round the well-head, the old paving: flags laid in rings, a pale band at its edge (the Well-City under the city)
      const d = Math.hypot(X - WX, (Y - WY) * SQUASH);
      if (d < RING + Q(4)) {
        if (d > RING) { p.set(X, Y, (Math.floor(d) % 3 === 0) ? 'I' : K.ramp(X, Y, 0.62 + (n - 0.5) * 0.25, ['i', 'l', 'L'])); continue; }
        const a = Math.atan2(Y - WY, X - WX), ringJ = Math.floor(d) % Q(9) === 0, radJ = Math.abs(((a * Math.floor(d / Q(9) + 2) * 3 / Math.PI) % 1 + 1) % 1 - 0.5) > 0.47;
        p.set(X, Y, ringJ || radJ ? 'i' : K.ramp(X, Y, 0.5 + (n - 0.5) * 0.3, ['l', 'L', 'L']));
        continue;
      }
      // a gutter down each side of the square, and along the street's south kerb
      if ((Math.abs(X - px(5)) < 1 || Math.abs(X - px(21)) < 1) && Y > py(5) && Y < py(13)) { p.set(X, Y, 'I'); continue; }
      if (Y === py(16) - 2 && c === 'o') { p.set(X, Y, 'k'); continue; }
      // the approved study (Dec 16): grey-lilac setts, read first; the night is a grade (one step down), never a dark floor
      { const id = K.h2(Math.floor((X + row * 5) / 11), row) % 100; // one value per sett: flat, never speckled
        p.set(X, Y, joint ? 'i' : id < 22 + wear(X, Y) * 30 ? 'L' : id > 94 ? 'i' : 'l'); }
    }
    // the square's frame: a band of pale flags two tiles in from its edges; the Star inlaid round the old paving, gold
    { const x0 = px(6), x1 = px(20) - 1, y0 = py(6) + Q(8), y1 = py(12) + Q(8);
      for (let X = x0; X <= x1; X++) for (const Y of [y0, y1]) { p.set(X, Y, 'i'); p.set(X, Y + 1, 'V'); }
      for (let Y = y0; Y <= y1; Y++) for (const X of [x0, x1]) { p.set(X, Y, 'i'); p.set(X + 1, Y, 'V'); }
      for (let Y = WY - RING; Y <= WY + RING; Y++) for (let X = WX - RING - Q(8); X <= WX + RING + Q(8); X++) { const d = Math.hypot(X - WX, (Y - WY) * SQUASH); if (d > RING + Q(5) && d < RING + Q(6.2)) p.set(X, Y, 'y'); }
      const r = RING + Q(14), ry = r / SQUASH * 1.25;
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, Lr = k % 2 ? 0.55 : 1, w = k % 2 ? 0.2 : 0.14, tip = [WX + Math.sin(a) * r * Lr, WY - Math.cos(a) * ry * Lr];
        const side = (s) => [WX + Math.sin(a + s * Math.PI / 2) * r * w, WY - Math.cos(a + s * Math.PI / 2) * ry * w];
        p.poly([tip, side(1), [WX, WY]], 'Y'); p.poly([tip, side(-1), [WX, WY]], 'y'); } }
    // ---- the roofs: houses of two or three tiles a side, slate and old clay, a ridge across each, fronts to the street
    const houseOf = (x, y) => `${Math.floor((x + (Math.floor(y / 2) % 2) * 2) / 3)},${Math.floor(y / 2)}`;
    for (let y = 4; y < TH; y++) for (let x = 0; x < TW; x++) {
      if (at(x, y) !== 'R') continue;
      const id = houseOf(x, y), hy = Math.floor(y / 2) * 2, h = K.h2(id.length * 7 + x, y), clay = K.h2(Math.floor((x + (Math.floor(y / 2) % 2) * 2) / 3), Math.floor(y / 2)) % 4 !== 0; // red tile mostly, an old slate roof here and there
      const front = !(at(x, y + 1) === 'R' || at(x, y + 1) === '#'); // the street is below: this is the house's front
      const ROOF = clay ? ['s', 'r', 'r', 'R'] : ['k', 'I', 'i', 'l'];
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
        const X = px(x) + i, Y = py(y) + j;
        if (y === 4) { p.set(X, Y, 'k'); continue; } // the palace's lower front: painted with the palace
        if (front && j >= T - Q(9)) continue; // the house front, below
        const v = (Y - py(hy)) / (2 * T); // 0 at the back of the house, 1 at the eave
        const ridge = Math.abs(v - 0.45) < 0.03, sh = (Y % 3 === 0) || ((X + Math.floor(Y / 3) * 2) % 5 === 0 && Y % 3 === 1);
        let val = v < 0.45 ? 0.62 - v * 0.3 : 0.4 - (v - 0.45) * 0.4; // the far slope catches the Star; the near one is in shadow
        val += (K.vnoise(X, Y, 6, 3) - 0.5) * 0.18;
        p.set(X, Y, ridge ? (clay ? 'S' : 'L') : sh ? ROOF[0] : K.ramp(X, Y, val + 0.15, ROOF));
      }
      // the seam between neighbouring houses
      if (houseOf(x - 1, y) !== id && at(x - 1, y) === 'R') p.vline(px(x), py(y) + (y === 4 ? T : 0), py(y) + T - 1 - (front ? Q(9) : 0), 'K');
      if (houseOf(x, y - 1) !== id && at(x, y - 1) === 'R' && y !== 5) p.hline(px(x), px(x) + T - 1, py(y), 'K');
      // a chimney on some
      if (!front && h % 7 === 0) { const X = px(x) + Q(4) + (h % 9), Y = py(y) + Q(2); p.rect(X, Y, Q(4), Q(6), 'I'); p.hline(X, X + Q(4) - 1, Y, 'l'); p.rect(X + 1, Y - 1, Q(4) - 2, 1, 'K'); }
      if (front) { // the house front: plaster or stone, a dark window or a lit one, a door now and then
        const Y0 = py(y) + T - Q(9), plaster = h % 2 === 0;
        p.hline(px(x), px(x) + T - 1, Y0 - 1, 'K'); // the eave's shadow line
        for (let j = 0; j < Q(9); j++) for (let i = 0; i < T; i++) { const X = px(x) + i, Y = Y0 + j; p.set(X, Y, (Y - Y0) % 4 === 3 && !plaster ? 'i' : plaster ? 'v' : K.ramp(X, Y, 0.55 + (K.vnoise(X, Y, 5, 9) - 0.5) * 0.3, ['i', 'l', 'L'])); }
        if (plaster) { p.hline(px(x), px(x) + T - 1, Y0, 'Q'); p.hline(px(x), px(x) + T - 1, Y0 + Q(9) - 1, 'Q'); for (const X of [px(x) + 1, px(x) + T / 2, px(x) + T - 2]) p.vline(X, Y0, Y0 + Q(9) - 1, 'Q'); p.line(px(x) + 1, Y0 + Q(9) - 1, px(x) + T / 2, Y0, 'Q'); } // half-timbered
        if (houseOf(x - 1, y) !== id) p.vline(px(x), Y0, Y0 + Q(9) - 1, 'K');
        const kind = h % 5, wx = px(x) + Q(4) + (h % 3) * 2;
        if (kind === 0) { p.rect(wx, Y0 + Q(2), Q(4), Q(7), 'K'); p.rect(wx + 1, Y0 + Q(2) + 1, Q(4) - 2, Q(7) - 1, 'k'); } // a door
        else if (kind === 1) { p.rect(wx, Y0 + Q(2), Q(4), Q(3), 'y'); p.set(wx + 1, Y0 + Q(2) + 1, 'F'); K.warmPool(p, wx + Q(2), Y0 + Q(11), Q(6), 0.3); } // somebody's still up
        else { p.rect(wx, Y0 + Q(2), Q(4), Q(3), 'K'); p.hline(wx, wx + Q(4) - 1, Y0 + Q(2) - 1, plaster ? 'w' : 'L'); }
      }
      // a side wall where the house ends on the square or a lane: its gable end, in shadow
      if (open(at(x + 1, y)) && y > 4) p.rect(px(x) + T - Q(2), py(y), Q(2), T, 'K');
      if (open(at(x - 1, y)) && y > 4) p.rect(px(x), py(y), Q(1), T, 'I');
    }
    // ---- the sky: a strip of night over the palace roofs, and the King's Star in it, brighter than anything else
    const SKY = Q(20);
    for (let Y = 0; Y < SKY; Y++) for (let X = 0; X < W; X++) p.set(X, Y, K.ramp(X, Y, 0.15 + Y / (SKY * 3), ['K', 'Z', 'k']));
    for (let k = 0; k < 60; k++) p.set(K.h2(k, 1) * 7 % W, K.h2(1, k) % (SKY - 4), k % 3 ? 'l' : 'm');
    { const [sx, sy] = STAR; for (let r = 1; r < Q(11); r++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.set(sx + dx * r, sy + dy * r, r < Q(3) ? 'w' : r < Q(6) ? 'U' : 'T');
      for (const [dx, dy] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) for (let r = 1; r < Q(4); r++) p.set(sx + dx * r, sy + dy * r, r < 2 ? 'U' : 'T');
      p.set(sx, sy, 'W'); }
    // ---- the Regent's palace: a long dark front, two storeys, every window black and its lamps lit anyway
    const P0 = SKY, P1 = py(4); // the front, from the roofline to the terrace
    p.rect(0, P0, W, P1 - P0, 'I'); p.hline(0, W - 1, P0, 'l'); p.hline(0, W - 1, P0 + 1, 'L');
    for (let X = 0; X < W; X += Q(4)) p.vline(X, P0 + 2, P1 - 1, 'k');
    for (let X = Q(23); X < W - Q(4); X += Q(26)) { p.rect(X, P0 + 2, Q(5), P1 - P0 - 2, 'l'); p.vline(X, P0 + 2, P1 - 1, 'L'); p.vline(X + Q(5) - 1, P0 + 2, P1 - 1, 'i'); p.rect(X - 1, P0 + 2, Q(5) + 2, 2, 'm'); } // pale pilasters between the bays
    for (let X = 2; X < W; X += Q(3)) p.set(X, P0 - 1, 'k'); // the parapet's teeth
    for (let X = 0; X < W; X += Q(6)) p.rect(X, P0 - Q(3), Q(3), Q(3), 'I');
    const MIDLINE = P0 + Math.round((P1 - P0) * 0.48);
    p.hline(0, W - 1, MIDLINE, 'i'); p.hline(0, W - 1, MIDLINE + 1, 'k'); // the string course between the storeys
    const GX0 = px(GATE[0] - 1) - Q(4), GX1 = px(GATE[0] + 1) + Q(4) - 1; // the gate, a little wider than its two tiles
    for (const [Y0, h] of [[P0 + Q(5), Q(13)], [MIDLINE + Q(5), Q(12)]]) for (let X = Q(10); X < W - Q(8); X += Q(26)) {
      if (X + Q(8) > GX0 - Q(10) && X < GX1 + Q(10)) continue;
      p.rect(X, Y0, Q(8), h, 'K'); p.hline(X - 1, X + Q(8), Y0 - 1, 'l'); p.vline(X + Q(4), Y0, Y0 + h - 1, 'k'); p.hline(X, X + Q(8) - 1, Y0 + Math.round(h / 2), 'k');
    }
    // Veyr's violet, hung on the palace front for the night (the capital's road: "Veyr's violet on its walls now")
    for (const X of [px(4), px(8) + Q(4), px(17), px(22), px(27)]) {
      const veyr = X === px(8) + Q(4) || X === px(17); // Veyr's violet either side of the gate; the kingdom's blue and gold elsewhere
      const Y0 = P0 + Q(3), L = Q(40);
      p.hline(X - Q(1), X + Q(8), Y0 - 1, 'y'); p.set(X - Q(1), Y0 - 2, 'Y'); p.set(X + Q(8), Y0 - 2, 'Y');
      for (let j = 0; j < L; j++) for (let i = 0; i < Q(8); i++) { const tip = j > L - Q(5) && Math.abs(i - Q(4) + 0.5) < (j - (L - Q(5))) * 0.9; if (tip) continue; p.set(X + i, Y0 + j, veyr ? (i === 0 || i === Q(8) - 1 ? 'Z' : i < Q(3) ? 'a' : 'A') : (i === 0 ? 'b' : i === Q(8) - 1 ? 'k' : 'B')); }
      const dev = veyr ? 'm' : 'Y'; for (let r = 0; r < Q(3); r++) { p.set(X + Q(4) - r, Y0 + Q(12), dev); p.set(X + Q(4) + r - 1, Y0 + Q(12), dev); p.set(X + Q(4) - 1, Y0 + Q(12) - r, dev); p.set(X + Q(4) - 1, Y0 + Q(12) + r, dev); } // the device: Veyr's pale mark, or the kingdom's gold Star
    }
    // the gate, standing open: an arch, dark inside, a little of the hall's floor showing
    { p.rect(GX0 - Q(3), P0 + Q(9), GX1 - GX0 + Q(6) + 1, P1 - P0 - Q(9), 'i');
      for (let Y = P0 + Q(9); Y < P1; Y += Q(4)) { p.set(GX0 - Q(3), Y, 'k'); p.set(GX1 + Q(3), Y, 'k'); }
      const cx = (GX0 + GX1) / 2, rw = (GX1 - GX0) / 2, top = P0 + Q(16);
      for (let Y = top - rw * 0.55; Y < py(5); Y++) for (let X = GX0; X <= GX1; X++) { const d = Y < top ? ((X - cx) / rw) ** 2 + ((Y - top) / (rw * 0.55)) ** 2 : 0; if (d <= 1) p.set(X, Y, Y > py(4) + Q(6) ? K.ramp(X, Y, 0.1 + (Y - py(4)) / (T * 3), ['K', 'k', 'I']) : 'K'); }
      p.set(Math.round(cx), Math.round(top - rw * 0.55) - 1, 'Y'); p.set(Math.round(cx) - 1, Math.round(top - rw * 0.55) - 1, 'y'); // the keystone, gold
      for (const X of [GX0 + Q(2), GX1 - Q(2)]) { p.vline(X, py(4) - Q(2), py(4) + Q(10), 'I'); p.set(X, py(4) + Q(11), 'k'); } // the gate-leaves, swung back
    }
    for (const [X, Y] of LAMPS) K.lantern(p, X, Y);
    // a proclamation, pasted over an older one
    { const X = px(10) + Q(4), Y = MIDLINE + Q(6); p.rect(X, Y, Q(6), Q(8), 'v'); p.rect(X + 2, Y + Q(2), Q(4) - 1, 1, 'x'); p.rect(X + 2, Y + Q(4), Q(3), 1, 'x'); p.rect(X - 1, Y + Q(7), Q(3), Q(2), 'x'); }
    // the Rebellion of the East, in relief: two figures at a table, hands clasped (capital.js 'relief'; docs/HISTORY.md)
    { const X = px(5) + Q(6), Y = MIDLINE + Q(3), w = Q(28), h = Q(15);
      p.rect(X, Y, w, h, 'i'); p.rect(X + 1, Y + 1, w - 2, h - 2, 'l');
      p.hline(X + Q(4), X + w - Q(5), Y + Q(10), 'I'); p.vline(X + Q(6), Y + Q(11), Y + h - 2, 'I'); p.vline(X + w - Q(7), Y + Q(11), Y + h - 2, 'I');
      for (const [ox, f] of [[Q(7), 1], [w - Q(9), -1]]) { const fx = X + ox; p.rect(fx - 1, Y + Q(3), Q(3), Q(3), 'I'); p.rect(fx - 1, Y + Q(6), Q(3), Q(4), 'I'); p.hline(fx + f * 2, fx + f * Q(4), Y + Q(7), 'I'); } }
    // the Guard's memorial: a column of names, and under the oldest, an older line (capital.js 'memorial')
    { const X = px(19) + Q(4), Y = P0 + Q(8), h = P1 - P0 - Q(10);
      p.rect(X, Y, Q(10), h, 'l'); p.rect(X - 1, Y + h - Q(2), Q(12), Q(2), 'i'); p.hline(X, X + Q(10) - 1, Y, 'L');
      for (let yy = Y + Q(3); yy < Y + h - Q(8); yy += 2) p.hline(X + Q(2), X + Q(8) - 1 - (K.h2(yy, X) % 3), yy, 'I');
      p.hline(X + 1, X + Q(9), Y + h - Q(5), 'k'); }
    // the terrace under the front (row 4: only a flier stands on it), and the ledge beside the gate
    for (let X = 0; X < W; X++) { if (X >= GX0 && X <= GX1) continue;
      for (let Y = py(4); Y < py(5); Y++) { const j = Y - py(4); p.set(X, Y, j < 2 ? (j ? 'L' : 'm') : j >= T - Q(3) ? 'K' : (Y % 5 === 0 || (X + Math.floor(Y / 5) * 4) % 13 === 0) ? 'I' : K.ramp(X, Y, 0.45 + (K.vnoise(X, Y, 7) - 0.5) * 0.3 - j * 0.015, ['I', 'i', 'l'])); } }
    // the palace steps: three broad treads down from the gate into the square
    { const X0 = px(GATE[0] - 2), X1 = px(GATE[0] + 4) - 1;
      for (let s = 0; s < 3; s++) { const Y = py(5) + s * Q(4), inset = (2 - s) * Q(6); p.hline(X0 + inset, X1 - inset, Y, 'L'); p.hline(X0 + inset, X1 - inset, Y + 1, 'l'); p.rect(X0 + inset, Y + 2, X1 - X0 - 2 * inset + 1, Q(4) - 2, 'i'); p.hline(X0 + inset, X1 - inset, Y + Q(4) - 1, 'k'); } }
    // ---- the Rolls-house (west) and the Starward chapel (east), facing each other across the square
    { // the Rolls-house: grey ashlar, its lit window full of shelves, its door on the square
      const X0 = px(0), X1 = px(4) - 1, Y0 = py(9) + Q(4), Y1 = py(13) - 1;
      p.rect(X0, Y0 - Q(6), X1 - X0 + 1, Q(6), 'k'); for (let X = X0; X <= X1; X += 3) p.vline(X, Y0 - Q(6), Y0 - 1, 'I'); p.hline(X0, X1, Y0 - Q(6), 'l'); // a slate roof's eave
      for (let Y = Y0; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) p.set(X, Y, (Y - Y0) % 5 === 4 || (X + Math.floor((Y - Y0) / 5) * 4) % 9 === 0 ? 'I' : 'i');
      p.vline(X1, Y0, Y1, 'K');
      const wx = X1 - Q(18), wy = Y0 + Q(10); p.rect(wx, wy, Q(12), Q(14), 'k'); p.rect(wx + 2, wy + 2, Q(12) - 4, Q(14) - 4, 'y'); for (let X = wx + 3; X < wx + Q(12) - 3; X += 2) p.vline(X, wy + 2, wy + Q(14) - 3, 'q'); p.hline(wx + 2, wx + Q(12) - 3, wy + Q(7), 'q');
      p.rect(X0 + Q(8), Y1 - Q(14), Q(8), Q(14), 'K'); p.rect(X0 + Q(9), Y1 - Q(13), Q(6), Q(13), 'k'); // the door
      K.warmPool(p, wx + Q(6), py(13) + Q(4), Q(16), 0.5);
    }
    { // the Starward chapel: paler stone, a star over its door
      const X0 = px(22), X1 = px(26) - 1, Y0 = py(9) + Q(4), Y1 = py(13) - 1;
      p.rect(X0, Y0 - Q(6), X1 - X0 + 1, Q(6), 'I'); p.hline(X0, X1, Y0 - Q(6), 'L');
      const gx = Math.round((X0 + X1) / 2); for (let k = 0; k < Q(10); k++) p.hline(gx - k, gx + k, Y0 - Q(16) + k, k === 0 ? 'm' : 'I'); // the gable
      for (let Y = Y0; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) p.set(X, Y, (Y - Y0) % 6 === 5 ? 'i' : K.ramp(X, Y, 0.5 + (K.vnoise(X, Y, 5) - 0.5) * 0.2, ['l', 'L']));
      p.vline(X0, Y0, Y1, 'K');
      p.rect(gx - Q(6), Y1 - Q(22), Q(12), Q(22), 'k'); p.rect(gx - Q(5), Y1 - Q(21), Q(10), Q(21), 'K'); // the door
      const sy = Y1 - Q(30); for (let r = 0; r < Q(6); r++) { p.set(gx + r, sy, 'Y'); p.set(gx - r, sy, 'Y'); p.set(gx, sy + r, 'Y'); p.set(gx, sy - r, 'Y'); } p.set(gx, sy, 'F');
      K.warmPool(p, gx, py(14), Q(16), 0.5);
    }
    // ---- the market's carts, their cloths thrown back, still out
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      if (at(x, y) !== 'r' || (y === WELL[1] && (x === WELL[0] || x === WELL[0] + 1))) continue;
      // a market stall: a trestle of goods under a striped awning (the approved study)
      const X = px(x), Y = py(y);
      K.shadowBlob(p, X + T / 2, Y + T - 1, T / 2, Q(3));
      p.rect(X + 1, Y + 8, T - 2, 10, 'Q'); p.hline(X + 1, X + T - 2, Y + 8, 'q');
      for (let k = 0; k < 4; k++) p.rect(X + 3 + k * 4, Y + 10, 3, 3, ['E', 'g', 'Y', 'S'][k]);
      for (let i = -1; i <= T; i++) p.vline(X + i, Y - 2, Y + 6, Math.floor((i + 1) / 3) % 2 ? 'V' : 'D');
      p.hline(X - 1, X + T, Y + 7, 'K');
    }
    // ---- autumn trees in the yards at the square's two north corners, over the house-ends (roofs: only a flier goes there)
    for (const [cx, cy] of [[px(4) - Q(3), py(5) + Q(4)], [px(22) + Q(3), py(5) + Q(4)]]) {
      K.shadowBlob(p, cx + 3, cy + 10, 13, 4); p.rect(cx - 1, cy, 3, 10, 'Q');
      for (let k = 0; k < 9; k++) p.ellipse(cx + K.h2(k, cx) % 19 - 9, cy - 11 + K.h2(cx, k) % 13, 5 + k % 3, 4 + k % 2, 'y');
      for (let k = 0; k < 7; k++) p.ellipse(cx + K.h2(k + 9, cx) % 15 - 8, cy - 13 + K.h2(cx, k + 9) % 12, 3 + k % 2, 3, 'Y');
      for (let k = 0; k < 5; k++) p.ellipse(cx + K.h2(k + 19, cx) % 10 - 8, cy - 14 + K.h2(cx, k + 19) % 8, 2, 2, 'F');
      p.ellipse(cx + 3, cy, 4, 2, 'E'); }
    // ---- the well-head: the only stone in the square older than the city. Gold joints, a blue ring, an iron grille
    { const cx = px(WELL[0] + 1), cy = py(WELL[1]) + T / 2, rx = Q(19), ry = Q(11);
      for (let Y = cy - ry - 3; Y <= cy + ry + 3; Y++) for (let X = cx - rx - 3; X <= cx + rx + 3; X++) { const d = Math.hypot((X - cx) / rx, (Y - cy) / ry); if (d < 1 && d > 0.84) p.set(X, Y, d > 0.92 ? 'B' : 'b'); }
      const X0 = cx - Q(14), Y0 = cy - Q(7), w = Q(28), h = Q(14);
      p.rect(X0, Y0, w, h, 'L'); for (let X = X0; X < X0 + w; X += Q(7)) p.vline(X, Y0, Y0 + h - 1, 'Y'); p.hline(X0, X0 + w - 1, Y0 + Q(6), 'y'); p.hline(X0, X0 + w - 1, Y0 + h, 'k');
      p.rect(X0 + Q(3), Y0 + Q(2), w - Q(6), h - Q(5), 'K'); for (let X = X0 + Q(4); X < X0 + w - Q(3); X += Q(3)) p.vline(X, Y0 + Q(2), Y0 + h - Q(4), 'I'); p.hline(X0 + Q(3), X0 + w - Q(4), Y0 + Q(6), 'I');
      for (let k = 0; k < 7; k++) p.set(X0 + Q(6) + k * Q(3), Y0 + Q(4) + (k % 2) * 2, 'U'); // the Star's light, down in the dark under the grille
    }
    // ---- lamps on the house fronts at the street's corners and the plaza
    for (const [X, Y] of HOUSE_LAMPS) { p.hline(X, X + Q(3), Y - Q(4), 'I'); p.set(X + Q(3), Y - Q(3), 'k'); p.rect(X + Q(2), Y - Q(2), Q(2), Q(3), 'k'); p.set(X + Q(2) + 1, Y - Q(1), 'F'); K.warmPool(p, X + Q(3), Y + Q(8), Q(11), 0.45); }
    // the south street, out of the picture: going down into the dark the company came up from
    for (let Y = py(20); Y < H; Y++) for (let X = px(12); X < px(14); X++) if (K.dither(X, Y, (Y - py(20)) / (H - py(20)) * 0.8)) p.set(X, Y, p.get(X, Y) === 'k' ? 'K' : 'k');
    K.vignette(p, Q(22));
    return p;
  }

  let baseCv = null;
  function draw(c, now) {
    if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = W; baseCv.height = H; p.draw(baseCv.getContext('2d')); }
    c.drawImage(baseCv, 0, 0);
    const t = Math.floor(now / 600), q = new Pix(Q(24), Q(24)), [sx, sy] = STAR;
    if (t % 3 === 0) { for (const [dx, dy] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) for (let r = Q(4); r < Q(7); r++) q.set(Q(12) + dx * r, Q(12) + dy * r, 'T'); q.draw(c, sx - Q(12), sy - Q(12)); } // the Star, catching
    c.fillStyle = HM.P.F; for (const [X, Y] of [...LAMPS.map(([X, Y]) => [X + 2, Y - 1])]) if ((Math.floor(now / 220) + X) % 4) c.fillRect(X, Y, 1, 1); // the palace's lamps, flickering
  }
  const light = (X, Y, r) => ({ x: X, y: Y, r, c: 'E', flicker: 0.35 });
  return {
    T, W, H, draw,
    ambience: { wind: 1, lights: [...LAMPS.map(([X, Y]) => light(X + 2, Y, Q(14))), ...HOUSE_LAMPS.map(([X, Y]) => light(X + Q(3), Y, Q(12))), light(px(3), py(11), Q(16))] },
    focus: [MID - 200, py(10) - 112],
  };
}
