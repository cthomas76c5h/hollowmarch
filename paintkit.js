// The storybook night (docs/DIRECTION.md, "Art direction"): shared brushes for painting fields in the feeling of the
// director's reference image. Lilac moonlight from the upper right; violet shadow, never black; small warm lights
// against a big cool dark; old things, gently kept: oaks, wisteria, carved suns, broken columns, star-flowers.
// Every brush paints palette keys into a Pix (art/pal.js), so the shading stays inside the palette.
const HM = window.HM;
const { SHADE, LIGHT, WARM } = HM;

/** a stable hash of a pixel (0..996) */
export const h2 = (a, b) => (((a * 73856093) ^ (b * 19349663)) >>> 0) % 997;
const ss = (u) => u * u * (3 - 2 * u);
/** smooth value noise, 0..1, at scale s pixels */
export function vnoise(X, Y, s, seed = 0) {
  const fx = X / s, fy = Y / s, x0 = Math.floor(fx), y0 = Math.floor(fy), u = ss(fx - x0), v = ss(fy - y0);
  const r = (a, b) => h2(a + 977 + seed, b + 331 - seed) / 996;
  const a = r(x0, y0), b = r(x0 + 1, y0), c = r(x0, y0 + 1), d = r(x0 + 1, y0 + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
/** ordered dither: true where a fraction t (0..1) of pixels should take the second colour */
export const dither = (x, y, t) => t * 16 > BAYER[y & 3][x & 3] + 0.5;
/** pick from a dark-to-light ramp by value v (0..1), dithering between neighbours */
export function ramp(x, y, v, keys) {
  const f = Math.max(0, Math.min(0.999, v)) * (keys.length - 1), k = Math.floor(f);
  return keys[Math.min(keys.length - 1, k + (dither(x, y, f - k) ? 1 : 0))];
}

/** moonlit ground: moss and turf, with heather and bare patches, darker under the wood (`shade(X, Y)` 0..1) */
export function ground(p, shade = () => 0, { heather = 0.62, seed = 0 } = {}) {
  const MOSS = ['u', 'h', 't', 'g', 'G'], HEATH = ['I', 'l', 'i', 'L'];
  for (let Y = 0; Y < p.h; Y++) for (let X = 0; X < p.w; X++) {
    const n = vnoise(X, Y, 26, seed) * 0.75 + vnoise(X, Y, 9, seed + 5) * 0.25;
    const v = 0.4 + (n - 0.5) * 0.5 - shade(X, Y) * 0.45 + ((X - Y * 0.5) / p.w) * 0.1; // moonlight falls from the upper right
    const hv = vnoise(X, Y, 30, seed + 11), heath = hv > heather + 0.14 || (hv > heather + 0.08 && dither(X, Y, (hv - heather - 0.08) / 0.06)); // a little heather, feathered in
    p.set(X, Y, ramp(X, Y, v, heath ? HEATH : MOSS));
    if (h2(X, Y) % 61 === 0 && v > 0.45) p.set(X, Y, 'G'); // a blade of grass caught in the light
  }
}

/** the soft dark a canopy throws on the ground: violet, offset away from the moon */
export function shadowBlob(p, cx, cy, rx, ry) {
  p.tint(SHADE, (x, y) => { const dx = (x - cx + 3) / rx, dy = (y - cy - 3) / ry, d = dx * dx + dy * dy; return d < 1 && (d < 0.6 || dither(x, y, 1 - d)); },
    Math.floor(cx - rx - 4), Math.floor(cy - ry - 4), Math.ceil(cx + rx + 4), Math.ceil(cy + ry + 4));
}

/** one clump of oak leaves, lit from the upper right; leaf-texture in the body, a dark rim below */
export function leafClump(p, cx, cy, r, { cool = false, seed = 0 } = {}) {
  const lit = cool ? ['k', 'u', 't', 'T', 'U'] : ['k', 'h', 'g', 'G', 'H'];
  for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) {
    const d = (x * x) / ((r + 1) * (r + 1)) + (y * y) / (r * r);
    const edge = 1 + (vnoise(cx + x, cy + y, 3, seed) - 0.5) * 0.5; // a ragged, leafy outline
    if (d > edge) continue;
    const l = (x * 0.55 - y * 0.85) / r, tex = vnoise(cx + x, cy + y, 2.2, seed + 3) - 0.5;
    p.set(cx + x, cy + y, ramp(cx + x, cy + y, 0.42 + l * 0.38 + tex * 0.35 - (d > 0.75 && y > 0 ? 0.25 : 0), lit));
  }
}

/** wisteria: racemes hanging from (x, y), tapering, pale at the top and deep violet at the tip, a leaf above each */
export function wisteria(p, x, y, n = 3, len = 9, seed = 0) {
  for (let k = 0; k < n; k++) {
    const sx = x + k * 5 - n * 2 + (h2(x + k, seed) % 3), L = len + 3 - (h2(k, y + seed) % 5), sway = (h2(k, seed) % 2) ? 1 : -1;
    for (let j = 0; j < L; j++) {
      const t = j / L, half = t < 0.35 ? 1 : 0, cx = sx + (j > L * 0.55 ? sway : 0) + (j % 2 && t > 0.35 && dither(sx, y + j, 0.5) ? 0 : 0);
      for (let i = -half; i <= half; i++) {
        const c = t < 0.2 ? 'm' : t < 0.5 ? (dither(cx + i, y + j, 0.5) ? 'a' : 'm') : t < 0.8 ? (dither(cx + i, y + j, 0.6) ? 'A' : 'a') : 'Z';
        p.set(cx + i, y + j, i === half && half ? (t < 0.5 ? 'a' : 'A') : c);
      }
    }
    p.set(sx - 1, y - 1, 'g'); p.set(sx + 1, y - 1, 'h'); // the leaf it hangs from
  }
}

/** an old oak, seen from above and a little south: a trunk with twisted bark, and a crown of clumps */
export function oak(p, X, Y, size = 1, { wist = false, seed = 0, cool = false } = {}) {
  const r = Math.round(5 * size);
  shadowBlob(p, X + 2, Y + 2, r * 1.6, r * 1.1);
  // the trunk, below the crown: bark in rope-like ridges
  for (let j = 0; j < 4 + size * 2; j++) for (let i = -2; i <= 2; i++) {
    const ridge = (i + Math.round(Math.sin((j + seed) * 0.9))) & 1;
    p.set(X + i, Y + r - 2 + j, i === 2 ? 'k' : ridge ? 'I' : i === -2 ? 'l' : 'i');
  }
  const clumps = [[-r * 0.7, 0.2, 0.7], [r * 0.7, -0.1, 0.72], [0, -r * 0.55, 0.8], [-r * 0.2, r * 0.3, 0.6]];
  for (const [dx, dy, s] of clumps) leafClump(p, Math.round(X + dx), Math.round(Y + dy * (r / 3)), Math.max(2, Math.round(r * s)), { cool, seed: seed + dx });
  if (wist) for (const [dx, dy] of [[-r * 0.8, r * 0.5], [r * 0.4, r * 0.6], [-r * 0.1, r * 0.7]]) wisteria(p, Math.round(X + dx), Math.round(Y + dy), 3, 6 + size * 2, seed);
}

/** a yew: darker, closer, a little blue in the moonlight */
export function yew(p, X, Y, r, seed = 0) {
  shadowBlob(p, X + 1, Y + 2, r * 1.2, r * 0.8);
  p.set(X, Y + r, 'I'); p.set(X, Y + r + 1, 'I');
  for (let y = -r - 1; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = (x * x) / (r * r) + ((y + 0.5) * (y + 0.5)) / ((r + 1) * (r + 1));
    if (d > 1 + (vnoise(X + x, Y + y, 2, seed) - 0.5) * 0.4) continue;
    p.set(X + x, Y + y, ramp(X + x, Y + y, 0.3 + ((x * 0.5 - y * 0.8) / r) * 0.3 + (vnoise(X + x, Y + y, 1.8, seed) - 0.5) * 0.3, ['K', 'k', 'u', 't', 'T']));
  }
}

/** a pool of warm light on the ground round a lantern, a door or a window: the only warm things in the night */
export function warmPool(p, cx, cy, r, strength = 1) {
  p.tint(WARM, (x, y) => { const d = Math.hypot(x - cx, (y - cy) * 1.3) / r; return d < 0.75 && dither(x, y, ((0.75 - d) / 0.75) ** 1.5 * 0.55 * strength); },
    Math.floor(cx - r), Math.floor(cy - r), Math.ceil(cx + r), Math.ceil(cy + r));
}

/** a lantern on a post: iron, a flame, and its pool */
export function lantern(p, X, Y) {
  warmPool(p, X + 2, Y + 7, 10, 0.9);
  p.vline(X, Y - 3, Y + 7, 'I'); p.set(X, Y + 7, 'k'); p.hline(X, X + 2, Y - 3, 'I'); // a crook of ash-wood
  p.set(X + 2, Y - 2, 'k'); p.set(X + 1, Y - 1, 'k'); p.set(X + 3, Y - 1, 'k'); p.set(X + 2, Y - 1, 'F'); p.set(X + 2, Y, 'E'); p.set(X + 1, Y, 'k'); p.set(X + 3, Y, 'k'); p.set(X + 2, Y + 1, 'k');
}

/** star-flowers and violets in the turf; mushrooms where the wood comes down to it */
export function flowers(p, X, Y, kind = 0) {
  if (kind === 0) { p.set(X, Y, 'w'); p.set(X - 1, Y, 'V'); p.set(X + 1, Y, 'V'); p.set(X, Y - 1, 'V'); p.set(X, Y + 1, 'V'); p.set(X, Y, 'F'); p.set(X, Y, 'w'); }
  else if (kind === 1) { p.set(X, Y, 'a'); p.set(X + 1, Y, 'A'); p.set(X, Y - 1, 'a'); p.set(X + 1, Y + 1, 'g'); }
  else { p.rect(X - 1, Y, 4, 1, 'V'); p.rect(X, Y - 1, 2, 1, 'w'); p.set(X + 2, Y, 'v'); p.set(X, Y + 1, 'm'); p.set(X + 1, Y + 1, 'm'); } // a bracket mushroom
}

/** a carved stone with the sun-disc of the old age: rays round a face, moss on its shoulders */
export function sunStone(p, X, Y, r = 5) {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y);
    if (d > r + 0.4) continue;
    const ray = d > r * 0.55 && Math.round(Math.atan2(y, x) * 8 / Math.PI) % 2 === 0;
    p.set(X + x, Y + y, d > r - 0.6 ? 'i' : ray ? 'm' : d < r * 0.35 ? 'V' : d < r * 0.5 ? 'L' : (x - y) > 0 ? 'L' : 'l');
  }
  for (let x = -r + 1; x < 0; x++) if (h2(X + x, Y) % 2) p.set(X + x, Y - r + 1 + (x & 1), 'g'); // moss along the top
}

/** a fallen column drum, fluted, lying on its side */
export function columnDrum(p, X, Y, len = 9) {
  for (let i = 0; i < len; i++) for (let j = 0; j < 5; j++) p.set(X + i, Y + j, j === 0 ? 'm' : j === 4 ? 'l' : i % 3 === 0 ? 'L' : 'V');
  p.ellipse(X + len, Y + 2, 2, 2, 'L'); p.set(X + len, Y + 2, 'l'); p.set(X + 1, Y - 1, 'g'); p.set(X + 2, Y - 1, 'g');
}

/** the moon in still water: one soft broken patch of light where the stream is widest (cy), and a few glints */
export function moonOnWater(p, X, cy, test = () => true) {
  for (let j = -9; j <= 9; j++) {
    if (j % 3 === 2) continue;
    const w = Math.round((1 - Math.abs(j) / 10) * 3) - (h2(j + 9, X) % 2), o = (h2(X, j + 9) % 3) - 1;
    for (let i = -w; i <= w; i++) if (test(X + o + i, cy + j)) p.set(X + o + i, cy + j, Math.abs(i) < w - 1 && Math.abs(j) < 5 ? 'w' : Math.abs(i) < w ? 'U' : 'T');
  }
  for (let k = 0; k < 7; k++) { const gx = X + (h2(k, 3) % 9) - 4, gy = (h2(3, k) % 170) + 5; if (test(gx, gy)) { p.set(gx, gy, 'T'); p.set(gx + 1, gy, 'U'); } }
}

/** the storybook finish: the edges of the picture sink into violet dark, as if seen by lantern */
export function vignette(p, r = 22) {
  p.tint(SHADE, (x, y) => { const d = Math.min(x, y, p.w - 1 - x, p.h - 1 - y); return d < r && dither(x, y, ((r - d) / r) ** 1.6 * 0.9); });
}

export { SHADE, LIGHT, WARM };
