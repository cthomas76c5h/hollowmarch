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
  blue: [[1, 4], [2, 3], [2, 5], [3, 4], [1, 2], [1, 6], [3, 2], [3, 6]], // a checkerboard: nobody hidden behind anybody
  red: [[12, 4], [7, 2], [7, 6], [10, 4]], // the warden before the great wick; a keeper at each alcove, and one in the hall
};
export const KEEP = { blue: [1, 4], red: [12, 4] };

// The descent (DIRECTION.md, fourteenth pass: the city as an expedition). Below the wick-room the stair goes on down,
// through the city's own works, to the foot of the well. Each chamber is a battle on the same kind of ground, and the
// company carries its wounds from one to the next (game.js DEEP). Same 15×9 grid, same painter.
//   ~ the city's water, black and still   = a bronze walkway over it   s silt, where a channel has been drained
export const LEVELS = {
  wick: { id: 'wick', rows, wicks: WICKS, niches: [[5, 2], [5, 6], [12, 3], [12, 5]], marks: [[7, 0], [7, 8]] },
  // the cistern: the water the iron wheel moves (rooms.js), in two channels under the plaza. One walkway over the far
  // channel; the valve at the south end drains it, and opens the whole east bank, both ways.
  cistern: { id: 'cistern', rows: [
    '###############',
    '#ooo~ooooo~ooo#',
    '#ooo~o#o#o~ooo#',
    '#ooo=ooooo=ooo#',
    '#ooo~ooooo~ooo#',
    '#ooo=ooooo~ooo#',
    '#ooo~o#o#o~ooo#',
    '#ooo~ooooo~ooo#',
    '###############',
  ], wicks: [], niches: [[6, 2], [8, 2], [6, 6], [8, 6]], marks: [[7, 0]], valve: [7, 7], drain: [[10, 1], [10, 2], [10, 4], [10, 5], [10, 6], [10, 7]],
    deploy: { blue: [[1, 4], [2, 3], [2, 5], [3, 4], [1, 2], [1, 6], [3, 2], [3, 6]], red: [[12, 4], [12, 2], [12, 6], [7, 3], [13, 2]] },
    keep: { blue: [1, 4], red: [13, 4] }, down: [13, 4] }, // the keep is the stair down
  // the well-foot: the bottom of the well under the plaza, a round room, daylight a very long way up. On a ledge at the
  // east end, a clay lamp older than the city.
  wellfoot: { id: 'wellfoot', rows: [
    '###############',
    '####ooooooo####',
    '##ooooo#ooooo##',
    '#oooo#ooo#oooo#',
    '#ooooooooooooo#',
    '#oooo#ooo#oooo#',
    '##ooooo#ooooo##',
    '####ooooooo####',
    '###############',
  ], wicks: [], niches: [[5, 3], [9, 3], [5, 5], [9, 5]], marks: [[7, 2], [7, 6]], lamp: [13, 4], shaft: [7, 4],
    deploy: { blue: [[1, 4], [2, 3], [2, 5], [3, 4], [3, 2], [3, 6], [4, 3], [4, 5]], red: [[12, 4], [10, 2], [10, 6], [7, 3], [7, 5]] },
    keep: { blue: [1, 4], red: [12, 4] } },
};
const atOf = (R) => (x, y) => (x < 0 || y < 0 || x >= 15 || y >= 9 ? '#' : R[y][x]);
const at = atOf(rows);
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;

function paint(L = LEVELS.wick) {
  const p = new Pix(320, 180), at = atOf(L.rows);
  // the mountain: raw rock round the room, darker the further from it
  // as broken stones (irregular cells, each lit along its top and shadowed along its foot), not per-pixel noise,
  // which reads as static; darker the further from the room, until the lamplight gives out
  const CW = 22, CH = 15, seed = (i, j) => { const h = h2(i * 7 + 3, j * 13 + 5); return [i * CW + (h % CW), j * CH + ((h >> 4) % CH)]; };
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const ci = Math.floor(x / CW), cj = Math.floor(y / CH);
    let d1 = 1e9, d2 = 1e9, sy = 0;
    for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) {
      const [sx, s2] = seed(i, j), d = Math.hypot(x - sx, (y - s2) * 1.3);
      if (d < d1) { d2 = d1; d1 = d; sy = s2; } else if (d < d2) d2 = d;
    }
    const dark = Math.max(0, Math.hypot((x - 160) / 1.6, y - 90) - 70);
    const edge = d2 - d1 < 1.6, top = y < sy - 3 && d2 - d1 < 4;
    p.set(x, y, dark > 46 ? (edge ? 'K' : (x + y) % 2 && dark < 54 ? 'k' : 'K') : edge ? 'K' : top ? 'I' : d2 - d1 < 3 && y > sy ? 'K' : 'k');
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
    if (c === '~' || c === '=') { // the city's water, black and still, the stone lip round it; a bronze walkway over it
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const gx = X + i, gy = Y + j, ripple = (gy + Math.round(Math.sin(gx / 5) * 1.5)) % 7 === 0 && Math.sin(gx / 3 + gy) > 0.2; p.set(gx, gy, ripple ? 'k' : 'K'); } // still black water, the faintest ripple lines
      if (at(x - 1, y) !== '~' && at(x - 1, y) !== '=') p.vline(X, Y, Y + T - 1, 'i');
      if (at(x + 1, y) !== '~' && at(x + 1, y) !== '=') p.vline(X + T - 1, Y, Y + T - 1, 'i');
      if (c === '=') { p.rect(X - 1, Y + 3, T + 2, 10, 'n'); p.hline(X - 1, X + T, Y + 3, 'N'); p.hline(X - 1, X + T, Y + 12, 'K'); for (let i = 1; i < T; i += 5) p.vline(X + i, Y + 4, Y + 11, 'K'); }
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
  for (const [x, y] of L.niches) { const X = px(x), Y = py(y); p.rect(X + 4, Y + 4, 8, 6, 'K'); p.hline(X + 4, X + 11, Y + 3, 'i'); }
  // the wicks' plinths: bronze lamps on stone, each in its alcove
  for (const [x, y] of L.wicks) {
    const X = px(x), Y = py(y), big = x === 13;
    p.rect(X + 3, Y + 10, 10, 5, 'x'); p.hline(X + 3, X + 12, Y + 10, 'v'); p.hline(X + 3, X + 12, Y + 14, 'K');
    p.vline(X + 7, Y + (big ? -2 : 2), Y + 10, 'n'); p.vline(X + 8, Y + (big ? -2 : 2), Y + 10, 'N');
    p.rect(X + 4, Y + (big ? -7 : -2), 8, big ? 7 : 5, 'K'); p.hline(X + 3, X + 12, Y + (big ? -8 : -3), 'N');
  }
  // the keepers' alcove marks: a lamp cut over each, like the one over the lamp-house door
  for (const [x, y] of L.marks) { const X = px(x), Y = py(y) + 4; p.ellipse(X + 8, Y + 3, 2, 3, 'y'); p.set(X + 8, Y + 1, 'Y'); }
  // the cistern's valve: a bronze wheel on a post at the south end, like the iron wheel in the plaza above
  if (L.valve) { const X = px(L.valve[0]), Y = py(L.valve[1]); p.vline(X + 8, Y + 4, Y + 14, 'n'); p.ellipse(X + 8, Y + 4, 4, 4, 'N'); p.ellipse(X + 8, Y + 4, 2, 2, 'K'); p.set(X + 8, Y + 4, 'y'); p.hline(X + 4, X + 12, Y + 4, 'n'); p.vline(X + 8, Y, Y + 8, 'n'); }
  // the stair on down, in the east wall: the way on (the cistern's keep)
  if (L.down) { const X = px(L.down[0] + 1), Y = py(L.down[1]); p.rect(X, Y - 4, 14, 24, 'K'); for (let k = 0; k < 4; k++) { p.hline(X + 1, X + 12 - k * 2, Y + 2 + k * 5, 'i'); p.hline(X + 1, X + 12 - k * 2, Y + 3 + k * 5, 'I'); } }
  // the well-foot: the hollows worn round the ledge, and the ledge itself at the east end
  if (L.shaft) {
    const cx = px(L.shaft[0]) + 8, cy = py(L.shaft[1]) + 8;
    for (let a = 0; a < 18; a++) { const t = (a / 18) * Math.PI * 2, X = Math.round(cx + Math.cos(t) * 44), Y = Math.round(cy + Math.sin(t) * 30); if (at(Math.floor((X - OX) / T), Math.floor((Y - OY) / T)) === 'o') { p.ellipse(X, Y, 2, 1, 'K'); p.set(X, Y - 1, 'i'); } }
  }
  if (L.lamp) { const X = px(L.lamp[0]), Y = py(L.lamp[1]); p.rect(X + 1, Y + 8, 14, 7, 'I'); p.hline(X + 1, X + 14, Y + 8, 'i'); p.hline(X + 1, X + 14, Y + 14, 'K'); for (let k = 0; k < 4; k++) p.ellipse(X + 3 + k * 3, Y + 12, 1, 1, 'K'); }
  return p;
}

const bases = {};
/** B: the battle; a wick is lit once its visit is gone (engine.js: kindle) */
/** L: which chamber of the descent (LEVELS) */
export function drawLamphouse(c, now, B, L = LEVELS.wick) {
  if (!bases[L.id]) { const p = paint(L), cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; p.draw(cv.getContext('2d')); bases[L.id] = cv; }
  c.drawImage(bases[L.id], 0, 0);
  const WICKS = L.wicks;
  if (L.shaft) { // daylight, from very far up the well: a pale column on the floor, breathing as clouds cross the plaza
    const X = px(L.shaft[0]) + 8, Y = py(L.shaft[1]) + 8, r = 26 + Math.sin(now / 2300) * 3;
    const g = c.createRadialGradient(X, Y, 2, X, Y, r); g.addColorStop(0, 'rgba(214,232,240,0.30)'); g.addColorStop(1, 'rgba(214,232,240,0)');
    c.fillStyle = g; c.fillRect(X - r, Y - r, r * 2, r * 2);
  }
  if (L.lamp && B && B.visits && B.visits[L.lamp[1] * B.M.w + L.lamp[0]]) { // the clay lamp on its ledge, still burning after everything
    const X = px(L.lamp[0]) + 8, Y = py(L.lamp[1]) + 6, r = 22 + Math.sin(now / 260) * 2;
    const g = c.createRadialGradient(X, Y, 1, X, Y, r); g.addColorStop(0, 'rgba(248,200,120,0.38)'); g.addColorStop(1, 'rgba(248,200,120,0)');
    c.fillStyle = g; c.fillRect(X - r, Y - r, r * 2, r * 2);
    const q0 = new Pix(320, 180); q0.rect(X - 3, Y + 1, 6, 3, 'r'); q0.hline(X - 3, X + 2, Y + 1, 'R'); q0.ellipse(X + 1, Y - 1, 1, 2, 'E'); q0.set(X + 1, Y - 3 - (Math.floor(now / 140) % 2), 'F'); q0.draw(c, 0, 0);
  }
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
  if (B && L.drain) for (const [x, y] of L.drain) if (B.M.t[y * B.M.w + x] === 's') { // the channel drained: wet silt, a trickle down the middle
    const X = px(x), Y = py(y);
    for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const h = h2(X + i, Y + j); q.set(X + i, Y + j, i === 7 + ((j >> 2) % 2) ? ((now / 200 + j) | 0) % 4 ? 'k' : 'i' : h % 13 === 0 ? 'K' : h % 3 ? 'I' : 'k'); }
  }
  WICKS.forEach(([x, y], k) => {
    const X = px(x), Y = py(y), big = x === 13, top = Y + (big ? -6 : -1);
    if (lit[k] && B) { const g = (f + k) % 3; q.rect(X + 5, top, 6, big ? 5 : 3, 'F'); q.ellipse(X + 8, top + 1, 1, 2 + (g === 1 ? 1 : 0), 'E'); q.set(X + 8, top - 1 - g, 'W'); }
    else if (Math.floor(now / 900 + k) % 5 === 0) q.set(X + 6, top + 1, 'i'); // cold glass, catching nothing much
  });
  // dust in the dark, drifting; and once something is lit, motes in its light
  for (let k = 0; k < 14; k++) { const t = now / 9000 + k * 0.37, x = (OX + ((k * 53 + now / 70) % 240)) | 0, y = (OY + 10 + ((k * 37) % 120) + Math.sin(t * 6) * 6) | 0; if ((k + (now / 400 | 0)) % 3) q.set(x, y, anyLit && k % 2 ? 'F' : 'i'); }
  q.draw(c, 0, 0);
}
