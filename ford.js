// The Twin Fords of Hollowmarch, painted: the Chapter 1 battlefield, and the place where the march meets the road south.
// Afternoon light. The river Hollow runs down the middle; an imperial stone bridge (squared stone) and a timber
// footbridge the march built itself cross it; two fords between them. Smoke rises from the mill on the east bank.
// The rules grid is the engine's 'ford' map (14×10); the picture is 320×180 with the grid set in it at (48, 10),
// and the painted country around the grid frames it.
const HM = window.HM;
const { Pix, SHADE, LIGHT } = HM;

export const OX = 48, OY = 10;
/** the two cottages on the east bank with people in them (fields.js, the fords' second problem) */
export const COTTAGES = [[8, 0], [9, 9]];
const T = 16;
export const rows = [
  '..f..h~~v.f...', '.F..ff~~.h....', '....f.==..ff..', '..h...ss....h.', '.f..f.~~.f.F..',
  '..F.f.~~.f..f.', '.h....ss...h..', '..ff..==.f....', '....h.~~ff..F.', '...f..~~hv.f..',
];
const at = (x, y) => (x < 0 || y < 0 || x >= 14 || y >= 10 ? null : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;

function paint() {
  const p = new Pix(320, 180);
  // ---- meadow: one quiet plane, with sunlit and shaded drifts laid in broad shapes
  p.rect(0, 0, 320, 180, 'G');
  for (const [x, y, rx, ry] of [[70, 40, 30, 10], [100, 120, 26, 8], [230, 60, 28, 9], [250, 150, 34, 9], [30, 160, 30, 8], [205, 110, 18, 6]]) p.ellipse(x, y, rx, ry, 'H');
  for (const [x, y, rx, ry] of [[20, 30, 24, 12], [300, 40, 22, 14], [290, 120, 20, 10], [40, 100, 18, 8]]) p.ellipse(x, y, rx, ry, 'g');
  // ---- the river Hollow, wider than its tiles at the top and bottom of the picture, held to them in the playable rows
  const rx0 = px(6), rx1 = px(8);
  const bank = (y) => [rx0 + 2 + Math.round(Math.sin(y / 17) * 1.5), rx1 - 3 + Math.round(Math.sin(y / 23 + 1) * 1.5)];
  for (let y = 0; y < 180; y++) {
    const [a, b] = bank(y);
    p.hline(a - 3, a - 1, y, 'V'); p.hline(b + 1, b + 3, y, 'v'); // sandy lip, lit on the west bank
    p.hline(a, b, y, 'T'); p.hline(a + 4, b - 4, y, 't'); p.hline(a + 10, b - 10, y, 'u');
    p.set(a, y, 'U'); p.set(b, y, 'U');
  }
  // sky in the water and the current: long strokes placed one by one
  for (const [x, y, l, c] of [[152, 20, 8, 'L'], [158, 48, 6, 'U'], [150, 84, 10, 'L'], [162, 126, 7, 'U'], [154, 150, 9, 'L'], [160, 170, 6, 'U'], [149, 112, 4, 'U']]) p.hline(x, x + l, y, c);
  // ---- the fords: gravel shallows, stepping stones, the current breaking white over them
  for (const fy of [3, 6]) {
    const Y = py(fy);
    for (let yy = Y + 1; yy < Y + 15; yy++) { const [a, b] = bank(yy); p.hline(a, b, yy, yy < Y + 3 || yy > Y + 12 ? 'T' : 'U'); }
    for (let yy = Y + 4; yy < Y + 12; yy += 2) for (let xx = rx0 + 3 + (yy % 4); xx < rx1 - 3; xx += 4) p.set(xx, yy, 'G'); // gravel under the shallows
    for (let i = 0; i < 6; i++) { const X = rx0 + 3 + i * 5, yy = Y + 7 + (i % 2); p.ellipse(X, yy, 2, 1, 'v'); p.hline(X - 1, X + 1, yy - 1, 'V'); p.set(X + 2, yy + 2, 'w'); p.set(X + 3, yy + 2, 'w'); }
    for (let xx = rx0 + 2; xx < rx1 - 3; xx += 3) p.set(xx, Y + 13 + (xx % 2), 'w');
  }
  // ---- the imperial bridge (row 2): squared stone, plain joints (gold is the Well-Cities'; DIRECTION.md, the thirteenth pass), an arch over dark water. Older than the march.
  { const Y = py(2);
    p.rect(rx0 - 4, Y + 1, 40, 13, 'V'); p.hline(rx0 - 4, rx0 + 35, Y + 1, 'w'); p.hline(rx0 - 4, rx0 + 35, Y + 13, 'x');
    for (let i = 0; i < 40; i += 8) p.vline(rx0 - 4 + i, Y + 2, Y + 12, 'v');
    p.hline(rx0 - 4, rx0 + 35, Y + 7, 'v'); p.hline(rx0, rx0 + 31, Y + 2, 'w');
    p.rect(rx0 - 4, Y + 14, 40, 2, 'v'); p.rect(rx0 + 6, Y + 14, 20, 2, 'k'); p.hline(rx0 + 6, rx0 + 25, Y + 16, 'u');
    for (const xx of [rx0 - 5, rx0 + 35]) { p.rect(xx, Y - 3, 4, 6, 'V'); p.hline(xx, xx + 3, Y - 3, 'w'); p.set(xx + 1, Y - 4, 'w'); } // newel posts with stone caps
    // ivy has the downstream side
    for (const [x, y] of [[rx0 + 30, Y + 12], [rx0 + 33, Y + 13], [rx0 - 2, Y + 12]]) { p.rect(x, y, 3, 2, 'g'); p.set(x + 1, y + 2, 'h'); }
  }
  // ---- the footbridge (row 7): timber the march built itself, a plank missing
  { const Y = py(7);
    for (let x = rx0 - 3; x < rx0 + 35; x++) p.vline(x, Y + 3, Y + 12, (x >> 2) % 2 ? 'R' : 'S');
    for (let x = rx0 - 3; x < rx0 + 35; x += 4) p.vline(x, Y + 3, Y + 12, 'r');
    p.rect(rx0 + 14, Y + 3, 4, 10, 't'); p.hline(rx0 + 14, rx0 + 17, Y + 3, 'U'); // the missing plank
    p.hline(rx0 - 3, rx0 + 34, Y + 2, 's'); p.hline(rx0 - 3, rx0 + 34, Y + 13, 's'); p.hline(rx0 - 3, rx0 + 34, Y + 14, 'k');
    for (const x of [rx0, rx0 + 12, rx0 + 22, rx0 + 32]) { p.rect(x, Y + 14, 2, 4, 's'); p.hline(x - 1, x + 3, Y + 18, 'U'); }
  }
  // ---- roads: worn dirt lanes from each bank's fort to the crossings
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s++) { const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n; p.ellipse(Math.round(cx), Math.round(cy), w, Math.max(1, w - 2), 'v'); }
    }
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s += 3) { const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n; p.set(Math.round(cx) - 1, Math.round(cy) - 1, 'V'); }
    }
  };
  lane([[0, 100], [40, 96], [px(2) + 8, py(5) + 10], [px(4), py(3) + 10], [rx0 - 4, py(2) + 8]], 4);
  lane([[px(2) + 8, py(5) + 12], [px(4) + 6, py(7) + 8], [rx0 - 3, py(7) + 8]], 3);
  lane([[rx1 + 4, py(2) + 8], [px(10), py(3) + 6], [px(11) + 8, py(4) + 10], [px(13) + 8, py(5) + 2], [320, 82]], 4);
  lane([[rx1 + 3, py(7) + 8], [px(10) + 6, py(7) + 4], [px(11) + 8, py(4) + 12]], 3);
  lane([[px(12) + 8, py(8) + 12], [px(13), py(9) + 8], [320, 176]], 3);

  // ---- cast shadows go down before the raised things
  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };

  // ---- hills: one rolling rise each, a lit crown and a stone or two
  for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) if (at(x, y) === 'h') {
    const X = px(x), Y = py(y);
    shadow([[X + 4, Y + 14], [X + 22, Y + 12], [X + 24, Y + 18], [X + 6, Y + 19]]);
    p.ellipse(X + 8, Y + 10, 9, 6, 'g'); p.ellipse(X + 7, Y + 9, 8, 5, 'G'); p.ellipse(X + 5, Y + 7, 5, 2, 'H');
    p.ellipse(X + 11, Y + 11, 2, 1, 'v'); p.set(X + 10, Y + 10, 'V');
  }
  // ---- woods: two or three trees to a tile, crowns overlapping the tile above, every crown placed
  const tree = (X, Y, r, kind) => {
    shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
    p.rect(X, Y + r - 2, 2, 4, 's');
    if (kind === 'pine') { p.poly([[X + 1, Y - r - 4], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - 4], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
    p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
  };
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) if (at(x, y) === 'f') {
    const set = SPOTS[(x * 3 + y) % 3];
    set.forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % 4 === 0 ? 'pine' : 'oak'));
  }
  // the country around the grid: deep woods to the west, an orchard and fields to the east
  for (const [x, y, r] of [[8, 14, 7], [22, 8, 6], [10, 40, 8], [30, 30, 6], [14, 64, 7], [6, 124, 8], [24, 140, 6], [12, 166, 7], [34, 172, 6], [28, 58, 5]]) tree(x, y, r, 'oak');
  for (const [x, y] of [[292, 16], [306, 26], [280, 28], [300, 160], [286, 170]]) tree(x, y, 5, 'oak');
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const X = 276 + i * 10, Y = 104 + j * 8; p.rect(X, Y, 8, 2, 'Y'); p.hline(X, X + 7, Y + 2, 'y'); }

  // ---- forts: the march's watch post and keep on the west bank, Odo Brask's camp and the mill on the east
  const fort = (x, y, { flag, stone, burn } = {}) => {
    const X = px(x), Y = py(y);
    shadow([[X + 16, Y + 2], [X + 22, Y + 8], [X + 22, Y + 18], [X + 4, Y + 18]]);
    if (stone) { p.rect(X + 1, Y + 9, 14, 6, 'V'); p.hline(X + 1, X + 14, Y + 9, 'w'); p.hline(X + 1, X + 14, Y + 12, 'Y'); p.vline(X + 7, Y + 10, Y + 14, 'v'); } // an older base
    for (let i = 0; i < 14; i += 2) { p.vline(X + 1 + i, Y + (stone ? 2 : 4), Y + (stone ? 9 : 15), i % 4 ? 'R' : 'r'); p.set(X + 1 + i, Y + (stone ? 1 : 3), 'S'); } // palisade
    p.rect(X + 5, Y - 4, 6, 8, 'r'); p.poly([[X + 4, Y - 4], [X + 8, Y - 9], [X + 12, Y - 4]], 's'); p.set(X + 7, Y - 1, 'k'); p.set(X + 8, Y - 1, 'k'); // tower
    p.rect(X + 6, Y + 10, 4, 5, 'k');
    if (flag) { p.vline(X + 8, Y - 16, Y - 9, 'x'); p.rect(X + 9, Y - 16, 6, 4, flag); p.set(X + 15, Y - 14, flag); }
    if (burn) for (const [dx, dy] of [[2, 0], [11, 2]]) { p.ellipse(X + dx, Y + dy, 2, 3, 'D'); p.ellipse(X + dx, Y + dy - 1, 1, 2, 'E'); p.set(X + dx, Y + dy - 3, 'F'); }
  };
  fort(1, 1, { flag: 'T', stone: true });
  fort(2, 5, { flag: 'T' });
  fort(11, 4, { flag: 'l' }); // the Pennants' grey rag
  fort(12, 8, { flag: 'l', burn: true });
  // the mill on the east bank, burning: the smoke that started the day
  { const X = 286, Y = 58;
    shadow([[X + 18, Y], [X + 28, Y + 8], [X + 28, Y + 22], [X + 4, Y + 22]]);
    p.rect(X, Y + 6, 20, 14, 'V'); p.rect(X + 14, Y + 6, 6, 14, 'v'); p.poly([[X - 2, Y + 7], [X + 10, Y - 3], [X + 22, Y + 7]], 's');
    p.poly([[X + 4, Y + 4], [X + 8, Y], [X + 12, Y + 4]], 'k'); // the roof is open
    p.ellipse(X - 6, Y + 12, 7, 7, 'r'); p.ellipse(X - 6, Y + 12, 5, 5, 'G'); for (let a = 0; a < 8; a++) p.line(X - 6, Y + 12, X - 6 + Math.round(Math.cos(a * 0.785) * 7), Y + 12 + Math.round(Math.sin(a * 0.785) * 7), 's'); // the wheel
    p.rect(X + 6, Y + 13, 4, 7, 'k');
  }
  // ---- the mill's people: the miller's cottage up the east bank, the ferry-house down it (v on the grid). The Pennants
  // fire them from the fourth turn; the tactics screen draws who waves from the window, and what is left after.
  for (const [x, y] of COTTAGES) {
    const X = px(x), Y = py(y);
    shadow([[X + 14, Y + 6], [X + 19, Y + 10], [X + 19, Y + 16], [X + 3, Y + 16]]);
    p.rect(X + 2, Y + 7, 12, 8, 'V'); for (let i = X + 2; i < X + 14; i++) for (let j = Y + 7; j < Y + 15; j++) if ((j - Y) % 4 === 3 || (i + ((j - Y) >> 2) * 3) % 7 === 0) p.set(i, j, 'v');
    p.poly([[X, Y + 8], [X + 8, Y], [X + 16, Y + 8]], 'y'); for (let i = X + 2; i < X + 15; i += 3) p.line(X + 8, Y + 1, i, Y + 7, 'Y'); p.hline(X + 1, X + 15, Y + 8, 's');
    p.rect(X + 9, Y + 10, 3, 5, 'r'); p.set(X + 11, Y + 12, 'Y'); // the door, barred
    p.rect(X + 4, Y + 10, 3, 2, 'k'); // the window
  }
  // ---- the waystone: an imperial milestone, its numbers worn off, under a wisteria that has had it for a century
  { const X = 26, Y = 76;
    shadow([[X + 6, Y + 14], [X + 16, Y + 12], [X + 18, Y + 18], [X + 8, Y + 19]]);
    p.rect(X, Y, 7, 16, 'V'); p.rect(X + 5, Y, 2, 16, 'v'); p.hline(X, X + 6, Y, 'w'); p.hline(X + 1, X + 4, Y + 5, 'x'); p.hline(X + 1, X + 3, Y + 8, 'x'); p.hline(X, X + 6, Y + 11, 'Y');
    p.line(X - 4, Y - 18, X + 3, Y - 2, 's'); p.line(X - 3, Y - 18, X + 4, Y - 2, 'r');
    for (const [x, y, r] of [[X - 8, Y - 20, 6], [X + 2, Y - 22, 7], [X + 12, Y - 18, 5]]) { p.ellipse(x, y, r + 1, r - 1, 'h'); p.ellipse(x - 1, y - 1, r, r - 2, 'g'); }
    for (const [x, y, n] of [[X - 10, Y - 16, 10], [X - 5, Y - 15, 14], [X, Y - 16, 9], [X + 5, Y - 15, 13], [X + 10, Y - 14, 8], [X + 14, Y - 15, 7]]) for (let k = 0; k < n; k++) {
      const w = k < n * 0.4 ? 3 : k < n * 0.8 ? 2 : 1; p.hline(x - (w >> 1), x + w - 1 - (w >> 1), y + k, k < n * 0.3 ? 'a' : k < n * 0.75 ? 'A' : 'Z');
    }
  }
  // ---- wildflowers where the grass is long: clusters, not confetti
  for (const [x, y, c] of [[64, 152, 'w'], [68, 156, 'a'], [72, 150, 'w'], [116, 30, 'S'], [120, 34, 'w'], [212, 140, 'a'], [216, 144, 'w'], [208, 146, 'm'], [236, 24, 'w'], [240, 28, 'S'], [100, 76, 'a'], [96, 80, 'w']]) { p.set(x, y, c); p.set(x + 1, y, LIGHT[c]); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }
  // ---- the frame: the country outside the battle steps back a shade, with one dithered row at the edge
  const inGrid = (x, y) => x >= OX && x < OX + 224 && y >= OY && y < OY + 160;
  p.tint(SHADE, (x, y) => { if (inGrid(x, y)) return false; const d = Math.min(Math.abs(x - OX), Math.abs(x - (OX + 223)), Math.abs(y - OY), Math.abs(y - (OY + 159))); return d > 1 || (x + y) % 2 === 0; });
  return p;
}

let baseCv = null;
const PUFF = {};
export function drawFord(c, now) {
  if (!baseCv) { const p = paint(); baseCv = document.createElement('canvas'); baseCv.width = 320; baseCv.height = 180; p.draw(baseCv.getContext('2d')); }
  c.drawImage(baseCv, 0, 0);
  // the mill's smoke: separate puffs that rise, lean west on the wind, grow and thin out. Each puff is its own
  // little picture so it can fade on its own.
  const life = 4200, n = 7;
  for (let k = 0; k < n; k++) {
    const a = ((now + (k * life) / n) % life) / life; // 0 at the roof, 1 gone
    const r = Math.round(3 + a * 7), X = Math.round(294 - a * a * 40 + Math.sin(now / 600 + k * 2) * 1.5), Y = Math.round(54 - a * 50);
    const key = 'puff' + r;
    if (!PUFF[key]) {
      const q = new Pix(2 * r + 4, 2 * r + 4), o = r + 2;
      q.ellipse(o + 1, o + 1, r, Math.round(r * 0.8), 'l'); q.ellipse(o, o, r, Math.round(r * 0.8), 'L');
      q.ellipse(o - Math.round(r * 0.3), o - Math.round(r * 0.3), Math.max(1, Math.round(r * 0.5)), Math.max(1, Math.round(r * 0.35)), 'm');
      const cv = document.createElement('canvas'); cv.width = cv.height = 2 * r + 4; q.draw(cv.getContext('2d')); PUFF[key] = cv;
    }
    c.globalAlpha = Math.max(0, 0.85 * (1 - a * a)); c.drawImage(PUFF[key], X - r - 2, Y - r - 2);
  }
  c.globalAlpha = 1;
  const q = new Pix(320, 180);
  const f = Math.floor(now / 120) % 3;
  for (const [x, y] of [[292, 56], [298, 54], [304, 57]]) { q.ellipse(x, y + 1, 2, 3, 'D'); q.ellipse(x, y - f % 2, 1, 2 + (f === 1 ? 1 : 0), 'E'); q.set(x, y - 3 - f, 'F'); }
  q.draw(c, 0, 0);
}
