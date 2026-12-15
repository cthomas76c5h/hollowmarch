// The forty-seventh village, expanded (rules/wide-hollowwood.js; docs/EXPANSION.md), painted natively at a tile pitch of
// T (20) in the original's hand (hollowwood.js): the storybook night, lilac moonlight from the upper right, violet shade,
// and the only warm things the doors, the lanterns and the fire. The round houses with turf roofs, the hollow oak of the
// elders' long-house, the sun-disc shrine, the brook with the moon in it, the old wood of oaks and yews with wisteria
// where it comes down to the village. New: the old wood behind the long-house and the forest road through it, the
// brook-head glade, heath and meadow with knolls, the skeps by the bee-keeper's, the weaver's frame, the smith's
// woodpile, a cairn on the heath. What the battle does to the ground (the fire, the ash, the flooded ditch) is drawn
// each frame from the battle's own tiles, as before; only the burning tiles are redrawn every frame.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH, COUNTING } from './rules/wide-hollowwood.js';
const HM = window.HM;
const { Pix, SHADE } = HM;

export function makeHollowwoodWide(T = 20) {
  const W = TW * T, H = TH * T, k = T / 16, Q = (n) => Math.round(n * k);
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const px = (x) => Math.round(x * T), py = (y) => Math.round(y * T);
  const ss = (u) => u * u * (3 - 2 * u);
  const h2 = K.h2;
  /** a smooth 0..1 field over the tiles that match test */
  const field = (test) => {
    const g = (x, y) => (test(at(Math.max(0, Math.min(TW - 1, x)), Math.max(0, Math.min(TH - 1, y)))) ? 1 : 0);
    return (X, Y) => {
      const fx = (X + Math.sin(Y / 6) * 3) / T - 0.5, fy = Y / T - 0.5;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), w = ss(fy - y0);
      const a = g(x0, y0), b = g(x0 + 1, y0), c = g(x0, y0 + 1), d = g(x0 + 1, y0 + 1);
      return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
    };
  };
  const BROOK = 9; // the brook's column
  const LONGHOUSE = [6, 13], SHRINE = [13, 11];
  const LANTERNS = [[23, 11], [17, 13], [8, 6], [8, 16], [4, 13], [33, 12]];

  function paint() {
    const p = new Pix(W, H);
    const wood = field((c) => c === 'f'), wet = field((c) => c === '~' || c === 's' || c === '=');
    // ---------------------------------------------------------------- turf and heather, darker where the wood leans over
    K.ground(p, (X, Y) => Math.max(0, wood(X, Y) - 0.15) * 1.2, { heather: 0.62, seed: 3 });
    // knolls: a rise of turf, lit on the moon's side, heather on its crown
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x) + T / 2, Y = py(y) + T / 2 + Q(2), r = Q(9);
      K.shadowBlob(p, X, Y + Q(2), r, Q(5));
      for (let j = -Q(6); j <= Q(4); j++) for (let i = -r; i <= r; i++) {
        const d = (i * i) / (r * r) + (j * j) / (Q(6) * Q(6)); if (d > 1) continue;
        const l = (i * 0.5 - j * 0.9) / r;
        p.set(X + i, Y + j, K.ramp(X + i, Y + j, 0.45 + l * 0.35 - d * 0.15 + (K.vnoise(X + i, Y + j, 4) - 0.5) * 0.2, d < 0.3 ? ['I', 'l', 'i', 'L'] : ['u', 'h', 't', 'g', 'G']));
      }
    }

    // ---------------------------------------------------------------- the paths: trodden earth, moon-pale, pebbled
    const lane = (pts, w) => {
      for (let s = 0; s + 1 < pts.length; s++) {
        const [ax, ay] = pts[s].map((v) => v * T), [bx, by] = pts[s + 1].map((v) => v * T), n = Math.ceil(Math.hypot(bx - ax, by - ay));
        for (let s2 = 0; s2 <= n; s2++) {
          const cx = Math.round(ax + ((bx - ax) * s2) / n), cy = Math.round(ay + ((by - ay) * s2) / n);
          for (let j = -w; j <= w; j++) for (let i = -w - 1; i <= w + 1; i++) {
            const d = Math.hypot(i / (w + 1), j / w); if (d > 1) continue;
            const X = cx + i, Y = cy + j; if (d > 0.8 && !K.dither(X, Y, 0.5)) continue;
            p.set(X, Y, K.ramp(X, Y, 0.45 + (K.vnoise(X, Y, 4) - 0.5) * 0.5 + (j < 0 ? 0.1 : -0.05), ['x', 'l', 'v', 'L', 'V']));
          }
        }
      }
    };
    const W5 = Q(5), W3 = Q(3), W2 = Q(2);
    lane([[-0.5, 13.5], [2.5, 13.4], [5, 13.6], [6.5, 13.5]], W3); // the forest road, in through the old wood from the west
    lane([[7, 13.5], [10, 13.45], [14, 13.6], [18, 13.4], [24, 13.55], [30, 13.45], [TW + 0.5, 13.5]], W5); // the road east, through the ford
    lane([[9.5, 8.5], [13, 8.4], [17, 8.6], [21.2, 8.5]], W3); // the north lane, from the footbridge to the wood
    lane([[9.5, 18.5], [12, 18.5], [15.4, 18.6]], W3); // the south lane
    lane([[18.5, 11.2], [18.5, 13.2]], W2); // the shrine path, up from the road
    lane([[8.5, -0.5], [8.4, 2.5], [8.6, 4.5], [8.2, 7.6], [9, 8.5]], W2); // the brook-head track, down the brook's east bank
    lane([[13.5, 11.8], [14.4, 13]], W2);
    lane([[15.5, 6.8], [15.6, 8.2]], W2); lane([[16.5, 14.4], [16.6, 13.6]], W2); lane([[20.5, 10.7], [20.4, 9]], W2); lane([[20.5, 17.4], [20.5, 18.4]], W2);
    for (let n = 0; n < Math.round(W * H / 640); n++) { const X = h2(n, 7) * 3 % W, Y = h2(7, n) * 5 % H, c = p.get(X, Y); if (c === 'v' || c === 'L') p.set(X, Y, n % 3 ? 'x' : 'V'); } // pebbles

    // ---------------------------------------------------------------- the brook: dark and slow, the moon lying in it
    for (let y = 0; y < H; y++) for (let x = px(BROOK - 1); x < px(BROOK + 2); x++) {
      const f = wet(x, y), ford = at(BROOK, Math.max(0, Math.min(TH - 1, (y / T) | 0))) === 's';
      if (f > 0.55) p.set(x, y, ford ? K.ramp(x, y, 0.55 + (K.vnoise(x, y, 3) - 0.5) * 0.4, ['u', 't', 'T', 'U']) : K.ramp(x, y, 0.25 + (f - 0.55) * 0.3 + (K.vnoise(x, y, 6) - 0.5) * 0.3, ['K', 'k', 'u', 't']));
      else if (f > 0.45) p.set(x, y, K.dither(x, y, 0.5) ? 'i' : 'l'); // wet stones at the edge
    }
    for (const cy of [py(4), py(11), py(21)]) K.moonOnWater(p, px(BROOK) + T / 2, cy, (x, y) => wet(x, y) > 0.7 && at(BROOK, Math.max(0, Math.min(TH - 1, (y / T) | 0))) === '~');
    for (let n = 0; n < 12; n++) { const x = px(BROOK) + (n % 2 ? Q(1) : T - Q(2)), y = (h2(n, 11) * 7) % H; p.ellipse(x, y, 2, 1, 'l'); p.set(x - 1, y - 1, 'L'); p.set(x + 1, y + 1, 'g'); } // stones, mossed

    const shadow = (pts) => { const q = new Pix(W, H); q.poly(pts, 'K'); let x0 = W, y0 = H, x1 = 0, y1 = 0; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } p.tint(SHADE, (x, y) => !!q.get(x, y), Math.max(0, x0 | 0), Math.max(0, y0 | 0), Math.min(W - 1, x1 | 0), Math.min(H - 1, y1 | 0)); };
    // footbridges: old planks, silver with age, a rail on the moon's side
    for (const fy of [8, 18]) { const X0 = px(BROOK) - Q(3), Y = py(fy), L = T + Q(6);
      shadow([[X0, Y + T - Q(3)], [X0 + L, Y + T - Q(3)], [X0 + L + 2, Y + T], [X0 + 2, Y + T]]);
      for (let x = X0; x < X0 + L; x++) p.vline(x, Y + Q(4), Y + T - Q(4), (x >> 2) % 2 ? 'l' : 'L');
      p.hline(X0, X0 + L - 1, Y + Q(3), 'm'); p.hline(X0, X0 + L - 1, Y + T - Q(3), 'k');
      for (let x = X0 + 2; x < X0 + L; x += Q(4)) p.set(x, Y + T / 2, 'I');
      for (const x of [X0, X0 + L - 1]) p.vline(x, Y + Q(1), Y + Q(4), 'I'); }

    // ---------------------------------------------------------------- the round houses: turf roofs, a lit door, a pool of warm light
    const house = (x, y, counting) => {
      const X = px(x) + T / 2, Y = py(y) + T - Q(3);
      K.warmPool(p, X - 1, Y + Q(2), Q(12), 0.85);
      shadow([[X + Q(7), Y - Q(15)], [X + Q(16), Y - Q(6)], [X + Q(13), Y + Q(2)], [X - Q(7), Y + Q(2)]]);
      const wr = Q(7), wh = Q(4);
      for (let j = -Q(6); j <= 0; j++) for (let i = -wr; i <= wr; i++) if ((i * i) / (wr * wr) + ((j + wh - 1) * (j + wh - 1)) / (wh * wh + 4) <= 1) p.set(X + i, Y + j, ((i + 9) >> 1) % 2 ? 'r' : (i > 2 ? 'R' : 's')); // wattle
      const rr = Q(10) + 1, rv = Q(6), cy = -Q(10);
      for (let j = cy - rv; j <= -Q(3); j++) for (let i = -rr; i <= rr; i++) { // the turf roof: a dark eave, then thatch-and-turf lit from the upper right
        const d = (i * i) / (rr * rr) + ((j - cy) * (j - cy)) / (rv * rv); if (d > 1) continue;
        if (d > 0.84) { p.set(X + i, Y + j, j > cy ? 'K' : 'k'); continue; }
        const l = (i * 0.5 - (j - cy) * 0.9) / Q(8), straw = (i + j * 2) % 4 === 0;
        p.set(X + i, Y + j, straw ? (l > 0.1 ? 'V' : 'v') : K.ramp(X + i, Y + j, 0.5 + l * 0.4, counting ? ['u', 't', 'T', 'U'] : ['x', 'v', 'G', 'H']));
      }
      if (!counting) { K.flowers(p, X + Q(4), Y - Q(12), 0); K.flowers(p, X - Q(4), Y - Q(9), 1); }
      p.set(X, Y + cy - rv + 1, 'I'); p.set(X + 1, Y + cy - rv, 'L'); p.set(X, Y + cy - rv - 1, 'l'); // a thread of smoke from the smoke-hole
      p.rect(X - 2, Y - Q(5), 4, Q(5), 'E'); p.rect(X - 1, Y - Q(4), 2, Q(4), 'F'); p.set(X - 2, Y - Q(5), 'r'); // the door, firelit from within
      p.hline(X - 3, X + 2, Y, 'k');
      if (counting) for (let n = 0; n < 6; n++) { p.vline(X + Q(4) + n, Y - Q(7), Y - 1 + (n % 2), ['v', 'x', 'V', 'L', 'R', 'x'][n]); p.set(X + Q(4) + n, Y - 3 - (n % 3), 'w'); } // cords of knots
    };
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'v') house(x, y, x === COUNTING[0] && y === COUNTING[1]);

    // the village's things, out on the new ground: none of them stands on a tile that holds anything
    { // skeps by the bee-keeper's, on a bench
      const X = px(18) + Q(4), Y = py(19) + Q(4);
      p.hline(X - 1, X + Q(14), Y + Q(7), 'k'); p.hline(X - 1, X + Q(14), Y + Q(6), 'r');
      for (const dx of [0, Q(5), Q(10)]) for (let j = 0; j < Q(6); j++) { const w = Math.round(Q(2.5) * Math.sqrt(1 - ((Q(6) - j) / Q(6)) ** 2) + 1); for (let i = -w; i <= w; i++) p.set(X + dx + Q(2) + i, Y + j, j % 2 ? 'v' : i > 0 ? 'V' : 'x'); }
    }
    { // the weaver's frame, a cloth half-woven on it
      const X = px(16) + Q(4), Y = py(5) + Q(6);
      p.vline(X, Y, Y + Q(10), 'I'); p.vline(X + Q(10), Y, Y + Q(10), 'I'); p.hline(X, X + Q(10), Y, 'r'); p.hline(X, X + Q(10), Y + Q(8), 'r');
      for (let j = 1; j < Q(8); j++) for (let i = 1; i < Q(10); i++) if (j > Q(3) || (i + j) % 2) p.set(X + i, Y + j, j > Q(3) ? ((i >> 1) % 2 ? 'a' : 'm') : 'L');
    }
    { // the smith's woodpile, under the eave of the wood
      const X = px(19) + Q(2), Y = py(11) + Q(9);
      for (let r = 0; r < 3; r++) for (let n = 0; n < 4 - r; n++) { const cx = X + n * Q(4) + r * Q(2), cy = Y - r * Q(3); p.ellipse(cx, cy, Q(2), Q(1.5), 'r'); p.set(cx, cy, 'R'); p.set(cx - 1, cy, 's'); }
    }
    { // a cairn on the north heath, older than the village: the counters' first count, the story goes
      const X = px(11) + T / 2, Y = py(3) + T / 2;
      K.shadowBlob(p, X, Y + Q(3), Q(6), Q(3));
      for (const [dx, dy, r] of [[-Q(4), Q(2), Q(3)], [Q(3), Q(2), Q(3)], [0, -Q(1), Q(3)], [0, -Q(5), Q(2)]]) { p.ellipse(X + dx, Y + dy, r, r - 1, 'l'); p.ellipse(X + dx + 1, Y + dy - 1, r - 1, r - 2, 'L'); p.set(X + dx - r + 1, Y + dy, 'i'); }
      K.flowers(p, X + Q(7), Y + Q(4), 0);
    }

    // ---------------------------------------------------------------- the shrine: a sun-disc stone, older than the village; a fallen drum beside it
    { const X = px(SHRINE[0]) + T / 2, Y = py(SHRINE[1]) + T / 2; K.shadowBlob(p, X, Y + Q(3), Q(8), Q(4)); K.sunStone(p, X, Y, Q(7)); p.set(X, Y + Q(8), 'F'); p.set(X, Y + Q(8) - 1, 'E'); K.warmPool(p, X, Y + Q(9), Q(7), 0.5); // a candle at its foot
      K.columnDrum(p, px(SHRINE[0] - 1) + 1, py(SHRINE[1] - 1) + Q(10), Q(10)); }

    // ---------------------------------------------------------------- the old wood: oaks, a few yews; wisteria where it comes down to the village
    const trees = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') {
      const kind = (x * 7 + y * 13) % 5;
      trees.push([px(x) + T / 2 + ((h2(x, y) % 5) - 2), py(y) + Q(7) + ((h2(y, x) % 5) - 2), kind === 0 ? 'yew' : 'oak', x, y]);
    }
    trees.sort((a, b) => a[1] - b[1]);
    for (const [X, Y, kind, x, y] of trees) {
      if (kind === 'yew') { K.yew(p, X, Y, Q(6), x + y); continue; }
      const edge = at(x - 1, y) !== 'f' || at(x, y + 1) !== 'f' || at(x, y - 1) !== 'f'; // where the wood meets the clearing
      K.oak(p, X, Y, 1.25 * k, { wist: edge && h2(x, y) % 3 === 0, seed: x * 31 + y, cool: x > 25 || x < 6 });
    }
    // mushrooms and star-flowers where the wood comes down to the turf
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      if (at(x, y) !== '.' && at(x, y) !== '-') continue;
      const X = px(x), Y = py(y), n = h2(x * 3, y * 5);
      if ((at(x + 1, y) === 'f' || at(x, y - 1) === 'f') && n % 3 === 0) K.flowers(p, X + Q(11), Y + Q(12), 2);
      if (n % 4 === 1) K.flowers(p, X + 3 + (n % Q(11)), Y + 4 + (n % Q(9)), 0);
      if (n % 5 === 2) K.flowers(p, X + Q(9), Y + Q(11), 1);
    }

    // ---------------------------------------------------------------- the elders' long-house: a hollow oak with a door in it, hung with wisteria
    { const X = px(LONGHOUSE[0]) + T / 2, Y = py(LONGHOUSE[1]) + T - Q(4);
      K.warmPool(p, X + Q(6), Y + Q(3), Q(18), 1);
      for (let j = -Q(24); j <= 1; j++) for (let i = -Q(11); i <= Q(12); i++) { // the trunk: wide, buttressed, twisted
        const wdt = Q(9) + Math.round(Math.sin(j / 4) * 1.5) + (j > -Q(3) ? Q(2) : 0); if (Math.abs(i - 1) > wdt) continue;
        const ridge = (i + Math.round(Math.sin(j * 0.45 + i * 0.3) * 2)) & 3, lit = i > Q(3);
        p.set(X + i, Y + j, ridge === 0 ? 'k' : ridge === 1 ? (lit ? 'L' : 'I') : lit ? 'm' : 'l');
      }
      for (let j = -Q(12); j <= 0; j++) for (let i = -Q(3); i <= Q(5); i++) if ((i - 1) * (i - 1) / (Q(3) * Q(3)) + (j + Q(5)) * (j + Q(5)) / (Q(6.5) * Q(6.5)) <= 1) p.set(X + i, Y + j, j > -Q(3) ? 'E' : 'F'); // the doorway, alight
      for (let j = -Q(11); j <= 0; j++) { p.set(X - Q(3), Y + j, 'r'); p.set(X - Q(3) + 1, Y + j, j % 3 ? 'R' : 'r'); } // the door, standing open
      for (const [dx, dy, r] of [[-5, -29, 8], [7, -31, 9], [14, -24, 7], [-10, -22, 6]]) K.leafClump(p, X + Q(dx), Y + Q(dy), Q(r), { seed: dx });
      for (const [dx, dy] of [[-8, -22], [3, -23], [12, -19], [-2, -25]]) K.wisteria(p, X + Q(dx), Y + Q(dy), 3, Q(10), dx);
      for (const [dx, dy] of [[-11, 0], [13, -1]]) K.flowers(p, X + Q(dx), Y + Q(dy), 2); }

    // lanterns on the way in from the road, at the footbridges, on the forest road, and the torch-captain's road
    for (const [x, y] of LANTERNS) K.lantern(p, px(x) + Q(3), py(y) + Q(6));
    // the edges sink into the night (the fireflies are drawn live: fields.js ambience)
    K.vignette(p, Q(26));
    return p;
  }

  let CACHE = null, STATIC = null, staticKey = null;
  const canvasOf = (pix) => { const cv = document.createElement('canvas'); cv.width = pix.w; cv.height = pix.h; pix.draw(cv.getContext('2d')); return cv; };

  /** what the battle has done to the ground and that holds still (the ash, the flooded ditch): cached per state */
  function staticOverlay(t, w) {
    const q = new Pix(W, H);
    for (let i = 0; i < t.length; i++) {
      const ch = t[i]; if (ch !== 'a' && ch !== 's') continue;
      const x = i % w, y = (i / w) | 0, X = px(x), Y = py(y);
      if (ch === 's') { // the fire-ditch, flooded: a line of water under the trees (the brook's own ford is in the picture)
        if (x !== BROOK) for (let j = 0; j < T; j++) for (let kx = 0; kx < T; kx++) { // water along the old ditch: ragged banks, wet stones, a glint
          const AX = X + kx, AY = Y + j, e = Math.abs(kx - T / 2 + 0.5) - (Q(5) + (K.vnoise(AX, AY, 4, 7) - 0.5) * Q(4));
          if (e > 1.5) continue;
          q.set(AX, AY, e > 0 ? (K.dither(AX, AY, 0.5) ? 'i' : 'l') : K.ramp(AX, AY, 0.3 + (K.vnoise(AX, AY, 5, 3) - 0.5) * 0.4 - e * 0.04, ['k', 'u', 't', 'T']));
          if (e < -2 && K.h2(AX, AY) % 41 === 0) { q.set(AX, AY, 'U'); q.set(AX + 1, AY, 'T'); }
        }
        continue;
      }
      // ash: black ground, grey drift, a stump
      for (let j = 0; j < T; j++) for (let kx = 0; kx < T; kx++) q.set(X + kx, Y + j, K.ramp(X + kx, Y + j, 0.35 + (K.vnoise(X + kx, Y + j, 4) - 0.5) * 0.5, ['K', 'k', 'I', 'i']));
      if (h2(X, Y) % 9 === 0) q.set(X + (h2(Y, X) % (T - 2)) + 1, Y + (h2(X, 5) % (T - 2)) + 1, 'D'); // an ember still alive in it
      if (rows[y][x] === 'f' && h2(x, y) % 3 === 0) { const sx = X + Q(3) + (h2(y, x) % Q(9)), sy = Y + Q(4) + (h2(x, 9) % Q(6)); q.rect(sx, sy, Q(2), Q(4), 'K'); q.set(sx, sy - 1, 'I'); q.set(sx + Q(2), sy + Q(3), 'k'); } // a stump
      else if (rows[y][x] === 'v') { // what was a round house: a ring of charred stakes round the hearth-stone
        for (let n = 0; n < 10; n++) { const a = (n / 10) * Math.PI * 2, sx = Math.round(X + T / 2 + Math.cos(a) * Q(6)), sy = Math.round(Y + T / 2 + Math.sin(a) * Q(4)); q.rect(sx, sy - Q(2), 1, Q(3), 'K'); q.set(sx, sy - Q(2) - 1, 'I'); }
        q.ellipse(X + T / 2, Y + T / 2, Q(2), Q(1), 'i');
      }
    }
    return canvasOf(q);
  }

  /** the burning tiles: an ember bed that spills past the tile's edge, tongues of flame that taper and move, sparks */
  function burning(c, now, t, w) {
    const f = Math.floor(now / 110), lit = [];
    for (let i = 0; i < t.length; i++) if (t[i] === 'b') lit.push(i);
    if (!lit.length) return;
    let x0 = TW, y0 = TH, x1 = 0, y1 = 0;
    for (const i of lit) { const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const ox = px(x0) - 3, oy = py(y0) - Q(24), q = new Pix(px(x1 + 1) + 3 - ox, py(y1 + 1) + 3 - oy);
    for (const i of lit) {
      const x = i % w, y = (i / w) | 0, X = px(x) - ox, Y = py(y) - oy, AX = px(x), AY = py(y);
      for (let j = -2; j < T + 2; j++) for (let kx = -2; kx < T + 2; kx++) {
        const e = K.vnoise(AX + kx, AY + j, 3, f >> 2) - (Math.max(0, -j, j - T + 1, -kx, kx - T + 1) * 0.18);
        if (e > 0.62) q.set(X + kx, Y + j, 'E'); else if (e > 0.48) q.set(X + kx, Y + j, 'D'); else if (e > 0.4 && K.dither(AX + kx, AY + j, 0.5)) q.set(X + kx, Y + j, 's');
      }
      for (let n = 0; n < 3; n++) {
        const fx = X + Q(3) + ((n * 6 + h2(x, n)) % Q(12)), hgt = Q(8) + ((f + n * 3 + x) % Q(7)), sway = Math.sin((f + n * 5 + x) / 2) * 1.5;
        for (let j = 0; j < hgt; j++) {
          const tt = j / hgt, wd = Math.max(0, Math.round((1 - tt) * 2.6)), cx = Math.round(fx + sway * tt);
          for (let i2 = -wd; i2 <= wd; i2++) q.set(cx + i2, Y + T - Q(3) - j, tt > 0.75 ? 'F' : Math.abs(i2) < wd ? (tt > 0.4 ? 'F' : 'E') : 'D');
        }
        q.set(Math.round(fx + sway), Y + T - Q(4) - hgt, 'w');
      }
      for (let n = 0; n < 3; n++) { const sy = Y - ((f * 2 + n * 9 + x * 5) % Q(26)), sx = X + Q(7) + n * 2 + Math.round(Math.sin((f + n * 7) / 4) * 2); q.set(sx, sy, n % 2 ? 'E' : 'L'); }
    }
    q.draw(c, ox, oy);
  }

  /** what the battle has done to the ground: the ditch flooded, the fire and its ash */
  function overlay(c, now, B) {
    if (!B || !B.M) return;
    const t = B.M.t, w = B.M.w, key = t.replace(/[^as]/g, '.');
    if (key !== staticKey) { staticKey = key; STATIC = /[as]/.test(key) ? staticOverlay(t, w) : null; }
    if (STATIC) c.drawImage(STATIC, 0, 0);
    burning(c, now, t, w);
  }

  return {
    T, W, H,
    draw(c, now, B) { if (!CACHE) CACHE = canvasOf(paint()); c.drawImage(CACHE, 0, 0); overlay(c, now, B); },
    front: () => {},
    // embers on the wind, smoke from the wood the Ashen Hand fired, the fireflies of the old wood
    ambience: { weather: ['embers'], smoke: [[px(27) + T / 2, py(6)], [px(27) + T / 2, py(19)], [px(30), py(11)]], wind: 0.4, fireflies: 14,
      lights: [{ x: px(LONGHOUSE[0]) + T / 2, y: py(LONGHOUSE[1]) + T / 2, r: Q(20), c: 'E', flicker: 0.2 }] },
    // the opening view: the long-house and the brook, the village going off east toward the smoke
    focus: [0, py(13) - 112],
  };
}
