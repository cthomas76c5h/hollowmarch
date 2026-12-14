// Effects: particles, weapon trails, projectiles and impact rings, all drawn in whole pixels from the palette.
// A particle fades by stepping down its colour ramp and thinning out on a checker, never by blending, so effects sit
// in the same pixel language as the sprites. Positions are screen pixels before the camera.
import { ease, lerp } from './util.js';

const HM = window.HM;
const col = (k) => HM.P[k] || k;

/** What each kind of particle looks like, and how it moves. c: colours from young to old. */
export const PRESETS = {
  dust: { c: ['m', 'L', 'l'], life: [260, 420], speed: [0.01, 0.035], up: [0.004, 0.016], g: 0.00002, drag: 0.004, size: [1, 2], n: 6 },
  splash: { c: ['w', 'U', 'T'], life: [220, 380], speed: [0.02, 0.05], up: [0.03, 0.06], g: 0.00022, drag: 0.002, size: [1, 1], n: 8 },
  spark: { c: ['W', 'F', 'Y', 'E'], life: [120, 260], speed: [0.06, 0.13], up: [0.0, 0.03], g: 0.00012, drag: 0.006, size: [1, 1], n: 7, streak: true },
  chip: { c: ['v', 'x', 'r'], life: [260, 420], speed: [0.03, 0.07], up: [0.03, 0.06], g: 0.0002, drag: 0.002, size: [1, 1], n: 6 },
  ember: { c: ['F', 'E', 'D', 's'], life: [380, 760], speed: [0.01, 0.04], up: [0.02, 0.05], g: -0.00003, drag: 0.003, size: [1, 2], n: 10 },
  smoke: { c: ['L', 'l', 'I'], life: [900, 1500], speed: [0.002, 0.008], up: [0.008, 0.016], g: -0.000004, drag: 0.001, size: [2, 3], n: 1, sparse: true },
  heal: { c: ['w', 'H', 'G', 'g'], life: [520, 900], speed: [0.0, 0.012], up: [0.018, 0.032], g: 0, drag: 0.001, size: [1, 1], n: 10, twinkle: true },
  gold: { c: ['W', 'F', 'Y', 'y'], life: [500, 900], speed: [0.01, 0.04], up: [0.02, 0.05], g: 0.00004, drag: 0.002, size: [1, 1], n: 14, twinkle: true },
  gale: { c: ['w', 'U', 'T'], life: [260, 460], speed: [0.05, 0.1], up: [0.0, 0.02], g: 0, drag: 0.004, size: [1, 1], n: 9, streak: true },
  leaf: { c: ['G', 'g', 'h'], life: [900, 1600], speed: [0.004, 0.012], up: [-0.006, 0.004], g: 0.000008, drag: 0.001, size: [1, 1], n: 1, flutter: true },
  bolt: { c: ['W', 'w', 'b', 'B'], life: [140, 300], speed: [0.05, 0.12], up: [0.0, 0.04], g: 0.0001, drag: 0.004, size: [1, 1], n: 10, streak: true },
  violet: { c: ['m', 'a', 'A', 'Z'], life: [300, 600], speed: [0.02, 0.05], up: [0.01, 0.03], g: 0, drag: 0.003, size: [1, 1], n: 10, twinkle: true },
};

export class FX {
  constructor() { this.parts = []; this.trails = []; this.shots = []; this.rings = []; this.off = false; }
  clear() { this.parts = []; this.trails = []; this.shots = []; this.rings = []; }

  /** A burst of particles. dir: [dx, dy] to throw them along (a cone round it), else all round. */
  burst(x, y, kind, r, { n = null, dir = null, spread = Math.PI, power = 1, w = 0 } = {}) {
    if (this.off) return;
    const P = PRESETS[kind]; if (!P) return;
    const count = n ?? P.n, base = dir ? Math.atan2(dir[1], dir[0]) : 0;
    for (let i = 0; i < count; i++) {
      const a = dir ? base + (r() - 0.5) * spread : r() * Math.PI * 2;
      const sp = r.range(...P.speed) * power;
      this.parts.push({
        x: x + (w ? r.range(-w, w) : 0), y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * (dir ? 1 : 0.5) - r.range(...P.up) * power,
        life: r.range(...P.life), age: 0, P, size: Math.round(r.range(P.size[0], P.size[1])), seed: r() * 6.28,
      });
    }
  }
  /** A swing: an arc of light round (cx, cy), from angle a0 to a1, radius rad. */
  swing(cx, cy, a0, a1, rad, { dur = 150, c = ['w', 'V', 'L'] } = {}) {
    if (this.off) return;
    this.trails.push({ kind: 'arc', cx, cy, a0, a1, rad, age: 0, dur, c });
  }
  /** A thrust: a streak from a to b. */
  streak(ax, ay, bx, by, { dur = 140, c = ['w', 'U', 'T'] } = {}) {
    if (this.off) return;
    this.trails.push({ kind: 'line', ax, ay, bx, by, age: 0, dur, c });
  }
  /** A ring that opens and thins. */
  ring(x, y, { r0 = 2, r1 = 9, dur = 220, c = ['w', 'V'] } = {}) { if (!this.off) this.rings.push({ x, y, r0, r1, dur, age: 0, c }); }
  /** A lightning stroke from the sky to (x, y). */
  thunder(x, y, r) {
    if (this.off) return;
    const pts = [[x + r.range(-8, 8), -4]];
    while (pts.at(-1)[1] < y - 4) { const [px, py] = pts.at(-1); pts.push([px + r.range(-5, 5) + (x - px) * 0.25, py + r.range(8, 16)]); }
    pts.push([x, y]);
    this.trails.push({ kind: 'zig', pts, age: 0, dur: 240, c: ['W', 'w', 'b'] });
  }
  /** A projectile from a to b, landing after dur; onHit when it lands. */
  shoot({ kind, ax, ay, bx, by, dur, arc = 0, r, onHit, emit = null, past = 0 }) {
    const s = { kind, ax, ay, bx: bx + (past ? (bx - ax) * past : 0), by: by + (past ? (by - ay) * past : 0), dur, arc, age: 0, onHit, emit, r, x: ax, y: ay, ang: 0 };
    if (this.off) { onHit && onHit(); return s; }
    this.shots.push(s); return s;
  }

  update(dt) {
    for (const p of this.parts) {
      p.age += dt;
      const drag = Math.max(0, 1 - p.P.drag * dt);
      p.vx *= drag; p.vy = p.vy * drag + p.P.g * dt;
      if (p.P.flutter) p.vx += Math.sin(p.age / 160 + p.seed) * 0.00025 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    this.parts = this.parts.filter((p) => p.age < p.life);
    for (const t of this.trails) t.age += dt;
    this.trails = this.trails.filter((t) => t.age < t.dur);
    for (const g of this.rings) g.age += dt;
    this.rings = this.rings.filter((g) => g.age < g.dur);
    for (const s of this.shots) {
      s.age += dt;
      const k = Math.min(1, s.age / s.dur), px = s.x, py = s.y;
      s.x = lerp(s.ax, s.bx, k); s.y = lerp(s.ay, s.by, k) - s.arc * ease.arc(k);
      s.ang = Math.atan2(s.y - py, s.x - px) || s.ang;
      if (s.emit && s.r && s.r() < dt / 22) this.burst(s.x, s.y, s.emit, s.r, { n: 1, power: 0.5 });
      if (k >= 1 && !s.done) { s.done = true; s.onHit && s.onHit(); }
    }
    this.shots = this.shots.filter((s) => !s.done);
  }

  draw(ctx, now) {
    const px = (x, y, k, w = 1, h = 1) => { ctx.fillStyle = col(k); ctx.fillRect(Math.round(x), Math.round(y), w, h); };
    for (const g of this.rings) {
      const k = g.age / g.dur, rad = lerp(g.r0, g.r1, ease.outCubic(k)), c = g.c[Math.min(g.c.length - 1, Math.floor(k * g.c.length))];
      const n = Math.max(8, Math.round(rad * 5));
      for (let i = 0; i < n; i++) { if (k > 0.5 && i % 2) continue; const a = (i / n) * Math.PI * 2; px(g.x + Math.cos(a) * rad, g.y + Math.sin(a) * rad * 0.6, c); }
    }
    for (const t of this.trails) {
      const k = t.age / t.dur, c = t.c[Math.min(t.c.length - 1, Math.floor(k * t.c.length))];
      if (t.kind === 'arc') { // the sweep shows the newest part of the arc brightest; the tail thins away
        const steps = Math.max(6, Math.round(Math.abs(t.a1 - t.a0) * t.rad));
        const head = ease.outCubic(Math.min(1, k * 2.2));
        for (let i = 0; i <= steps; i++) {
          const u = i / steps; if (u > head) break;
          if (u < head - 0.75 || (k > 0.6 && i % 2)) continue;
          const a = lerp(t.a0, t.a1, u), fresh = u > head - 0.3;
          px(t.cx + Math.cos(a) * t.rad, t.cy + Math.sin(a) * t.rad, fresh ? t.c[0] : c);  // the edge
          px(t.cx + Math.cos(a) * (t.rad - 1), t.cy + Math.sin(a) * (t.rad - 1), fresh ? t.c[0] : c);
          if (fresh) px(t.cx + Math.cos(a) * (t.rad - 2), t.cy + Math.sin(a) * (t.rad - 2), t.c[1]); // the body of the sweep
        }
      } else if (t.kind === 'line') {
        const n = Math.max(2, Math.round(Math.hypot(t.bx - t.ax, t.by - t.ay)));
        for (let i = 0; i <= n; i++) { if (k > 0.5 && i % 2) continue; const u = i / n; if (u < k * 0.8) continue; px(lerp(t.ax, t.bx, u), lerp(t.ay, t.by, u), c); }
      } else if (t.kind === 'zig') {
        if (Math.floor(t.age / 40) % 3 === 2) continue; // a stroke flickers
        for (let j = 0; j + 1 < t.pts.length; j++) {
          const [ax, ay] = t.pts[j], [bx, by] = t.pts[j + 1], n = Math.round(Math.hypot(bx - ax, by - ay));
          for (let i = 0; i <= n; i++) { px(lerp(ax, bx, i / n), lerp(ay, by, i / n), c); if (k < 0.4) px(lerp(ax, bx, i / n) + 1, lerp(ay, by, i / n), t.c[2]); }
        }
      }
    }
    for (const s of this.shots) this.drawShot(ctx, s, now, px);
    for (const p of this.parts) {
      const k = p.age / p.life, c = p.P.c[Math.min(p.P.c.length - 1, Math.floor(k * p.P.c.length))];
      if (k > 0.6 && (Math.floor(p.x) + Math.floor(p.y)) % 2) continue; // thin out on a checker as it dies
      if (p.P.twinkle && Math.floor((p.age + p.seed * 100) / 90) % 3 === 0) continue;
      if (p.P.sparse && k > 0.3 && Math.floor(p.age / 120) % 2) continue;
      if (p.P.streak && Math.hypot(p.vx, p.vy) > 0.04) { px(p.x, p.y, c); px(p.x - p.vx * 18, p.y - p.vy * 18, p.P.c[Math.min(p.P.c.length - 1, 1 + Math.floor(k * 2))]); continue; }
      px(p.x, p.y, c, p.size, p.size);
    }
  }
  drawShot(ctx, s, now, px) {
    const dx = Math.cos(s.ang), dy = Math.sin(s.ang);
    if (s.kind === 'arrow' || s.kind === 'javelin') {
      const L = s.kind === 'arrow' ? 6 : 9;
      for (let i = 0; i < L; i++) px(s.x - dx * i, s.y - dy * i, i === 0 ? 'w' : s.kind === 'arrow' ? 'x' : 'v');
      px(s.x - dx * (L - 1) - dy, s.y - dy * (L - 1) + dx, s.kind === 'arrow' ? 'V' : 'x'); px(s.x - dx * (L - 1) + dy, s.y - dy * (L - 1) - dx, s.kind === 'arrow' ? 'V' : 'x');
      px(s.x, s.y, 'W');
    } else if (s.kind === 'axe') {
      const a = s.age / 45, cx = Math.cos(a), cy = Math.sin(a);
      for (let i = -2; i <= 2; i++) px(s.x + cx * i, s.y + cy * i, 'x');
      px(s.x + cx * 2 - cy, s.y + cy * 2 + cx, 'w'); px(s.x + cx * 2 + cy, s.y + cy * 2 - cx, 'L');
    } else if (s.kind === 'ember') {
      px(s.x - 1, s.y - 1, 'E', 3, 3); px(s.x, s.y, 'W'); px(s.x - dx * 3, s.y - dy * 3, 'D', 2, 2);
    } else if (s.kind === 'gale') {
      const a = Math.atan2(dy, dx);
      for (let i = -3; i <= 3; i++) { const b = a + Math.PI / 2 + i * 0.32; px(s.x + Math.cos(b) * 4 - dx * Math.abs(i) * 0.7, s.y + Math.sin(b) * 4 - dy * Math.abs(i) * 0.7, Math.abs(i) < 2 ? 'w' : 'U'); }
    } else if (s.kind === 'violet') {
      px(s.x - 1, s.y - 1, 'A', 3, 3); px(s.x, s.y, 'm');
    } else {
      px(s.x, s.y, 'w', 2, 2);
    }
  }
}

/** Light: banded pools, never smooth gradients. Each light is drawn as three stepped discs added onto the picture;
 *  a dark field can also ask for a dusk veil that the pools cut through. */
export class Lights {
  constructor() { this.lights = []; this.fixed = []; this.veil = 0; this.cv = null; }
  /** a light that stays: { x, y, r, c, flicker } */
  place(list) { this.fixed = list || []; }
  /** a light that flares and dies: a flash at an impact, a fireball's glow */
  flash(x, y, r, c, dur = 200, follow = null) { this.lights.push({ x, y, r, c, dur, age: 0, follow }); }
  update(dt) { for (const l of this.lights) l.age += dt; this.lights = this.lights.filter((l) => l.age < l.dur); }
  draw(ctx, now) {
    const pools = [
      ...this.fixed.map((l) => ({ ...l, k: 1 - (l.flicker ? (Math.sin(now / 90 + l.x) * 0.5 + Math.sin(now / 37 + l.y) * 0.5) * l.flicker : 0) })),
      ...this.lights.map((l) => { const f = l.follow && l.follow(); return { x: f ? f[0] : l.x, y: f ? f[1] : l.y, r: l.r, c: l.c, k: 1 - l.age / l.dur }; }),
    ];
    if (this.veil > 0) {
      const W = 320, H = 180; // the field's size, not the canvas's: the canvas may be drawn at the screen's resolution
      if (!this.cv) { this.cv = document.createElement('canvas'); this.cv.width = W; this.cv.height = H; }
      const v = this.cv.getContext('2d');
      v.globalCompositeOperation = 'source-over'; v.clearRect(0, 0, W, H);
      v.fillStyle = HM.P.K; v.globalAlpha = this.veil; v.fillRect(0, 0, W, H);
      v.globalCompositeOperation = 'destination-out';
      for (const p of pools) for (const [f, a] of [[1, 0.35], [0.7, 0.6], [0.42, 1]]) { v.globalAlpha = a * p.k; disc(v, p.x, p.y, p.r * f * (0.9 + 0.1 * p.k)); }
      v.globalCompositeOperation = 'source-over'; v.globalAlpha = 1;
      ctx.drawImage(this.cv, 0, 0);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (const p of pools) {
      ctx.fillStyle = col(p.c);
      for (const [f, a] of [[1, 0.035], [0.66, 0.05], [0.36, 0.07]]) { ctx.globalAlpha = a * p.k; disc(ctx, p.x, p.y, p.r * f); }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
}
/** a filled disc in whole pixels, a little flattened for the three-quarter view */
function disc(c, x, y, r) {
  const ry = Math.max(1, Math.round(r * 0.7)); x = Math.round(x); y = Math.round(y);
  for (let j = -ry; j <= ry; j++) { const w = Math.round(r * Math.sqrt(1 - (j / (ry + 0.5)) ** 2)); c.fillRect(x - w, y + j, w * 2 + 1, 1); }
}
