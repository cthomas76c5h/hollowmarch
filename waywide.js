// The way under the leaves, expanded (rules/wide-hollowway.js; docs/EXPANSION.md), painted natively at a tile pitch of
// T (20). The old wood's own hand (hollowwood.js paintWay), on the longer ground: holly and yew close-set, the stream
// down from the north with the fallen oak across it on Rook's way and the stepping stones of the slow ford to the south,
// glades with star-flowers, knolls with the old carved sun-stones, the village's ash-dusted west edge to the east and the
// steadings path to the west. The storybook night: lilac moonlight from the upper right, violet shade, nothing warm but
// fire. What the battle does to the ground (Rook's ways opening, the fire and its ash) is drawn from B.M.t each frame.
import * as K from './paintkit.js';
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
    K.ground(p, (X, Y) => wood(X, Y) * 1.1, { heather: 0.6, seed: 9 });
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
        for (let j = 1; j < T - 1; j++) for (let k = 1; k < T - 1; k++) p.set(X + k, Y + j, K.ramp(X + k, Y + j, 0.45 + (K.vnoise(X + k, Y + j, 3) - 0.5) * 0.4, ['u', 't', 'T']));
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
    // the old wood: more yew than the village's, close and dark; an oak with wisteria where a glade or the stream opens it
    const trees = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const ch = at(x, y); if (ch !== 'f' && ch !== 'h') continue;
      const n = h2(x * 5 + 1, y * 3 + 2), m = h2(y * 7 + 3, x * 11 + 1);
      // set off the tile's centre, by more than the old ±2: one tree a tile reads as a grid at this size
      trees.push([px(x) + T / 2 + (n % Q(10)) - Q(5), py(y) + Q(7) + (m % Q(10)) - Q(5), ch, x, y, n]);
      // and about a third of the wood has a smaller one between, so the crowns run together
      if (ch === 'f' && n % 3 === 0) trees.push([px(x) + (m % T), py(y) + T - Q(2) + (n % Q(4)), 'young', x, y, m]);
    }
    trees.sort((a, b) => a[1] - b[1]);
    // the understorey first: holly and bracken in the dark between the trunks, so the floor is not bare in rows
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') for (let k = 0; k < 3; k++) {
      const X = px(x) + (h2(x + k * 7, y) % T), Y = py(y) + (h2(y + k * 5, x) % T); K.leafClump(p, X, Y, Q(2) + (k % 2), { cool: true, seed: x * 13 + y * 7 + k });
    }
    for (const [X, Y, ch, x, y, n] of trees) {
      if (ch === 'h') { K.shadowBlob(p, X, Y + Q(4), Q(8), Q(4)); p.ellipse(X, Y + Q(4), Q(7), Q(4), 'g'); p.ellipse(X + 1, Y + Q(3), Q(4), Q(2), 'G'); K.sunStone(p, X - Q(2), Y + Q(2), Q(3)); continue; } // a knoll, and an old carved stone on it
      if (ch === 'young') { if (n % 2) K.yew(p, X, Y, Q(4), n); else K.oak(p, X, Y, 0.8 * T / 16, { seed: n, cool: true }); continue; }
      if ((x * 3 + y + (n % 2)) % 3) K.yew(p, X, Y, Q(5) + (n % 3), x * 7 + y);
      else K.oak(p, X, Y, (1.05 + (n % 4) * 0.12) * T / 16, { wist: (['.', '~', '='].includes(at(x - 1, y)) || ['.', '~'].includes(at(x, y + 1))) && n % 2 === 0, seed: x * 31 + y, cool: true });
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
        for (let j = Q(2); j < T - Q(2); j++) for (let k = 0; k < T; k++) {
          const e = Math.abs(j - T / 2) + (K.vnoise(X + k, Y + j, 3) - 0.5) * Q(4); if (e > Q(5)) continue;
          q.set(X + k, Y + j, e > Q(4) ? 'k' : K.ramp(X + k, Y + j, 0.55 - (e / Q(1)) * 0.08 + (K.vnoise(X + k, Y + j, 2.5) - 0.5) * 0.3, ['I', 'x', 'l', 'v', 'L']));
        }
        if (h2(x, y) % 2) K.flowers(q, X + Q(4) + (h2(y, x) % Q(8)), Y + Q(4), 0); // a star-flower by the path
      } else if (ch === 'a') { // ash: grey drift over black, feathered into the ground round it; the wood's snags still standing
        const ashAt = (xx, yy) => xx >= 0 && yy >= 0 && xx < TW && yy < TH && t[yy * TW + xx] === 'a';
        for (let j = -Q(3); j < T + Q(3); j++) for (let k = -Q(3); k < T + Q(3); k++) {
          const out = j < 0 || k < 0 || j >= T || k >= T;
          if (out) { const nx = x + (k < 0 ? -1 : k >= T ? 1 : 0), ny = y + (j < 0 ? -1 : j >= T ? 1 : 0); if (ashAt(nx, ny)) continue; const d = Math.max(-j, -k, j - T + 1, k - T + 1) / Q(3); if (!K.dither(X + k, Y + j, 0.6 * (1 - d))) continue; }
          q.set(X + k, Y + j, K.ramp(X + k, Y + j, 0.42 + (K.vnoise(X + k, Y + j, 7) - 0.5) * 0.45 + (K.vnoise(X + k, Y + j, 2.5) - 0.5) * 0.2, ['K', 'k', 'I', 'i', 'l']));
        }
        if (h2(X, Y) % 7 === 0) q.set(X + (h2(Y, X) % (T - 2)) + 1, Y + (h2(X, 5) % (T - 2)) + 1, 'D'); // an ember still alive in it
        if (rows[y][x] === 'f') for (let n = 0; n < 1 + (h2(x, y) % 2); n++) { // a snag: what the fire left of a yew or an oak, black, with a grey lit edge
          const sx = X + Q(3) + (h2(y + n * 7, x) % Q(11)), top = Y - Q(6) + (h2(x + n, 9) % Q(6)), foot = Y + Q(9) + (h2(x, y + n) % Q(4));
          q.set(sx - 1, foot + 1, 'K'); q.set(sx + 2, foot + 1, 'K'); q.vline(sx, top, foot, 'K'); q.vline(sx + 1, top + 1, foot, 'k'); q.set(sx + 1, top, 'I');
          if (h2(x, y + n) % 2) { q.hline(sx - Q(3), sx, top + Q(4), 'K'); q.set(sx - Q(3), top + Q(3), 'k'); } else { q.hline(sx + 1, sx + Q(3), top + Q(3), 'K'); q.set(sx + Q(3), top + Q(2), 'I'); }
        }
      }
    }
    const cv = canvas(W, H); q.draw(cv.getContext('2d'), 0, 0); return cv;
  };
  /** the fire, one frame: an ember bed that spills past the tile's edge, tongues that taper and move, sparks going up */
  const fireFrame = (t, f) => {
    let x0 = TW, y0 = TH, x1 = -1, y1 = -1;
    for (let i = 0; i < t.length; i++) if (t[i] === 'b') { const x = i % TW, y = (i / TW) | 0; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    if (x1 < 0) return null;
    const ox = px(x0) - Q(3), oy = py(y0) - Q(22), q = new Pix(px(x1 - x0 + 1) + Q(6), py(y1 - y0 + 1) + Q(26));
    for (let i = 0; i < t.length; i++) {
      if (t[i] !== 'b') continue;
      const x = i % TW, y = (i / TW) | 0, X = px(x) - ox, Y = py(y) - oy, gx = px(x), gy = py(y);
      for (let j = -2; j < T + 2; j++) for (let k = -2; k < T + 2; k++) {
        const e = K.vnoise(gx + k, gy + j, 3, f >> 2) - (Math.max(0, -j, j - T + 1, -k, k - T + 1) * 0.18);
        if (e > 0.62) q.set(X + k, Y + j, 'E'); else if (e > 0.48) q.set(X + k, Y + j, 'D'); else if (e > 0.4 && K.dither(X + k, Y + j, 0.5)) q.set(X + k, Y + j, 's');
      }
      for (let n = 0; n < 3; n++) {
        const fx = X + Q(3) + ((n * 5 + h2(x, n)) % Q(10)), hgt = Q(7) + ((f + n * 3 + x) % Q(6)), sway = Math.sin((f + n * 5 + x) / 2) * 1.5;
        for (let j = 0; j < hgt; j++) {
          const u = j / hgt, w = Math.max(0, Math.round((1 - u) * 2.2 * T / 16)), cx = Math.round(fx + sway * u);
          for (let i2 = -w; i2 <= w; i2++) q.set(cx + i2, Y + T - Q(3) - j, u > 0.75 ? 'F' : Math.abs(i2) < w ? (u > 0.4 ? 'F' : 'E') : 'D');
        }
        q.set(Math.round(fx + sway), Y + T - Q(4) - hgt, 'w');
      }
      for (let n = 0; n < 3; n++) { const sy = Y - ((f * 2 + n * 9 + x * 5) % Q(22)), sx = X + Q(6) + n * 2 + Math.round(Math.sin((f + n * 7) / 4) * 2); q.set(sx, sy, n % 2 ? 'E' : 'L'); }
    }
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
