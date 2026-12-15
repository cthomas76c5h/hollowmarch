// The architectural kit (docs/DIRECTION.md, eighth review: "a reusable architectural kit"): roofs, walls, doors,
// windows, steps, pillars, fences, and the human-scale things that say people live in a place. Every brush paints
// palette keys into an HM.Pix (art/pal.js) at the 20 px battlefield scale, in the fields' three-quarter view: a roof
// seen from above, the front wall below it facing the viewer (south), light from the upper right, shadows cast down
// and to the left in the palette's SHADE. Deterministic: a `seed` jitters each one, so no two buildings come out alike.
//
//   shadow(p, pts)                                         cast shadow: the ground under a polygon, one step darker
//   roof(p, X, Y, w, h, { kind, ridge, seed })             a pitched roof filling the rect. kind: 'slate' | 'shingle' |
//                                                          'tile' | 'thatch' | 'turf' | 'lead'; ridge: 'x' (runs left-right,
//                                                          slopes face north and south) or 'y' (runs up-down, gable to us)
//   wall(p, X, Y, w, h, { kind, seed })                    a front wall face. kind: 'stone' | 'ashlar' | 'timber' | 'plaster'
//   door(p, X, Y, { w, h, kind, paint })                   a door with its frame, (X, Y) its top-left. kind: 'plank' | 'arch'
//   casement(p, X, Y, { w, h, lit })                       a window, shuttered dark or lit warm
//   building(p, X, Y, w, h, { roof, ridge, wall, front,    a whole building on a footprint: shadow, roof, front wall,
//            door, windows, lit, chimney, seed })          door (0..1 along the front, or null), windows, a chimney
//   steps(p, X, Y, w, n, { tone })                         n treads going down toward the viewer
//   pillar(p, X, Y, h, { r, tone })                        a round pillar, base at (X, Y), lit on its right
//   fence(p, X0, Y0, X1, Y1, { kind, seed })               straight run (horizontal or vertical). 'wattle' | 'paling' | 'rail'
//   path(p, pts, w, { tone, seed })                        a worn footpath along a polyline, soft-edged
//   well(p, cx, cy, { roof })                              a stone well-head with a windlass (and a little roof)
//   bench(p, X, Y, w)                                      a plank bench on two legs
//   stall(p, X, Y, { w, awning, seed })                    a market stall: trestle, awning, goods
//   gardenBed(p, X, Y, w, h, { crop, seed })               a worked bed in rows: 'greens' | 'herbs' | 'flowers' | 'bare'
//   shed(p, X, Y, w, h, { seed })                          a lean-to shed of boards
//   woodpile(p, X, Y, w)                                   split logs stacked, ends to us
//   washingLine(p, X0, Y, X1, { seed })                    two posts, a line, linen hung on it
//   barrel(p, X, Y)  beehive(p, X, Y)  cart(p, X, Y, { seed })  sack(p, X, Y)  pot(p, X, Y)
//
// The outdoor road and the camp (the ninth review, Dec 15: the Twin Fords are the reference standard; consolidate):
//   lane(p, ax, ay, bx, by, w, { mask })                   one stretch of the Fords' cart road: worn dirt, two ruts, a crown
//   road(p, pts, w, { mask, wet, seed })                   the same road along a polyline; wet: rain standing in the ruts
//   tent(p, X, Y, w, { cloth, cast, seed })                a ridge tent, gable to us, guy-lines and pegs; (X, Y) foot middle
//   bedroll(p, X, Y, { cloth, seed })  crate(p, X, Y)  campfire(p, X, Y, { spit })  logSeat(p, X, Y, w)
const HM = window.HM;
const { SHADE, Pix } = HM;
import * as K from '../paintkit.js';
const h2 = (a, b) => (((a * 73856093) ^ (b * 19349663)) >>> 0) % 997;

export function shadow(p, pts) { const q = new Pix(p.w, p.h); q.poly(pts, 'K'); p.tint(SHADE, (x, y) => !!q.get(x, y)); }

const ROOFS = {
  slate: { lit: ['l', 'i'], dark: ['I', 'i'], line: 'k', ridge: 'L' },
  shingle: { lit: ['p', 'q'], dark: ['q', 'Q'], line: 'Q', ridge: 'p' },
  tile: { lit: ['R', 'r'], dark: ['r', 's'], line: 's', ridge: 'S' },
  thatch: { lit: ['Y', 'y'], dark: ['y', 'x'], line: 'x', ridge: 'v' },
  turf: { lit: ['G', 'g'], dark: ['g', 'h'], line: 'h', ridge: 'H' },
  lead: { lit: ['N', 'n'], dark: ['n', 'u'], line: 'u', ridge: 'U' },
};
/** a pitched roof over (X, Y, w, h); the eaves outlined, courses drawn in the material's way */
export function roof(p, X, Y, w, h, { kind = 'slate', ridge = 'x', seed = 0 } = {}) {
  const R = ROOFS[kind] || ROOFS.slate;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = X + i, y = Y + j;
    // which slope: for an x-ridge the north half takes the light, for a y-ridge the east half does
    const lit = ridge === 'x' ? j < h / 2 : i >= w / 2, along = ridge === 'x' ? i : j, across = ridge === 'x' ? (lit ? j : h - 1 - j) : (lit ? w - 1 - i : i);
    const ramp = lit ? R.lit : R.dark;
    let c = ramp[(h2(x + seed, y) % 7 === 0) ? 1 : 0];
    if (kind === 'slate' || kind === 'lead') { if (across % 3 === 2) c = R.line; else if ((along + (Math.floor(across / 3) % 2) * 2) % 4 === 0) c = ramp[1]; }
    else if (kind === 'shingle') { if (across % 3 === 2) c = R.line; else if ((along + (Math.floor(across / 3) % 2) * 3) % 5 === 0) c = R.line; }
    else if (kind === 'tile') { const roll = along % 4; c = roll === 0 ? R.line : roll === 3 ? ramp[1] : ramp[0]; if (across % 5 === 4) c = R.line; }
    else if (kind === 'thatch') { c = (h2(along * 3 + seed, Math.floor(across / 2)) % 5 === 0) ? R.line : (h2(along, across + seed) % 3 === 0 ? ramp[1] : ramp[0]); }
    else if (kind === 'turf') { c = h2(x * 5 + seed, y * 3) % 6 === 0 ? 'H' : ramp[h2(x, y + seed) % 4 === 0 ? 1 : 0]; }
    p.set(x, y, c);
  }
  // the ridge, and the eaves' dark line all round
  if (ridge === 'x') { p.hline(X + 1, X + w - 2, Y + Math.floor(h / 2) - 1, R.ridge); p.hline(X + 1, X + w - 2, Y + Math.floor(h / 2), R.line); }
  else { p.vline(X + Math.floor(w / 2), Y + 1, Y + h - 2, R.ridge); p.vline(X + Math.floor(w / 2) - 1, Y + 1, Y + h - 2, R.line); }
  p.hline(X, X + w - 1, Y + h - 1, 'K'); p.vline(X, Y, Y + h - 1, 'k'); p.vline(X + w - 1, Y, Y + h - 1, 'k'); p.hline(X, X + w - 1, Y, R.line);
  if (kind === 'thatch') for (let i = 0; i < w; i += 2) if (h2(i, seed) % 2) p.set(X + i, Y + h, 'y'); // ragged eaves
}

/** a front wall face */
export function wall(p, X, Y, w, h, { kind = 'stone', seed = 0 } = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = X + i, y = Y + j; let c;
    if (kind === 'timber') c = i % 5 === 0 ? 'Q' : j === 0 ? 'q' : (h2(x + seed, y) % 9 ? 'q' : 'p');
    else if (kind === 'plaster') c = (i % 7 === 0 || j === 0) ? 'x' : (h2(x + seed, y) % 11 ? 'V' : 'v');
    else if (kind === 'ashlar') c = (j % 3 === 2 || (i + (Math.floor(j / 3) % 2) * 4) % 8 === 0) ? 'x' : 'V';
    else c = (j % 3 === 2 || (i + (Math.floor(j / 3) % 2) * 3 + (h2(Math.floor(i / 5), j + seed) % 2)) % 6 === 0) ? 'x' : (h2(x, y + seed) % 5 ? 'v' : 'V');
    p.set(x, y, c);
  }
  p.hline(X, X + w - 1, Y + h - 1, 'k'); // the foot
}

export function door(p, X, Y, { w = 4, h = 6, kind = 'plank', paint = 'Q' } = {}) {
  p.rect(X - 1, Y - 1, w + 2, h + 1, 'k');
  p.rect(X, Y, w, h, paint);
  if (kind === 'arch') { p.set(X, Y, 'k'); p.set(X + w - 1, Y, 'k'); }
  for (let i = 1; i < w; i += 2) p.vline(X + i, Y + 1, Y + h - 1, HM.SHADE[paint] || 'k');
  p.set(X + w - 2, Y + Math.floor(h / 2), 'y'); // the latch
}
export function casement(p, X, Y, { w = 3, h = 3, lit = false } = {}) {
  p.rect(X - 1, Y - 1, w + 2, h + 2, 'k');
  p.rect(X, Y, w, h, lit ? 'F' : 'I');
  if (lit) { p.set(X, Y + h - 1, 'E'); if (w > 2) p.vline(X + Math.floor(w / 2), Y, Y + h - 1, 'E'); } else p.set(X + w - 1, Y, 'i');
}

/** a whole building on a footprint: (X, Y, w, h) is everything it covers, roof and front wall */
export function building(p, X, Y, w, h, { roof: kind = 'slate', ridge = 'x', wall: wk = 'stone', front = 6, door: d = 0.5, windows = 1, lit = false, chimney = false, seed = 0, paint = 'Q' } = {}) {
  shadow(p, [[X - 3, Y + 4], [X, Y + 2], [X, Y + h], [X - 3, Y + h + 2]]); // cast to the left and below
  shadow(p, [[X - 3, Y + h], [X + w - 3, Y + h], [X + w - 3, Y + h + 2], [X - 3, Y + h + 2]]);
  const rh = h - front;
  wall(p, X, Y + rh, w, front, { kind: wk, seed });
  roof(p, X, Y, w, rh, { kind, ridge, seed });
  if (d != null) { const dw = Math.min(5, Math.max(3, Math.round(w / 6))), dx = X + Math.round((w - dw) * d); door(p, dx, Y + rh + 1, { w: dw, h: front - 1, kind: wk === 'ashlar' ? 'arch' : 'plank', paint }); }
  const slots = [];
  for (let k = 0; k < windows; k++) slots.push(X + Math.round(((k + 1) * w) / (windows + 1)) - 1);
  for (const wx of slots) { if (d != null && Math.abs(wx - (X + w * d)) < 5) continue; casement(p, wx, Y + rh + 2, { w: 2, h: 2, lit: lit && h2(wx, seed) % 3 !== 0 }); }
  if (chimney) { const cx = X + 3 + (h2(seed, w) % Math.max(1, w - 8)); p.rect(cx, Y - 3, 3, 5, 'x'); p.hline(cx, cx + 2, Y - 3, 'v'); p.set(cx + 1, Y - 4, 'k'); }
}

export function steps(p, X, Y, w, n, { tone = ['V', 'v', 'x'] } = {}) {
  for (let k = 0; k < n; k++) { p.hline(X, X + w - 1, Y + k * 2, tone[0]); p.hline(X, X + w - 1, Y + k * 2 + 1, tone[2]); }
  p.vline(X - 1, Y, Y + n * 2 - 1, 'k'); p.vline(X + w, Y, Y + n * 2 - 1, 'k');
}

export function pillar(p, X, Y, h, { r = 2, tone = ['l', 'L', 'm'] } = {}) {
  shadow(p, [[X - r - 3, Y], [X + r, Y], [X + r - 2, Y + 3], [X - r - 5, Y + 3]]);
  for (let j = 0; j < h; j++) for (let i = -r; i <= r; i++) p.set(X + i, Y - j, i === r ? tone[2] : i >= 0 ? tone[1] : tone[0]);
  p.hline(X - r - 1, X + r + 1, Y - h, tone[2]); p.hline(X - r - 1, X + r + 1, Y, 'x'); // capital and base
}

export function fence(p, X0, Y0, X1, Y1, { kind = 'wattle', seed = 0 } = {}) {
  if (Y0 === Y1) { // across
    for (let x = X0; x <= X1; x++) {
      if (kind === 'paling') { if ((x - X0) % 2 === 0) { p.vline(x, Y0 - 3, Y0, 'q'); p.set(x, Y0 - 4, 'p'); } }
      else if (kind === 'rail') { p.set(x, Y0 - 2, 'q'); p.set(x, Y0, 'Q'); if ((x - X0) % 6 === 0) { p.vline(x, Y0 - 3, Y0 + 1, 'Q'); } }
      else { p.set(x, Y0 - 2, (x + seed) % 3 ? 'q' : 'p'); p.set(x, Y0 - 1, (x + seed) % 3 === 1 ? 'Q' : 'q'); p.set(x, Y0, 'Q'); if ((x - X0) % 5 === 0) p.vline(x, Y0 - 3, Y0 + 1, 'Q'); }
      p.set(x, Y0 + 1, SHADE[p.get(x, Y0 + 1)] || 'k');
    }
  } else { // up and down: seen end-on, a line of posts
    for (let y = Y0; y <= Y1; y++) { p.set(X0, y, kind === 'paling' ? 'q' : 'Q'); if ((y - Y0) % 3 === 0) { p.set(X0, y - 1, 'p'); p.set(X0 - 1, y, 'k'); } }
  }
}

export function path(p, pts, w = 3, { tone = ['x', 'v'], seed = 0 } = {}) {
  for (let k = 0; k + 1 < pts.length; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
    for (let s = 0; s <= n; s++) {
      const cx = Math.round(ax + ((bx - ax) * s) / Math.max(1, n)), cy = Math.round(ay + ((by - ay) * s) / Math.max(1, n));
      for (let j = -w; j <= w; j++) for (let i = -w; i <= w; i++) {
        const d = Math.hypot(i, j) / w; if (d > 1) continue;
        if (d > 0.7 && h2(cx + i + seed, cy + j) % 3) continue; // soft edges
        p.set(cx + i, cy + j, h2(cx + i, cy + j + seed) % 5 ? tone[0] : tone[1]);
      }
    }
  }
}

export function well(p, cx, cy, { roof: hasRoof = true } = {}) {
  shadow(p, [[cx - 7, cy + 1], [cx + 4, cy + 1], [cx + 2, cy + 6], [cx - 9, cy + 6]]);
  p.ellipse(cx, cy, 5, 4, 'x'); p.ellipse(cx, cy, 4, 3, 'V'); p.ellipse(cx, cy - 1, 3, 2, 'K'); p.set(cx + 1, cy - 1, 'u');
  for (let i = -5; i <= 5; i++) p.set(cx + i, cy + 3, 'v');
  if (hasRoof) { p.vline(cx - 5, cy - 9, cy + 1, 'Q'); p.vline(cx + 5, cy - 9, cy + 1, 'Q'); p.hline(cx - 5, cx + 5, cy - 6, 'q'); p.set(cx, cy - 5, 'k'); p.vline(cx, cy - 5, cy - 2, 'I');
    p.poly([[cx - 8, cy - 9], [cx, cy - 14], [cx + 8, cy - 9]], 'r'); p.hline(cx - 8, cx + 8, cy - 9, 's'); p.line(cx, cy - 14, cx + 8, cy - 9, 'R'); }
}
export function bench(p, X, Y, w = 8) { p.hline(X, X + w - 1, Y, 'p'); p.hline(X, X + w - 1, Y + 1, 'Q'); p.set(X + 1, Y + 2, 'Q'); p.set(X + w - 2, Y + 2, 'Q'); p.hline(X, X + w - 1, Y + 3, SHADE[p.get(X, Y + 3)] || 'k'); }
export function stall(p, X, Y, { w = 12, awning = 'R', seed = 0 } = {}) {
  shadow(p, [[X - 2, Y + 2], [X + w, Y + 2], [X + w - 2, Y + 11], [X - 4, Y + 11]]);
  p.vline(X, Y, Y + 9, 'Q'); p.vline(X + w - 1, Y, Y + 9, 'Q');
  p.rect(X, Y + 6, w, 3, 'q'); p.hline(X, X + w - 1, Y + 6, 'p'); // the trestle
  for (let i = 1; i < w - 1; i += 2) p.set(X + i, Y + 5, ['F', 'G', 'R', 'Y', 'a'][h2(i, seed) % 5]); // goods
  for (let i = -1; i <= w; i++) for (let j = 0; j < 4; j++) p.set(X + i, Y + j - 1, (Math.floor((i + 1) / 2) % 2) ? awning : 'w');
  p.hline(X - 1, X + w, Y + 3, SHADE[awning] || 'k');
}
export function gardenBed(p, X, Y, w, h, { crop = 'greens', seed = 0 } = {}) {
  p.rect(X, Y, w, h, 'Q'); p.rect(X + 1, Y + 1, w - 2, h - 2, 'q');
  const C = { greens: ['g', 'G', 'h'], herbs: ['G', 'H', 'g'], flowers: ['a', 'F', 'S'], bare: ['Q', 'q', 'Q'] }[crop] || ['g', 'G', 'h'];
  for (let j = 2; j < h - 1; j += 3) for (let i = 1; i < w - 1; i++) {
    p.set(X + i, Y + j, 'Q'); // the furrow
    if (crop !== 'bare' && h2(X + i + seed, Y + j) % 3) { p.set(X + i, Y + j - 1, C[h2(i, j + seed) % 2]); if (h2(i + seed, j) % 4 === 0) p.set(X + i, Y + j - 2, C[1]); }
  }
  p.hline(X, X + w - 1, Y + h, SHADE[p.get(X, Y + h)] || 'k');
}
export function shed(p, X, Y, w = 12, h = 10, { seed = 0 } = {}) {
  shadow(p, [[X - 2, Y + 3], [X, Y + 2], [X, Y + h], [X - 2, Y + h + 2], [X + w - 2, Y + h + 2], [X + w - 2, Y + h]]);
  for (let j = 0; j < h - 4; j++) for (let i = 0; i < w; i++) p.set(X + i, Y + j, (i % 3 === 0) ? 'Q' : j < 2 ? 'p' : 'q'); // a lean-to of boards
  p.hline(X, X + w - 1, Y + h - 5, 'K');
  for (let j = h - 4; j < h; j++) for (let i = 0; i < w; i++) p.set(X + i, Y + j, i % 3 === 0 ? 'Q' : 's');
  p.rect(X + 2 + (h2(seed, 1) % Math.max(1, w - 6)), Y + h - 4, 3, 4, 'K');
}
export function woodpile(p, X, Y, w = 10) {
  shadow(p, [[X - 2, Y + 1], [X + w, Y + 1], [X + w - 2, Y + 7], [X - 4, Y + 7]]);
  for (let r = 0; r < 3; r++) for (let i = r; i < w - r; i += 2) { p.set(X + i, Y + 4 - r * 2, 'S'); p.set(X + i + 1, Y + 4 - r * 2, 'R'); p.set(X + i, Y + 5 - r * 2, 'r'); p.set(X + i + 1, Y + 5 - r * 2, 's'); }
}
export function washingLine(p, X0, Y, X1, { seed = 0 } = {}) {
  p.vline(X0, Y - 9, Y, 'Q'); p.vline(X1, Y - 9, Y, 'Q');
  for (let x = X0; x <= X1; x++) { const sag = Math.round(Math.sin(((x - X0) / Math.max(1, X1 - X0)) * Math.PI) * 2); p.set(x, Y - 9 + sag, 'x'); }
  for (let x = X0 + 2; x < X1 - 3; x += 5 + (h2(x, seed) % 3)) { const sag = Math.round(Math.sin(((x - X0) / Math.max(1, X1 - X0)) * Math.PI) * 2), c = ['w', 'V', 'b', 'S', 'm'][h2(x + seed, 3) % 5];
    p.rect(x, Y - 8 + sag, 3, 4 + (h2(x, seed) % 3), c); p.vline(x + 3, Y - 8 + sag, Y - 5 + sag, SHADE[c] || 'k'); }
}
export function barrel(p, X, Y) { p.ellipse(X, Y, 3, 2, 'q'); p.rect(X - 3, Y, 7, 5, 'q'); p.hline(X - 3, X + 3, Y + 1, 'I'); p.hline(X - 3, X + 3, Y + 4, 'I'); p.vline(X + 2, Y, Y + 4, 'p'); p.ellipse(X, Y, 2, 1, 'Q'); }
export function beehive(p, X, Y) { p.ellipse(X, Y, 3, 4, 'y'); for (let j = -3; j <= 3; j += 2) p.hline(X - 3, X + 3, Y + j, 'x'); p.set(X, Y + 3, 'K'); p.set(X + 1, Y - 2, 'Y'); }
export function sack(p, X, Y) { p.ellipse(X, Y, 3, 3, 'v'); p.set(X, Y - 3, 'x'); p.set(X + 1, Y - 1, 'V'); p.hline(X - 2, X + 2, Y + 3, 'x'); }
export function pot(p, X, Y) { p.ellipse(X, Y, 2, 2, 'r'); p.hline(X - 1, X + 1, Y - 2, 'S'); p.set(X + 1, Y, 'R'); }
export function cart(p, X, Y, { seed = 0 } = {}) {
  shadow(p, [[X - 2, Y + 4], [X + 16, Y + 4], [X + 14, Y + 11], [X - 4, Y + 11]]);
  p.rect(X, Y, 15, 6, 'q'); p.hline(X, X + 14, Y, 'p'); for (let i = 2; i < 15; i += 4) p.vline(X + i, Y + 1, Y + 5, 'Q');
  for (let i = 1; i < 14; i += 3) if (h2(i, seed) % 2) { p.set(X + i, Y - 1, 'v'); p.set(X + i + 1, Y - 1, 'V'); } // a load under sacking
  p.ellipse(X + 4, Y + 7, 3, 3, 'Q'); p.ellipse(X + 4, Y + 7, 1, 1, 'q'); p.line(X + 15, Y + 4, X + 21, Y + 6, 'Q'); // a wheel, the shafts
}

// ---------------------------------------------------------------------------------------------------------------- the road
const markMask = (mask, w, x, y) => { if (mask && x >= 0 && y >= 0 && x < w) mask[y * w + x] = 1; };
/** one stretch of the Fords' road (fordwide.js): worn dirt in three tones, feathered at its edge, two ruts. mask, if
 *  given (a Uint8Array the picture's size), is marked under every pixel the road paints, so a painter can light it apart */
export function lane(p, ax, ay, bx, by, w, { mask } = {}) {
  const n = Math.ceil(Math.hypot(bx - ax, by - ay)) || 1, rh = Math.max(1, w - 2);
  for (let s = 0; s <= n; s++) { const cx = Math.round(ax + ((bx - ax) * s) / n), cy = Math.round(ay + ((by - ay) * s) / n); for (let yy = -rh; yy <= rh; yy++) for (let xx = -w; xx <= w; xx++) { const d = (xx * xx) / (w * w) + (yy * yy) / (rh * rh); if (d <= 1 && (d < 0.7 || K.dither(cx + xx, cy + yy, 0.6))) { p.set(cx + xx, cy + yy, K.ramp(cx + xx, cy + yy, 0.5 + (K.vnoise(cx + xx, cy + yy, 3, 8) - 0.5) * 0.7, ['x', 'v', 'V'])); markMask(mask, p.w, cx + xx, cy + yy); } } }
  for (let s = 0; s <= n; s += 2) { const cx = ax + ((bx - ax) * s) / n, cy = ay + ((by - ay) * s) / n, nx = -(by - ay) / n, ny = (bx - ax) / n; for (const o of [-1.5, 1.5]) { const x = Math.round(cx + nx * o), y = Math.round(cy + ny * o); p.set(x, y, 'x'); markMask(mask, p.w, x, y); } }
}
/** the road along a polyline (pixels). wet: the rain standing in the ruts, small pools holding the sky */
export function road(p, pts, w, { mask, wet = false, seed = 0 } = {}) {
  for (let k = 0; k + 1 < pts.length; k++) lane(p, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], w, { mask });
  if (!wet) return;
  for (let k = 0; k + 1 < pts.length; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay)) || 1;
    for (let s = 3; s < n - 3; s += 7) {
      if (h2(Math.round(ax + s), Math.round(ay + s + seed)) % 3) continue;
      const cx = Math.round(ax + ((bx - ax) * s) / n), cy = Math.round(ay + ((by - ay) * s) / n), nx = -(by - ay) / n, ny = (bx - ax) / n, o = h2(s, seed) % 2 ? 1.5 : -1.5;
      const X = Math.round(cx + nx * o), Y = Math.round(cy + ny * o), r = 1 + (h2(cx, cy) % 3);
      p.ellipse(X, Y, r + 1, 1, 'x'); p.hline(X - r, X + r, Y, 'T'); if (r > 1) p.set(X - r + 1, Y, 'U');
    }
  }
}

// ---------------------------------------------------------------------------------------------------------------- the camp
const CLOTH = { canvas: ['x', 'v', 'V'], grey: ['I', 'l', 'L'], mist: ['u', 't', 'T'], clay: ['s', 'r', 'R'] };
/** a ridge tent, its gable toward us: the near slope lit, the far in shade, a door flap, guy-lines out to pegs.
 *  (X, Y) is the middle of its foot; w its half-width. cast: +1 throws the shadow lower right (the Fords' light), -1
 *  lower left (the kit's) */
export function tent(p, X, Y, w, { cloth = 'canvas', cast = 1, seed = 0 } = {}) {
  const [dk, md, lt] = CLOTH[cloth] || cloth, h = Math.round(w * 1.25), d = Math.round(w * 0.9) + (h2(seed, 5) % 3);
  shadow(p, cast > 0 ? [[X + w, Y + 1], [X, Y - h], [X + 3, Y - h - d + 2], [X + w + d, Y + 2]] : [[X - w, Y + 1], [X, Y - h], [X - 3, Y - h - d + 2], [X - w - d, Y + 2]]);
  const lit = cast > 0 ? -1 : 1; // the slope toward the light
  p.poly([[X + lit * w, Y], [X, Y - h], [X, Y - h - d], [X + lit * w, Y - d]], lt); // the roof, the lit slope
  p.poly([[X - lit * w, Y], [X, Y - h], [X, Y - h - d], [X - lit * w, Y - d]], md); // the far slope
  p.line(X, Y - h, X, Y - h - d, dk); // the ridge
  p.poly([[X - w, Y], [X, Y - h], [X + w, Y]], md); p.line(X - w, Y, X, Y - h, lt); p.line(X, Y - h, X + w, Y, dk); // the gable
  p.poly([[X - Math.round(w * 0.35), Y], [X, Y - Math.round(h * 0.6)], [X + Math.round(w * 0.35), Y]], 'k'); // the door, dark inside
  p.line(X, Y - Math.round(h * 0.6), X + Math.round(w * 0.45), Y, lt); // the flap tied back
  p.hline(X - w, X + w, Y, dk);
  p.vline(X, Y - h - 2, Y - h, 's'); // the pole's head
  for (const [gx, gy, ex, ey] of [[X - w + 1, Y - 2, X - w - 4, Y + 2], [X + w - 1, Y - 2, X + w + 4, Y + 2], [X, Y - h - d, X + lit * 2, Y - h - d - 3]]) { p.line(gx, gy, ex, ey, 'x'); p.set(ex, ey, 'Q'); } // guy-lines and pegs
}
/** a bedroll laid out on the ground, a blanket folded back at the head, a rolled pack for a pillow */
export function bedroll(p, X, Y, { cloth = 'clay', seed = 0 } = {}) { // laid across, low: it must never read as somebody standing
  const [dk, md, lt] = CLOTH[cloth] || cloth, l = 9 + (h2(X, seed) % 3);
  p.hline(X + 1, X + l, Y + 3, SHADE.g || 'h');
  p.rect(X, Y, l, 3, lt); p.hline(X, X + l - 1, Y + 2, md); p.vline(X + 3, Y, Y + 2, md); p.vline(X + 4, Y, Y + 2, dk); // the blanket folded back
  p.rect(X - 2, Y, 2, 3, 'V'); p.set(X - 2, Y + 2, 'v'); // the pack at its head
}
export function crate(p, X, Y) {
  shadow(p, [[X + 6, Y], [X + 8, Y + 1], [X + 8, Y + 6], [X + 1, Y + 6]]);
  p.rect(X, Y, 6, 5, 'q'); p.hline(X, X + 5, Y, 'p'); p.rect(X, Y + 1, 6, 1, 'p'); p.vline(X, Y + 1, Y + 4, 'Q'); p.vline(X + 5, Y + 1, Y + 4, 'Q'); p.line(X + 1, Y + 4, X + 4, Y + 2, 'Q');
}
/** a cook fire, unlit (the painter flickers its own flames over it): a ring of stones on an ash bed, logs laid in a
 *  cross; spit: two forked stakes and a bar with a pot hung on it */
export function campfire(p, X, Y, { spit = true } = {}) {
  p.ellipse(X, Y, 5, 3, 'k'); p.ellipse(X, Y, 3, 2, 'I');
  for (let a = 0; a < 10; a++) { const x = X + Math.round(Math.cos(a * 0.628) * 6), y = Y + Math.round(Math.sin(a * 0.628) * 3); p.set(x, y, a % 3 ? 'L' : 'l'); p.set(x, y + 1, 'I'); }
  p.line(X - 3, Y + 1, X + 3, Y - 1, 's'); p.line(X - 3, Y - 1, X + 3, Y + 1, 'r');
  if (!spit) return;
  for (const sx of [X - 7, X + 7]) { p.vline(sx, Y - 9, Y + 1, 'Q'); p.set(sx - 1, Y - 10, 'Q'); p.set(sx + 1, Y - 10, 'Q'); }
  p.hline(X - 7, X + 7, Y - 9, 'Q'); p.vline(X, Y - 8, Y - 6, 'I'); p.ellipse(X, Y - 4, 2, 2, 'I'); p.hline(X - 1, X + 1, Y - 6, 'i'); // the pot
}
/** a split log to sit on */
export function logSeat(p, X, Y, w = 8) { p.rect(X + 1, Y + 2, w, 1, 'h'); p.rect(X, Y, w, 2, 'r'); p.hline(X, X + w - 1, Y, 'R'); p.vline(X, Y, Y + 1, 'S'); }

// ---------------------------------------------------------------- the College (the twelfth review, Dec 15: Avel the first
// fully realised place). What says "a college" and not "a village": the cloister, the great hall, the physic garden,
// the library, and what a fire leaves of them.
//   arcade(p, X0, X1, Y, { roof, seed })               a cloister walk along a wall: lean-to roof, then columns and round
//                                                        arches facing us, the walk in shade through them
//   arcadeSide(p, X, Y0, Y1, { face, roof })            the same walk down one side of a garth, seen from above: the roof
//                                                        strip and a column head at each bay. face: 'e' or 'w' (the garth)
//   greatHall(p, X, Y, w, h, front, { door, seed })     dresses a building() as a great hall: buttresses, tall pointed
//                                                        windows lit warm, a lantern on the ridge
//   libraryDoor(p, X, Y, w, h, { seed })                a doorway standing open on shelves of books, lamplit
//   lectern(p, X, Y)  desk(p, X, Y, w)  sundial(p, X, Y)  basin(p, X, Y)  stoneTable(p, X, Y, w)
//   labels(p, X, Y, w, h)                               a physic bed's name-stakes, one to a row
//   manuscripts(p, X, Y, { burnt, seed })               loose leaves sorted into piles, stones on them against the wind
//   ruin(p, X, Y, w, h, { roof, front, shell, seed })   what a fire leaves of a timber hall on its stone footings: no roof,
//                                                        charred posts and a rafter or two, a fallen piece of the roof,
//                                                        rubble, scorched stone. shell: a stone part (a porch tower, an
//                                                        apse) left standing roofless
const SPINES = ['R', 'u', 'y', 'n', 'S', 'B', 'q', 'A'];
export function arcade(p, X0, X1, Y, { roof: kind = 'lead', seed = 0 } = {}) {
  const R = ROOFS[kind] || ROOFS.lead;
  for (let x = X0; x <= X1; x++) for (let j = 0; j < 5; j++) p.set(x, Y + j, j === 0 ? R.line : (x + j * 2 + seed) % 5 === 0 ? R.line : j < 2 ? R.lit[0] : R.dark[0]);
  p.hline(X0, X1, Y + 5, 'V'); p.hline(X0, X1, Y + 6, 'v'); // the string course over the arches
  for (let x = X0; x <= X1; x++) {
    const b = (x - X0) % 7;
    if (b < 2) { for (let y = Y + 7; y <= Y + 12; y++) p.set(x, y, b ? 'L' : 'l'); p.set(x, Y + 7, 'm'); } // a column, its capital
    else { const top = Math.abs(b - 4) <= 1 ? Y + 7 : Y + 8; for (let y = Y + 7; y <= Y + 12; y++) p.set(x, y, y < top ? 'v' : y === top ? 'k' : 'I'); } // the arch, the walk in its shade
  }
  p.hline(X0, X1, Y + 13, 'x'); p.hline(X0, X1, Y + 14, SHADE[p.get(X0, Y + 14)] || 'k');
}
export function arcadeSide(p, X, Y0, Y1, { face = 'e', roof: kind = 'lead' } = {}) {
  const R = ROOFS[kind] || ROOFS.lead, x0 = face === 'e' ? X : X - 5, edge = face === 'e' ? X + 5 : X - 6;
  for (let y = Y0; y <= Y1; y++) for (let i = 0; i < 5; i++) p.set(x0 + i, y, (y + i) % 5 === 0 ? R.line : i < 2 === (face === 'e') ? R.dark[0] : R.lit[0]);
  for (let y = Y0; y <= Y1; y++) { p.set(edge, y, 'k'); p.set(edge + (face === 'e' ? 1 : -1), y, SHADE[p.get(edge + (face === 'e' ? 1 : -1), y)] || 'k'); }
  for (let y = Y0 + 3; y <= Y1 - 2; y += 7) { p.rect(edge - (face === 'e' ? 1 : 0), y, 2, 3, 'L'); p.set(edge - (face === 'e' ? 1 : 0), y, 'm'); } // a column head at each bay
}
export function greatHall(p, X, Y, w, h, front, { door: d = 0.5, seed = 0 } = {}) {
  const rh = h - front, top = Y + rh, foot = Y + h - 1, dx = X + Math.round((w - 5) * d) + 2;
  const n = Math.max(3, Math.round(w / 14)), bays = [];
  for (let k = 0; k <= n; k++) bays.push(X + 1 + Math.round((k * (w - 4)) / n));
  for (let k = 0; k < n; k++) { // a tall pointed window in each bay, lit, with a stone mullion
    const cx = Math.round((bays[k] + bays[k + 1] + 2) / 2); if (Math.abs(cx - dx) < 5) continue;
    p.rect(cx - 2, top + 3, 4, front - 5, 'k'); p.set(cx - 2, top + 3, 'v'); p.set(cx + 1, top + 3, 'v');
    for (let y = top + 4; y < foot - 1; y++) { p.set(cx - 1, y, (y + seed) % 3 ? 'F' : 'E'); p.set(cx, y, 'x'); }
    p.set(cx - 1, top + 3, 'k'); p.set(cx, top + 2, 'k');
  }
  for (const bx of bays) { // the buttresses, stepped, standing proud of the wall
    p.rect(bx, top - 1, 2, front + 3, 'V'); p.vline(bx + 2, top, foot + 2, 'x'); p.set(bx, top - 1, 'w'); p.hline(bx, bx + 1, top + Math.floor(front / 2), 'x');
    p.hline(bx - 1, bx + 2, foot + 3, SHADE[p.get(bx - 1, foot + 3)] || 'k');
  }
  const lx = X + Math.round(w / 2), ly = Y + Math.floor(rh / 2) - 1; // the lantern on the ridge: louvred, under a little lead spire
  p.rect(lx - 3, ly - 6, 7, 6, 'v'); p.vline(lx + 3, ly - 6, ly - 1, 'x'); for (let y = ly - 5; y < ly - 1; y += 2) p.hline(lx - 2, lx + 1, y, 'k');
  p.poly([[lx - 4, ly - 6], [lx, ly - 11], [lx + 4, ly - 6]], 'n'); p.line(lx, ly - 11, lx + 4, ly - 6, 'N'); p.set(lx, ly - 12, 'Y');
}
export function libraryDoor(p, X, Y, w, h, { seed = 0 } = {}) {
  p.rect(X - 1, Y - 1, w + 2, h + 1, 'k'); p.rect(X, Y, w, h, 'Q');
  for (let j = 1; j < h; j += 3) { // shelves, a row of spines on each
    p.hline(X, X + w - 1, Y + j + 2, 'q');
    for (let i = 0; i < w; i++) p.set(X + i, Y + j + (h2(i + seed, j) % 3 === 0 ? 1 : 0), SPINES[h2(i * 3 + seed, j) % SPINES.length]), p.set(X + i, Y + j + 1, SPINES[h2(i * 3 + seed, j) % SPINES.length]);
  }
  p.vline(X - 2, Y, Y + h - 1, 'B'); p.vline(X + w + 1, Y, Y + h - 1, 'B'); // the leaves stand open
  p.hline(X - 1, X + w, Y + h, 'F'); // lamplight on the step
}
export function lectern(p, X, Y) {
  shadow(p, [[X - 4, Y], [X + 1, Y], [X - 1, Y + 3], [X - 6, Y + 3]]);
  p.vline(X, Y - 6, Y, 'Q'); p.hline(X - 2, X + 2, Y, 'Q');
  p.rect(X - 3, Y - 9, 7, 3, 'q'); p.hline(X - 3, X + 3, Y - 9, 'p'); p.rect(X - 2, Y - 10, 5, 2, 'w'); p.set(X, Y - 10, 'x'); p.line(X + 3, Y - 7, X + 5, Y - 3, 'l'); // the book, and its chain
}
export function desk(p, X, Y, w = 12) {
  shadow(p, [[X - 2, Y + 1], [X + w, Y + 1], [X + w - 2, Y + 6], [X - 4, Y + 6]]);
  p.rect(X, Y, w, 3, 'q'); p.hline(X, X + w - 1, Y, 'p'); p.vline(X, Y + 3, Y + 5, 'Q'); p.vline(X + w - 1, Y + 3, Y + 5, 'Q');
  p.rect(X + 2, Y, 4, 2, 'w'); p.rect(X + 6, Y + 1, 3, 1, 'V'); p.set(X + w - 3, Y, 'K'); p.set(X + w - 3, Y - 1, 'w'); // leaves, an inkpot, a pen in it
}
export function sundial(p, X, Y) {
  p.rect(X - 1, Y - 2, 3, 4, 'V'); p.vline(X + 1, Y - 2, Y + 1, 'x'); p.ellipse(X, Y - 3, 3, 1, 'w'); p.line(X, Y - 3, X + 2, Y - 5, 'K'); p.set(X - 2, Y - 3, 'x'); p.hline(X - 1, X + 2, Y + 2, SHADE[p.get(X, Y + 2)] || 'k');
}
export function basin(p, X, Y) {
  p.rect(X - 1, Y, 3, 3, 'v'); p.ellipse(X, Y - 1, 5, 3, 'x'); p.ellipse(X, Y - 1, 4, 2, 'V'); p.ellipse(X, Y - 1, 3, 1, 't'); p.set(X + 1, Y - 2, 'U'); p.hline(X - 2, X + 2, Y + 3, SHADE[p.get(X, Y + 3)] || 'k');
}
export function stoneTable(p, X, Y, w = 12) {
  shadow(p, [[X - 2, Y + 2], [X + w, Y + 2], [X + w - 2, Y + 7], [X - 4, Y + 7]]);
  p.rect(X, Y, w, 4, 'V'); p.hline(X, X + w - 1, Y, 'w'); p.hline(X, X + w - 1, Y + 4, 'x'); p.rect(X + 2, Y + 5, 2, 2, 'v'); p.rect(X + w - 4, Y + 5, 2, 2, 'v');
  p.vline(X + 3, Y - 3, Y, 'G'); p.set(X + 3, Y - 4, 'h'); p.rect(X + 6, Y + 1, 3, 2, 'w'); p.set(X + 7, Y + 1, 'D'); // a bottle, a hand of cards
}
export function labels(p, X, Y, w, h) {
  for (let j = 2; j < h - 1; j += 3) { p.vline(X + 1, Y + j - 2, Y + j, 'Q'); p.rect(X, Y + j - 3, 2, 1, 'w'); }
}
export function manuscripts(p, X, Y, { burnt = false, seed = 0 } = {}) {
  for (let k = 0; k < 3; k++) {
    const x = X + k * 6, y = Y + (h2(k, seed) % 2), n = burnt ? 3 - k : 2 + k; // legible, half, and ash that was writing once
    for (let j = 0; j < n; j++) p.rect(x + (j % 2), y - j, 4, 3, burnt && k === 2 ? 'I' : 'w');
    p.hline(x, x + 4, y + 2, 'x');
    if (burnt && k > 0) { p.set(x + 3, y - n + 1, 'k'); p.set(x, y + 1, k === 2 ? 'k' : 'q'); p.set(x + 1, y - n + 2, 'q'); }
    p.set(x + 2, y - n + 1, 'l'); // a stone on top against the wind
  }
}
export function ruin(p, X, Y, w, h, { roof: kind = 'slate', front = 11, shell = false, seed = 0 } = {}) {
  const R = ROOFS[kind] || ROOFS.slate, rh = h - front, top = Y + rh, foot = Y + h - 1;
  // scorch spreads out over the ground round it
  p.tint(SHADE, (x, y) => (x < X || x >= X + w || y < Y || y > foot) && h2(x + seed, y) % 3 !== 0, X - 3, Y - 2, X + w + 2, foot + 3);
  const scorch = (x, y, j, hgt) => (j >= hgt - 2 ? (h2(x, y + seed) % 3 ? 'k' : 'I') : j >= hgt - 4 && h2(x + 1, y) % 2 ? 'i' : h2(x, y) % 4 ? 'v' : 'x');
  if (shell) { // stone: the walls stand to their full height, the roof is gone, the floor open to the sky
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const edge = i < 3 || i >= w - 3 || j < 3; if (edge) p.set(X + i, Y + j, j < 3 && h2(i, seed) % 5 === 0 ? 'k' : (i + j) % 6 === 0 ? 'x' : 'v'); }
    for (let x = X; x < X + w; x++) { const hgt = front - 2 - (h2(x >> 1, seed) % 4); for (let j = 0; j < hgt; j++) p.set(x, foot - j, scorch(x, foot - j, j, hgt)); }
    for (let k = 0; k < 4; k++) p.ellipse(X + 5 + (h2(k, seed) % Math.max(1, w - 10)), Y + 5 + (h2(seed, k) % Math.max(1, rh - 4)), 2, 1, 'l');
    return;
  }
  // the footings: the stone the timber stood on, a course or two high, broken, black where the fire licked it
  for (let x = X; x < X + w; x++) { const hgt = 2 + (h2(x >> 2, seed + 1) % 3); for (let j = 0; j < hgt; j++) p.set(x, Y + 3 + j, scorch(x, Y + 3, j, hgt)); }
  for (const x of [X, X + 1, X + w - 2, X + w - 1]) for (let y = Y + 3; y < foot; y++) p.set(x, y, h2(x, y + seed) % 5 ? 'v' : 'k');
  for (let x = X; x < X + w; x++) { const hgt = 3 + (h2(x >> 2, seed) % 4); for (let j = 0; j < hgt; j++) p.set(x, foot - j, scorch(x, foot - j, j, hgt)); } // the front, broken off at knee height
  // a piece of the roof come down whole, tilted into the ash
  const fx = X + 4 + (h2(seed, 3) % Math.max(1, w - 22)), fy = Y + 6 + (h2(seed, 5) % Math.max(1, rh - 8)), fw = Math.max(10, Math.round(w * 0.32)), fh = Math.max(6, Math.round(rh * 0.5));
  for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) {
    const x = fx + i + Math.round(j * 0.6), y = fy + j; if (h2(i + seed, j) % 9 === 0 || (i > fw - 4 && h2(j, i) % 2)) continue; // broken off ragged
    p.set(x, y, i === 0 || j === fh - 1 ? 'K' : j % 3 === 2 ? R.line : (i + j) % 7 === 0 ? 'k' : R.lit[0]);
  }
  // the frame: charred posts still standing along the walls, a rafter or two fallen across
  for (let x = X + 4; x < X + w - 3; x += 10 + (h2(x, seed) % 5)) for (const y of [Y + 5, foot - 3]) {
    const hgt = 4 + (h2(x, y + seed) % 9); p.vline(x, y - hgt, y, 'K'); p.vline(x + 1, y - hgt + 1, y, 'k'); p.set(x, y - hgt - 1, 'I');
  }
  for (let k = 0; k < 2; k++) { const x0 = X + 5 + (h2(seed, k * 9) % Math.max(1, w - 14)), x1 = x0 + 6 + (h2(k, seed) % 9); p.line(x0, Y + 5, x1, foot - 4, 'K'); p.line(x0 + 1, Y + 5, x1 + 1, foot - 4, 'k'); }
  // rubble, and a last ember
  for (let k = 0; k < Math.round(w / 5); k++) { const x = X + 4 + (h2(k, seed * 3) % Math.max(1, w - 8)), y = Y + 7 + (h2(seed, k * 5) % Math.max(1, h - 12)); p.ellipse(x, y, 2, 1, 'v'); p.set(x - 1, y - 1, 'V'); p.set(x + 1, y + 1, 'x'); }
  p.set(X + 6 + (h2(7, seed) % Math.max(1, w - 12)), Y + 8 + (h2(seed, 11) % Math.max(1, h - 14)), 'E');
}
