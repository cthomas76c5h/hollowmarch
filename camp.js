// A Pennant camp by the road, painted: where the company runs into a roaming band of Grey Pennants.
// The road comes in from the west and crosses a brook on a timber bridge; the band has camped past it, in the stumps of
// an imperial waystation (pale ashlar, gold in the joints), round a cook fire, under its grey rag. Two fords cross the
// brook above and below the bridge. One picture, three lights: afternoon (the march and the vale), evening (the
// Greywater road) and the deep shade of the old forest, with more trees closing in around the edges.
// The rules grid is 20×11 tiles and fills the screen, set 2px down like Saltmere's.
const HM = window.HM;
const { Pix, SHADE, WARM } = HM;

export const OX = 0, OY = 2;
const T = 16;
export const rows = [
  '..ff....h...~...ff.h',
  '.fff........~..f..hh',
  '..f....f....s.......',
  '.......ff...~..r.r..',
  '...h........~.......',
  '------------=---....',
  '..f.....h...~..r....',
  '.ff.........~...f...',
  '..f...h.....s..ff..h',
  '.f..f.......~.....hh',
  'ff......f...~...f.hh',
];
const at = (x, y) => (x < 0 || y < 0 || x >= 20 || y >= 11 ? null : rows[y][x]);
const px = (x) => OX + x * T, py = (y) => OY + y * T;
const ss = (u) => u * u * (3 - 2 * u);

// the band's ground: where they stand when the company finds them, and where Hollowmarch comes in on the road
export const DEPLOY = {
  blue: [[1, 5], [2, 4], [2, 6], [1, 3], [1, 7], [3, 5], [0, 4], [0, 6], [3, 3], [3, 7], [0, 5]],
  red: [[16, 5], [15, 4], [17, 4], [15, 6], [17, 6], [16, 3], [18, 5], [16, 7]],
};
export const KEEP = { blue: [1, 5], red: [16, 5] };

// Evening: one step down every ramp (as at Greywater). The forest: the same, a little greener and deeper.
const EVENING = {
  G: 'g', H: 'G', g: 'h', h: 'I', T: 't', U: 'T', t: 'u', u: 'k', w: 'm', V: 'm', v: 'L', x: 'l', m: 'L', L: 'l', l: 'I',
  S: 'R', R: 'r', r: 's', Y: 'y', F: 'E', a: 'A', A: 'Z',
};
const DEEP = { ...EVENING, G: 'g', H: 'g', g: 'h', h: 'k', V: 'L', v: 'l', w: 'L', Y: 's', y: 's', L: 'I', l: 'k' };
const FIRE = [px(17) + 4, py(5) + 9];
const LIGHT_R = { day: 0, dusk: 30, deep: 34 };

/** a smooth 0..1 field over the tiles that match test (blends across tile edges, banks wander a little) */
function field(test) {
  const g = (x, y) => (test(at(Math.max(0, Math.min(19, x)), Math.max(0, Math.min(10, y)))) ? 1 : 0);
  return (X, Y) => {
    const fx = (X - OX + Math.sin(Y / 7) * 3) / T - 0.5, fy = (Y - OY) / T - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
    const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
}

function paint(mood) {
  const p = new Pix(320, 180);
  // ---------------------------------------------------------------- meadow, in broad drifts
  p.rect(0, 0, 320, 180, 'G');
  for (const [x, y, rx, ry] of [[70, 40, 30, 9], [110, 120, 26, 8], [40, 150, 24, 7], [240, 140, 30, 8], [250, 30, 22, 7], [160, 70, 12, 20]]) p.ellipse(x, y, rx, ry, 'H');
  for (const [x, y, rx, ry] of [[20, 20, 20, 10], [130, 170, 26, 9], [300, 90, 16, 26], [60, 100, 14, 6]]) p.ellipse(x, y, rx, ry, 'g');

  // ---------------------------------------------------------------- the brook: down the picture at column 12, fords above and below
  const wet = field((c) => c === '~' || c === 's' || c === '='), shallow = field((c) => c === 's');
  for (let y = 0; y < 180; y++) for (let x = px(10); x < px(15); x++) {
    const f = wet(x, y);
    if (f > 0.55) { const s = shallow(x, y) > 0.4; p.set(x, y, s ? (f > 0.8 ? 'U' : 'T') : f > 0.85 ? 't' : f > 0.68 ? 'T' : 'U'); }
    else if (f > 0.45) p.set(x, y, 'v'); // a muddy lip
  }
  for (const [x, y, l] of [[px(12) + 4, 10, 5], [px(12) + 2, 60, 4], [px(12) + 6, 100, 5], [px(12) + 3, 150, 6], [px(12) + 5, 172, 3]]) p.hline(x, x + l, y, 'L');
  for (const fy of [2, 8]) for (let i = 0; i < 5; i++) { const X = px(12) + 1 + i * 3 + (i % 2), Y = py(fy) + 4 + ((i * 5) % 9); p.ellipse(X, Y, 1, 1, 'v'); p.set(X - 1, Y - 1, 'V'); p.set(X + 2, Y + 1, 'w'); }

  // ---------------------------------------------------------------- the road, in from the west to the cook fire
  const lane = (pts, w) => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
      for (let s = 0; s <= n; s++) p.ellipse(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), w, Math.max(1, w - 2), 'v');
      for (let s = 0; s <= n; s += 3) p.set(Math.round(ax + ((bx - ax) * s) / n) - 1, Math.round(ay + ((by - ay) * s) / n) - 1, 'V');
    }
  };
  lane([[-6, py(5) + 10], [px(3), py(5) + 9], [px(6), py(5) + 6], [px(9), py(5) + 8], [px(11) + 8, py(5) + 8]], 4);
  lane([[px(13) + 8, py(5) + 8], [px(15), py(5) + 6], [px(16) + 8, py(5) + 9]], 3);
  lane([[px(16) + 8, py(5) + 9], [px(19) + 8, py(4) + 2], [330, py(3)]], 2); // and on east, a cart track
  lane([[px(13) + 4, py(2) + 8], [px(15) + 8, py(3) + 12], [px(16) + 6, py(5) + 2]], 2); // trodden down to the upper ford

  // ---------------------------------------------------------------- what stands up casts a shadow to the lower right
  const shadow = (pts) => { const q = new Pix(320, 180); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); };

  // the timber bridge: the road's planks over the brook, rails on both sides
  { const X0 = px(12) - 4, X1 = px(13) + 3, Y = py(5);
    shadow([[X0, Y + 13], [X1 + 2, Y + 13], [X1 + 4, Y + 17], [X0 + 2, Y + 17]]);
    for (let x = X0; x <= X1; x++) p.vline(x, Y + 3, Y + 12, (x >> 2) % 2 ? 'R' : 'S');
    for (let x = X0; x <= X1; x += 4) p.vline(x, Y + 3, Y + 12, 'r');
    p.hline(X0, X1, Y + 2, 's'); p.hline(X0, X1, Y + 13, 's'); p.hline(X0, X1, Y + 14, 'k');
    for (const x of [X0 + 1, X1 - 2]) { p.rect(x, Y + 14, 2, 3, 's'); p.hline(x - 1, x + 3, Y + 17, 'L'); }
  }

  // hills: one rolling rise each
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'h') {
    const X = px(x), Y = py(y);
    shadow([[X + 4, Y + 14], [X + 22, Y + 12], [X + 24, Y + 18], [X + 6, Y + 19]]);
    p.ellipse(X + 8, Y + 10, 9, 6, 'g'); p.ellipse(X + 7, Y + 9, 8, 5, 'G'); p.ellipse(X + 5, Y + 7, 5, 2, 'H'); p.ellipse(X + 11, Y + 11, 2, 1, 'v'); p.set(X + 10, Y + 10, 'V');
  }

  // the waystation: an imperial post the band uses for walls. Three stumps of it stand on the rubble tiles.
  for (const [x, y, hgt] of [[15, 3, 12], [17, 3, 7], [15, 6, 9]]) {
    const X = px(x) + 3, Y = py(y) + 14;
    shadow([[X + 9, Y - hgt], [X + 15, Y - hgt + 4], [X + 16, Y + 2], [X + 2, Y + 2]]);
    p.rect(X, Y - hgt, 10, hgt, 'V'); p.rect(X + 7, Y - hgt, 3, hgt, 'v'); p.hline(X, X + 9, Y - hgt, 'w');
    for (let k = Y - hgt + 4; k < Y; k += 4) p.hline(X, X + 9, k, (k >> 2) % 2 ? 'Y' : 'x'); // courses, gold in every other joint
    p.set(X + 2, Y - hgt - 1, 'V'); p.set(X + 3, Y - hgt - 1, 'w'); // the broken top
    for (const [dx, dy] of [[-4, 1], [12, 0], [-2, -2]]) { p.rect(X + dx, Y + dy, 3, 2, 'V'); p.set(X + dx + 2, Y + dy + 1, 'v'); } // fallen blocks
  }

  // woods: two or three trees to a tile, every crown placed
  const tree = (X, Y, r, kind) => {
    shadow([[X, Y + r], [X + r * 2 + 2, Y + r - 2], [X + r * 2 + 4, Y + r + 2], [X + 2, Y + r + 3]]);
    p.rect(X, Y + r - 2, 2, 4, 's');
    if (kind === 'pine') { p.poly([[X + 1, Y - r - 4], [X + r + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'h'); p.poly([[X + 1, Y - r - 4], [X + 1, Y + r - 1], [X - r + 1, Y + r - 1]], 'g'); return; }
    p.ellipse(X + 1, Y + 1, r, r - 1, 'h'); p.ellipse(X, Y, r, r - 1, 'g'); p.ellipse(X - 1, Y - 1, r - 2, r - 3, 'G'); p.set(X - 2, Y - 3, 'H'); p.set(X - 1, Y - 3, 'H');
  };
  const SPOTS = [[[4, 5, 6], [11, 9, 5], [5, 13, 4]], [[10, 4, 6], [4, 10, 5], [12, 13, 4]], [[7, 6, 7], [3, 13, 4], [13, 12, 4]]];
  // in the old forest the trees crowd the edges of the picture (on plain tiles nobody needs: the frame, not the play)
  if (mood === 'deep') for (const [X, Y, r] of [[6, 4, 6], [40, 2, 5], [92, 3, 6], [150, 2, 5], [196, 4, 6], [232, 2, 5], [300, 5, 6], [312, 40, 5], [310, 150, 6], [270, 172, 5], [210, 176, 6], [100, 176, 5], [60, 174, 6]]) tree(X, Y, r, (X >> 3) % 3 ? 'oak' : 'pine');
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) if (at(x, y) === 'f') SPOTS[(x * 3 + y) % 3].forEach(([dx, dy, r], k) => tree(px(x) + dx, py(y) + dy, r, (x + y + k) % (mood === 'deep' ? 2 : 4) === 0 ? 'pine' : 'oak'));

  // ---------------------------------------------------------------- the band's camp
  // tents: grey canvas, patched, pitched in the lee of the stumps
  const tent = (X, Y, w) => {
    shadow([[X + w, Y - 12], [X + w + 10, Y - 2], [X + w + 8, Y + 3], [X, Y + 3]]);
    p.poly([[X - w, Y + 2], [X, Y - 12], [X + w, Y + 2]], 'l'); p.poly([[X - w, Y + 2], [X, Y - 12], [X, Y + 2]], 'L');
    p.line(X, Y - 12, X, Y + 1, 'I'); p.poly([[X - 3, Y + 2], [X, Y - 5], [X + 3, Y + 2]], 'k'); // the open flap
    p.rect(X + 3, Y - 4, 3, 3, 'r'); // a patch of rust cloth
    p.set(X - 1, Y - 13, 's'); p.set(X, Y - 14, 's');
  };
  tent(px(16) + 6, py(4) + 6, 9);
  tent(px(18) + 6, py(6) + 10, 8);
  tent(px(14) + 10, py(7) + 12, 7);
  // the cook fire: a ring of stones and a pot on a tripod
  { const [X, Y] = FIRE;
    p.ellipse(X, Y + 2, 6, 3, 'k'); for (let a = 0; a < 8; a++) p.set(X + Math.round(Math.cos(a * 0.785) * 6), Y + 2 + Math.round(Math.sin(a * 0.785) * 3), 'L');
    p.line(X - 5, Y + 2, X, Y - 9, 's'); p.line(X + 5, Y + 2, X, Y - 9, 's'); p.vline(X, Y - 9, Y - 4, 'x'); p.rect(X - 2, Y - 4, 5, 3, 'I'); p.hline(X - 2, X + 2, Y - 4, 'i');
  }
  // the grey rag on its pole: Pennant colours, a strip torn off the fly
  { const X = px(18) + 10, Y = py(3) + 14;
    shadow([[X, Y], [X + 10, Y - 4], [X + 12, Y], [X + 2, Y + 2]]);
    p.vline(X, Y - 22, Y, 's'); p.vline(X + 1, Y - 22, Y, 'r');
    p.rect(X + 2, Y - 22, 9, 6, 'l'); p.rect(X + 2, Y - 22, 9, 2, 'L'); p.set(X + 11, Y - 20, 'l'); p.rect(X + 8, Y - 16, 3, 1, 'l');
  }
  // a cart with a broken wheel, and the crown-tax sacks it carried
  { const X = px(18) + 4, Y = py(8) + 8;
    shadow([[X + 14, Y - 6], [X + 20, Y], [X + 18, Y + 4], [X, Y + 4]]);
    p.rect(X, Y - 6, 14, 6, 'R'); p.hline(X, X + 13, Y - 6, 'S'); p.hline(X, X + 13, Y - 1, 'r');
    p.ellipse(X + 3, Y + 1, 3, 3, 's'); p.ellipse(X + 3, Y + 1, 1, 1, 'r'); p.line(X + 11, Y - 1, X + 14, Y + 3, 's');
    for (const [dx, c] of [[2, 'V'], [6, 'v'], [10, 'V']]) { p.ellipse(X + dx, Y - 8, 2, 2, c); p.set(X + dx, Y - 10, 'x'); }
    p.line(X + 14, Y - 3, X + 22, Y - 1, 's');
  }

  // wildflowers where the grass is long
  for (const [x, y, c] of [[52, 130, 'w'], [56, 134, 'a'], [60, 128, 'w'], [116, 30, 'S'], [120, 34, 'w'], [200, 140, 'a'], [204, 144, 'w'], [196, 146, 'm'], [96, 76, 'a'], [92, 80, 'w']]) { p.set(x, y, c); p.set(x, y + 1, 'g'); p.set(x + 2, y + 1, c); }

  // ---------------------------------------------------------------- the light
  const r = LIGHT_R[mood];
  if (r) {
    const inside = (x, y, k) => { const d = Math.hypot(x - FIRE[0], (y - FIRE[1]) * 1.2); return d < r - k || (d < r - k + 2 && (x + y) % 2 === 0); };
    p.tint(mood === 'deep' ? DEEP : EVENING, (x, y) => !inside(x, y, 2));
    p.tint(WARM, (x, y) => inside(x, y, 12));
  }
  return p;
}

const CACHE = {};
/** the camp in a given light: 'day', 'dusk' or 'deep' */
export function drawCamp(c, now, mood = 'day') {
  if (!CACHE[mood]) { const p = paint(mood), cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; p.draw(cv.getContext('2d')); CACHE[mood] = cv; }
  c.drawImage(CACHE[mood], 0, 0);
  const q = new Pix(320, 180), f = Math.floor(now / 120) % 3, [X, Y] = FIRE;
  // the fire under the pot, and the brook catching the light
  q.ellipse(X, Y + 1, 3, 2, 'D'); q.ellipse(X - 1 + (f % 2), Y - (f % 2), 1, 2 + (f === 1 ? 1 : 0), 'E'); q.set(X + (f === 2 ? 1 : 0), Y - 3, 'F');
  for (const [x, y, l, ph] of [[px(12) + 2, 30, 4, 0], [px(12) + 5, 80, 3, 2], [px(12) + 1, 128, 5, 1], [px(12) + 4, 164, 4, 3]]) if ((Math.floor(now / 600) + ph) % 4) q.hline(x, x + l, y, mood === 'day' ? 'w' : 'T');
  q.draw(c, 0, 0);
}
