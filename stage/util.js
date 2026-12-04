// Small shared pieces of the presentation layer: easing curves, and a random stream of its own.
// The stage never touches the battle's dice: every flourish draws from a stream seeded by the battle seed and the
// event's place in the log, so a replay of the same events looks the same, and the outcome never depends on it.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = {
  linear: (k) => clamp(k),
  outCubic: (k) => 1 - (1 - clamp(k)) ** 3,
  inCubic: (k) => clamp(k) ** 3,
  inOutSine: (k) => 0.5 - Math.cos(Math.PI * clamp(k)) / 2,
  outBack: (k) => { const c = 1.7, x = clamp(k) - 1; return 1 + (c + 1) * x ** 3 + c * x ** 2; },
  outBounce: (k) => {
    let x = clamp(k); const n = 7.5625, d = 2.75;
    if (x < 1 / d) return n * x * x;
    if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
    if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
    return n * (x -= 2.625 / d) * x + 0.984375;
  },
  /** up and back down: 0 at both ends, 1 in the middle */
  arc: (k) => Math.sin(Math.PI * clamp(k)),
};

/** mulberry32: a seeded stream in [0, 1) */
export function rng(seed) {
  let a = seed >>> 0 || 0x9e3779b9;
  const r = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (lo, hi) => lo + (hi - lo) * r();
  r.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * r());
  r.pick = (list) => list[Math.floor(r() * list.length)];
  r.sign = () => (r() < 0.5 ? -1 : 1);
  return r;
}
export const hash = (...n) => n.reduce((h, x) => Math.imul(h ^ (x | 0), 2654435761) >>> 0, 2166136261);
