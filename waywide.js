// The way under the leaves, expanded (rules/wide-hollowway.js; docs/EXPANSION.md), painted natively at a tile pitch of
// T (20). The old wood's own hand (hollowwood.js paintWay), on the longer ground: holly and yew close-set, the stream
// down from the north with the fallen oak across it on Rook's way and the stepping stones of the slow ford to the south,
// glades with star-flowers, knolls with the old carved sun-stones, the village's ash-dusted west edge to the east and the
// steadings path to the west. The storybook night: lilac moonlight from the upper right, violet shade, nothing warm but
// fire. What the battle does to the ground (Rook's ways opening, the fire and its ash) is drawn from B.M.t each frame.
import * as K from './paintkit.js';
import * as WK from './woodkit.js';
import { ROWS as rows, TW, TH } from './rules/wide-hollowway.js';
const HM = window.HM;
const { Pix } = HM;

export function makeHollowwayWide(T = 20) {
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const px = (x) => x * T, py = (y) => y * T;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const ss = (u) => u * u * (3 - 2 * u);
  const h2 = K.h2;
  /** a smooth 0..1 field over the tiles that match test: edges wander a little, as the old wood's did */
  const field = (test) => {
    const g = (x, y) => (test(at(Math.max(0, Math.min(TW - 1, x)), Math.max(0, Math.min(TH - 1, y)))) ? 1 : 0);
    return (X, Y) => {
      const fx = (X + Math.sin(Y / Q(6)) * Q(3)) / T - 0.5, fy = Y / T - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), v = ss(fy - y0);
      const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  };

  function paint() {
    const p = new Pix(W, H);
    const wood = field((ch) => ch === 'f' || ch === 'h');
    K.ground(p, (X, Y) => wood(X, Y) * 0.85, { heather: 0.84, seed: 9 }); // the wood floor a step darker than the glades, not black: it is walked
    // the glades: open floor with the moon on it (woodkit.js: a clearing reads as lit ground)
    const glade = field((ch) => ch === '.');
    p.tint(HM.LIGHT, (X, Y) => { const g = glade(X, Y); return g > 0.55 && K.dither(X, Y, Math.min(0.55, (g - 0.55) * 1.4)); });
    // the village's west edge, east: trodden, ash-dusted from the night before
    for (let y = py(6); y < py(17); y++) for (let x = px(33); x < W; x++) if (at(Math.floor(x / T), Math.floor(y / T)) === '.' && h2(x, y) % 53 === 0) p.set(x, y, h2(y, x) % 3 ? 'I' : 'i');
    // a trodden track out of the village into the trees, where the Folk came out last night (the ways are Rook's: unseen)
    for (let x = px(33); x < W; x++) for (let j = -Q(4); j <= Q(4); j++) { const y = py(11) + T / 2 + j + Math.round(Math.sin(x / Q(14)) * Q(2)); if (Math.abs(j) > Q(3) && !K.dither(x, y, 0.5)) continue; p.set(x, y, K.ramp(x, y, 0.45 + (K.vnoise(x, y, 4) - 0.5) * 0.5, ['x', 'l', 'v', 'L', 'V'])); }

    // the stream: dark and slow, the moon lying in it
    const wet = field((ch) => ch === '~' || ch === '=' || ch === 's');
    for (let y = 0; y < H; y++) for (let x = px(8); x < px(23); x++) {
      const f = wet(x, y);
      if (f > 0.55) p.set(x, y, K.ramp(x, y, 0.25 + (f - 0.55) * 0.4 + (K.vnoise(x, y, 6) - 0.5) * 0.3, ['K', 'k', 'u', 't']));
      else if (f > 0.45) p.set(x, y, K.dither(x, y, 0.5) ? 'i' : 'l'); // wet stones at the edge
    }
    K.moonOnWater(p, px(17) + Q(8), py(8) + Q(4), (x, y) => wet(x, y) > 0.7);
    K.moonOnWater(p, px(13) + Q(6), py(16), (x, y) => wet(x, y) > 0.7);
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const ch = at(x, y), X = px(x), Y = py(y);
      if (ch === 's') { // the slow ford: shallows, and stepping stones
        for (let j = -2; j < T + 2; j++) for (let k = -2; k < T + 2; k++) { const f = wet(X + k, Y + j); if (f < 0.5) continue; p.set(X + k, Y + j, K.ramp(X + k, Y + j, 0.38 + (f - 0.5) * 0.3 + (K.vnoise(X + k, Y + j, 3) - 0.5) * 0.3, ['u', 'u', 't', 'T'])); } // shallows, following the stream's own banks
        for (const [sx, sy] of [[4, 4], [9, 7], [5, 11], [11, 12], [14, 5]]) { const a = Q(sx), b = Q(sy); p.ellipse(X + a, Y + b, 2, 1, 'l'); p.set(X + a, Y + b - 1, 'L'); p.set(X + a + 1, Y + b + 1, 'k'); }
      }
      if (ch === '=') { // the old bridge: a fallen oak, adzed flat, its root-plate on the east bank and its crown long gone
        for (let k = -Q(3); k < T + Q(3); k++) p.vline(X + k, Y + Q(5), Y + Q(10), k % 4 ? 'R' : 'S');
        p.hline(X - Q(3), X + T + Q(3) - 1, Y + Q(4), 's'); p.hline(X - Q(3), X + T + Q(3) - 1, Y + Q(11), 'k');
        for (let k = 0; k < T; k += Q(5)) p.set(X + k + 2, Y + Q(7), 'I'); // the adze-marks
        for (let j = Q(2); j < Q(13); j++) for (let i = 0; i < Q(4); i++) if (((i - Q(2)) ** 2) / (Q(2) ** 2 + 1) + ((j - Q(7)) ** 2) / (Q(6) ** 2) <= 1) p.set(X + T + Q(3) + i, Y + j, (i + j) % 3 ? 'k' : 'I'); // the root-plate, upended
        for (const [dx, dy] of [[-Q(2), Q(4)], [T, Q(11)]]) K.flowers(p, X + dx, Y + dy, 2); // bracket fungus on the old wood
      }
      if (ch === '.' && x === 0) for (let k = 0; k < T; k += 3) p.set(X + Q(4) + (k % 7), Y + k, 'V'); // the steadings path, going on west
    }
    // ---------------------------------------------------------------- the old wood (woodkit.js): walkable, so single trees
    // with the floor between them; yew more than oak, close and dark; old landmarks the Folk would know the way by
    const woodTiles = []; for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') woodTiles.push([x, y]);
    WK.woodFloor(p, T, woodTiles, 9);
    // the steadings path, west: a worn trail winding in out of the far wood across the glade
    WK.trail(p, T, [[-0.5, 11.4], [0.8, 11.1], [1.6, 11.7], [2.6, 11.4]], Q(3), { seed: 4 });
    // knolls, each with an old carved stone
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') { const X = px(x) + T / 2, Y = py(y) + Q(7); K.shadowBlob(p, X, Y + Q(4), Q(8), Q(4)); p.ellipse(X, Y + Q(4), Q(7), Q(4), 'g'); p.ellipse(X + 1, Y + Q(3), Q(4), Q(2), 'G'); K.sunStone(p, X - Q(2), Y + Q(2), Q(3)); }
    // landmarks, on the ground (nothing here stands on a tile that holds anything, and none of them blocks a step)
    { // the great fallen oak: down across the south wood, root-plate upended at its east end, moss along its back
      const ax = px(23) + Q(10), ay = py(15) + Q(10), bx = px(28) + Q(2), by = py(17) + Q(2), n = Math.hypot(bx - ax, by - ay);
      K.shadowBlob(p, (ax + bx) / 2, (ay + by) / 2 + Q(4), n / 2, Q(5));
      for (let s = 0; s <= n; s++) { const cx = Math.round(ax + ((bx - ax) * s) / n), cy = Math.round(ay + ((by - ay) * s) / n), r = Math.round(Q(3.2) - (s / n) * Q(1.2));
        for (let j = -r; j <= r; j++) p.set(cx, cy + j, j === -r ? (s % 3 ? 'g' : 'G') : j < -r + 2 ? 'h' : j > r - 1 ? 'K' : (s + j) % 5 ? 'I' : 'k'); }
      for (let j = -Q(7); j <= Q(5); j++) for (let i = -Q(2); i <= Q(3); i++) if ((i * i) / (Q(3) ** 2) + (j * j) / (Q(7) ** 2) <= 1) p.set(bx + i, by + j - Q(2), (i + j) % 3 ? 'k' : 'I'); // the root-plate
      for (let r = 0; r < 5; r++) p.line(bx + Q(2), by - Q(6) + r * Q(2.5), bx + Q(5) + (r % 2) * Q(2), by - Q(7) + r * Q(3), 'I'); // its roots in the air
      K.flowers(p, ax + Q(6), ay - Q(4), 2); K.flowers(p, ax + Q(18), ay + Q(1), 2); // bracket fungus
    }
    const roots = (X, Y, flip) => { for (let r = 0; r < 4; r++) { const a = (r - 1.5) * 0.6, l = Q(5) + (r % 2) * Q(2); p.line(X, Y, X + Math.round(Math.cos(a) * l) * flip, Y + Math.round(Math.sin(a) * l * 0.6) + Q(2), r % 2 ? 'I' : 'k'); p.line(X, Y + 1, X + Math.round(Math.cos(a) * l) * flip, Y + Math.round(Math.sin(a) * l * 0.6) + Q(2) + 1, 'K'); } };
    roots(px(17) + Q(12), py(4) + Q(10), 1); roots(px(12) + Q(4), py(16) + Q(8), -1); roots(px(15) + Q(13), py(9) + Q(6), 1); // root-tangles on the stream's banks
    { // a standing stone at the south glade's edge, taller than a man, lichened on the moon's side
      const X = px(4) + Q(6), Y = py(17) + Q(14); K.shadowBlob(p, X + Q(2), Y + 1, Q(5), Q(2));
      for (let j = 0; j < Q(15); j++) { const w = Q(3) - (j > Q(12) ? 1 : 0); for (let i = -w; i <= w; i++) p.set(X + i, Y - j, i === -w ? 'k' : i > w - 2 ? (j % 4 ? 'L' : 'G') : (j + i) % 6 ? 'l' : 'i'); }
      p.set(X, Y - Q(15), 'l'); p.hline(X - 1, X + 1, Y - Q(9), 'I'); p.set(X, Y - Q(10), 'I'); // a carved ring
    }
    { // the ruin in the north glade: a fallen shrine of the old makers, walls knee-high, a drum rolled into the grass
      const wall = (x0, y0, x1, y1) => { for (let X = x0; X <= x1; X++) for (let Y = y0; Y <= y1; Y++) { const top = Y < y0 + Q(3); p.set(X, Y, top ? ((X + Y) % 3 ? 'G' : 'g') : (X >> 2) % 2 === (Y >> 2) % 2 ? 'l' : 'i'); } p.hline(x0, x1, y1 + 1, 'K'); };
      K.shadowBlob(p, px(24) + Q(8), py(4) + Q(14), Q(22), Q(6));
      wall(px(23) + Q(6), py(3) + Q(12), px(23) + Q(10), py(4) + Q(12)); wall(px(23) + Q(6), py(4) + Q(8), px(24) + Q(4), py(4) + Q(12));
      wall(px(25) + Q(10), py(5) + Q(6), px(26) + Q(8), py(5) + Q(10));
      K.columnDrum(p, px(24) + Q(6), py(5) + Q(4), Q(9)); K.flowers(p, px(24) + Q(12), py(4) + Q(6), 1);
    }
    { // a spring-pool under the trees by the south-east glade: black water, the moon in it, stones round its lip
      const X = px(31) + Q(5), Y = py(20) + Q(12), rx = Q(5), ry = Q(3);
      for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - 1; i <= rx + 1; i++) { const d = (i * i) / (rx * rx) + (j * j) / (ry * ry); if (d > 1.35) continue; p.set(X + i, Y + j, d > 1 ? (K.dither(X + i, Y + j, 0.5) ? 'l' : 'i') : K.ramp(X + i, Y + j, 0.2 + (j < 0 ? 0 : 0.1) - d * 0.1, ['K', 'k', 'u'])); }
      p.hline(X - 1, X + 1, Y - 1, 'U'); p.set(X, Y - 2, 'T');
    }
    // the trees: small enough that the floor shows; ancient oaks, older than the wood round them, for the Folk to steer by
    const trees = WK.woodTrees(T, woodTiles, (x, y, n) => (n % 5 < 3 ? 'yew' : 'oakcool'), { sparse: (x, y) => h2(x * 3, y) % 6 === 0 });
    const ANCIENT = [[6, 8], [31, 4], [30, 14], [10, 20]];
    for (const [x, y] of ANCIENT) trees.push([px(x) + T / 2, py(y) + Q(4), 0, 'ancient', x * 31 + y]);
    trees.sort((a, b) => a[1] - b[1]);
    for (const [X, Y, r, kind, seed] of trees) {
      if (kind === 'ancient') { K.shadowBlob(p, X - Q(2), Y + Q(10), Q(16), Q(7)); K.oak(p, X, Y, 2.1 * T / 16, { wist: true, seed, cool: false }); continue; } // warmer than the wood round it: something to steer by
      WK.crown(p, X, Y, r, kind, seed);
      const x = Math.floor(X / T), y = Math.floor((Y + Q(3)) / T);
      if (kind !== 'yew' && seed % 4 === 0 && ['.', '~', '='].includes(at(x - 1, y) || at(x, y + 1))) K.wisteria(p, X - 2, Y + r - 2, 2, Q(6), seed); // wisteria where the wood opens
    }
    // star-flowers and mushrooms in the glades
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '.' && (x < 33 || h2(x, y) % 4 === 0)) { const n = h2(x * 3, y * 5); K.flowers(p, px(x) + Q(4) + (n % Q(8)), py(y) + Q(5) + (n % Q(6)), n % 2); if (n % 3 === 0) K.flowers(p, px(x) + Q(11), py(y) + Q(12), 2); }
    K.vignette(p, Q(26));
    return p;
  }

  let PIC = null, STATE = null, STATE_T = null, FIRE = null, FIRE_K = null;
  const canvas = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; };
  /** the ways opened and the ash: changes only when the ground does */
  const groundState = (t) => {
    const q = new Pix(W, H);
    for (let i = 0; i < t.length; i++) {
      const ch = t[i], x = i % TW, y = (i / TW) | 0, X = px(x), Y = py(y);
      if (ch === '-' && rows[y][x] === 'f') { // a way opened under the trees: the canopy stays, the ground under it is trodden
        for (let j = -Q(3); j < T + Q(3); j++) for (let k = 0; k < T; k++) { // winding (woodkit.js wind), never a ruled line along the row
          const e = Math.abs(j - T / 2 - WK.wind(T, X + k, 2)) + (K.vnoise(X + k, Y + j, 3) - 0.5) * Q(3); if (e > Q(4.5)) continue;
          q.set(X + k, Y + j, e > Q(3.5) ? 'k' : K.ramp(X + k, Y + j, 0.55 - (e / Q(1)) * 0.08 + (K.vnoise(X + k, Y + j, 2.5) - 0.5) * 0.3, ['I', 'x', 'l', 'v', 'L']));
        }
        if (h2(x, y) % 2) K.flowers(q, X + Q(4) + (h2(y, x) % Q(8)), Y + T / 2 + WK.wind(T, X + Q(6), 2) - Q(7), 0); // a star-flower by the path
      } else if (ch === 'a') WK.ashTile(q, T, x, y, (xx, yy) => xx >= 0 && yy >= 0 && xx < TW && yy < TH && t[yy * TW + xx] === 'a', rows[y][x] === 'f', 5); // grey drift over char, embers, the snags
    }
    const cv = canvas(W, H); q.draw(cv.getContext('2d'), 0, 0); return cv;
  };
  /** the fire, one frame: an ember bed that spills past the tile's edge, tongues that taper and move, sparks going up */
  const fireFrame = (t, f) => {
    let x0 = TW, y0 = TH, x1 = -1, y1 = -1;
    for (let i = 0; i < t.length; i++) if (t[i] === 'b') { const x = i % TW, y = (i / TW) | 0; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    if (x1 < 0) return null;
    const ox = px(x0) - Q(3), oy = py(y0) - Q(22), q = new Pix(px(x1 - x0 + 1) + Q(6), py(y1 - y0 + 1) + Q(26));
    for (let i = 0; i < t.length; i++) if (t[i] === 'b') { const x = i % TW, y = (i / TW) | 0; WK.fireTile(q, T, px(x) - ox, py(y) - oy, x, y, f, { tree: rows[y][x] === 'f' }); }
    const cv = canvas(q.w, q.h); q.draw(cv.getContext('2d'), 0, 0); return { cv, ox, oy };
  };

  return {
    T, W, H,
    draw(c, now, B) {
      if (!PIC) { PIC = canvas(W, H); paint().draw(PIC.getContext('2d'), 0, 0); }
      c.drawImage(PIC, 0, 0);
      const t = B && B.M && B.M.w === TW ? B.M.t : null; if (!t) return;
      if (t !== STATE_T) { STATE = groundState(t); STATE_T = t; FIRE_K = null; }
      c.drawImage(STATE, 0, 0);
      const f = Math.floor(now / 110), k = f + '|' + t.length;
      if (FIRE_K !== k || !FIRE) { FIRE = t.includes('b') ? fireFrame(t, f) : null; FIRE_K = k; }
      if (FIRE) c.drawImage(FIRE.cv, FIRE.ox, FIRE.oy);
    },
    front: () => {},
    // embers and smoke where the fire is lit (below the ridge, row 6); a few fireflies in the glades
    ambience: { weather: ['embers'], smoke: [[px(9), py(6)], [px(22), py(6)], [px(31), py(6)]], wind: 0.5, fireflies: 8 },
    focus: [px(34) - 200, py(11) + T / 2 - 112],
  };
}
