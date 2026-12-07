// The wick-room under the lamp-house in the city with no name (DIRECTION.md, the tenth pass: the Zelda slice's
// optional guardian). A low vaulted room cut in the mountain, gold-seamed flagstones gone dark, and three bronze lamps
// in alcoves: the wicks the whole city's lamps are lit from. The keepers stand among them. Light all three and they
// stand down; or break them. The stair from the lamp-house comes down in the west.
// The rules grid is 15×9, set in the middle of the screen; the rock round it is the mountain.
const HM = window.HM;
const { Pix } = HM;

export const OX = 40, OY = 18;
const T = 16;
export const rows = [
  '###############',
  '#oo###oTo###oo#',
  '#oooo#ooo#oooo#',
  '#ooooooooooo#o#',
  '#oooo#oooooooT#',
  '#ooooooooooo#o#',
  '#oooo#ooo#oooo#',
  '#oo###oTo###oo#',
  '###############',
];
/** the three wicks, north, south and the great one at the east end, behind the warden */
export const WICKS = [[7, 1], [7, 7], [13, 4]];
export const DEPLOY = {
  blue: [[1, 4], [1, 3], [1, 5], [2, 4], [2, 3], [2, 5], [1, 2], [1, 6]],
  red: [[12, 4], [7, 2], [7, 6], [10, 4]], // the warden before the great wick; a keeper at each alcove, and one in the hall
};
export const KEEP = { blue: [1, 4], red: [12, 4] };
const at = (x, y) => (x < 0 || y < 0 || x >= 15 || y >= 9 ? '#' : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;

function paint() {
  const p = new Pix(320, 180);
  // the mountain: raw rock round the room, darker the further from it
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const h = h2(x >> 1, y >> 1), d = Math.max(0, Math.hypot((x - 160) / 1.6, y - 90) - 70);
    p.set(x, y, d > 50 ? 'K' : h % 11 === 0 ? 'I' : h % 3 ? 'k' : 'K');
  }
  for (let y = 0; y < 9; y++) for (let x = 0; x < 15; x++) {
    const X = px(x), Y = py(y), c = at(x, y);
    if (c === '#') { // cut stone: block courses, the top face catching what light there is, verdigris weeping from the joints
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
        const rb = Math.floor((Y + j) / 5), off = (rb % 2) * 4, joint = (Y + j) % 5 === 0 || (X + i + off) % 8 === 0;
        p.set(X + i, Y + j, joint ? 'K' : h2(X + i, Y + j) % 13 === 0 ? 'I' : 'k');
      }
      if (at(x, y + 1) !== '#') { p.rect(X, Y + 11, T, 5, 'I'); p.hline(X, X + T - 1, Y + 11, 'i'); p.hline(X, X + T - 1, Y + 15, 'K'); // the face
        if (h2(x, y) % 3 === 0) { const k = 3 + (h2(y, x) % 9); p.vline(X + k, Y + 12, Y + 15, 'n'); p.set(X + k, Y + 15, 'N'); } }
      continue;
    }
    // the floor: the city's gold-seamed flagstones, in the dark
    for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
      const gx = X + i, gy = Y + j, rb = Math.floor(gy / 6), off = (rb % 2) * 5;
      const vj = (gx + off) % 10 === 0, hj = gy % 6 === 0;
      p.set(gx, gy, vj || hj ? (h2(gx >> 3, gy >> 2) % 5 ? 'k' : 'y') : h2(gx, gy) % 17 === 0 ? 'i' : 'I'); // the gold seams mostly gone dark
    }
  }
  // the stair from the lamp-house, coming down through the west wall
  { const X = px(0), Y = py(3); p.rect(X + 2, Y, 14, 48, 'K'); for (let k = 0; k < 6; k++) { p.hline(X + 3 + k, X + 15, Y + 4 + k * 7, 'i'); p.hline(X + 3 + k, X + 15, Y + 5 + k * 7, 'I'); } }
  // a lamp-niche over each pillar, empty
  for (const [x, y] of [[5, 2], [5, 6], [12, 3], [12, 5]]) { const X = px(x), Y = py(y); p.rect(X + 4, Y + 4, 8, 6, 'K'); p.hline(X + 4, X + 11, Y + 3, 'i'); }
  // the wicks' plinths: bronze lamps on stone, each in its alcove
  for (const [x, y] of WICKS) {
    const X = px(x), Y = py(y), big = x === 13;
    p.rect(X + 3, Y + 10, 10, 5, 'x'); p.hline(X + 3, X + 12, Y + 10, 'v'); p.hline(X + 3, X + 12, Y + 14, 'K');
    p.vline(X + 7, Y + (big ? -2 : 2), Y + 10, 'n'); p.vline(X + 8, Y + (big ? -2 : 2), Y + 10, 'N');
    p.rect(X + 4, Y + (big ? -7 : -2), 8, big ? 7 : 5, 'K'); p.hline(X + 3, X + 12, Y + (big ? -8 : -3), 'N');
  }
  // the keepers' alcove marks: a lamp cut over each, like the one over the lamp-house door
  for (const [x, y] of [[7, 0], [7, 8]]) { const X = px(x), Y = py(y) + (y ? 4 : 4); p.ellipse(X + 8, Y + 3, 2, 3, 'y'); p.set(X + 8, Y + 1, 'Y'); }
  return p;
}

let base = null;
/** B: the battle; a wick is lit once its visit is gone (engine.js: kindle) */
export function drawLamphouse(c, now, B) {
  if (!base) { const p = paint(); base = document.createElement('canvas'); base.width = 320; base.height = 180; p.draw(base.getContext('2d')); }
  c.drawImage(base, 0, 0);
  const lit = WICKS.map(([x, y]) => !B || !B.visits || !B.visits[y * B.M.w + x]);
  const anyLit = lit.some(Boolean);
  // the glow of each lit wick on the floor round it
  WICKS.forEach(([x, y], k) => {
    if (!lit[k] || !B) return;
    const X = px(x) + 8, Y = py(y) + (x === 13 ? -4 : 0), r = 40 + Math.sin(now / 300 + k) * 2;
    const g = c.createRadialGradient(X, Y, 2, X, Y, r); g.addColorStop(0, 'rgba(248,220,156,0.32)'); g.addColorStop(1, 'rgba(248,220,156,0)');
    c.fillStyle = g; c.fillRect(X - r, Y - r, r * 2, r * 2);
  });
  const q = new Pix(320, 180), f = Math.floor(now / 120) % 3;
  WICKS.forEach(([x, y], k) => {
    const X = px(x), Y = py(y), big = x === 13, top = Y + (big ? -6 : -1);
    if (lit[k] && B) { const g = (f + k) % 3; q.rect(X + 5, top, 6, big ? 5 : 3, 'F'); q.ellipse(X + 8, top + 1, 1, 2 + (g === 1 ? 1 : 0), 'E'); q.set(X + 8, top - 1 - g, 'W'); }
    else if (Math.floor(now / 900 + k) % 5 === 0) q.set(X + 6, top + 1, 'i'); // cold glass, catching nothing much
  });
  // dust in the dark, drifting; and once something is lit, motes in its light
  for (let k = 0; k < 14; k++) { const t = now / 9000 + k * 0.37, x = (OX + ((k * 53 + now / 70) % 240)) | 0, y = (OY + 10 + ((k * 37) % 120) + Math.sin(t * 6) * 6) | 0; if ((k + (now / 400 | 0)) % 3) q.set(x, y, anyLit && k % 2 ? 'F' : 'i'); }
  q.draw(c, 0, 0);
}
