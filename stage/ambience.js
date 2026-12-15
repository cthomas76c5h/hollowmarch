// The living field: weather over the whole picture and small motions tied to its terrain (glints on water, a leaf
// let go by a wood, smoke from a fire, fireflies at dusk). None of it is a filter over the picture: each is a few
// pixels in the palette, placed where the ground says it belongs.
import { rng } from './util.js';

const HM = window.HM;

/** field: { rows, x0, y0, ambience: { weather: [...], smoke: [[x, y]], fireflies, glints, leaves, wind } } */
export class Ambience {
  constructor(field, fx, seed = 7) {
    const A = field.ambience || {};
    this.fx = fx; this.r = rng(seed); this.t = 0;
    // the field's own size (a big map is bigger than the screen): weather falls on all of it, at the same density
    this.W = field.W || 320; this.H = field.H || 180; this.area = (this.W * this.H) / (320 * 180);
    this.weather = A.weather || [];
    this.smoke = A.smoke || [];
    this.wind = A.wind ?? 0.4;
    this.flies = A.fireflies ? Array.from({ length: A.fireflies }, () => this.fly(field)) : [];
    this.drops = [];
    const x0 = field.x0 || 0, y0 = field.y0 || 0, rows = field.rows || [], T = this.T = field.T || 16;
    const tiles = (set) => { const out = []; rows.forEach((row, y) => [...row].forEach((c, x) => { if (set.includes(c)) out.push([x0 + x * T, y0 + y * T]); })); return out; };
    this.water = A.glints === false ? [] : tiles(['~', 's']);
    this.woods = A.leaves === false ? [] : tiles(['f']);
    this.glints = [];
    // glints and leaves come as often per tile of water or wood as they did on a screen-sized field (about 30 of each)
    this.wetRate = Math.max(1, this.water.length / 30); this.leafRate = Math.max(1, this.woods.length / 30);
  }
  fly(field) { const r = this.r, W = field.W || 320, H = field.H || 180; return { x: r.range(0, W), y: r.range(30, H - 10), ph: r() * 6.28, sp: r.range(0.6, 1.2) }; }

  update(dt) {
    const r = this.r; this.t += dt;
    const gust = this.wind * (0.6 + 0.4 * Math.sin(this.t / 2300));
    // rain: long drops across the picture, splashing where they land
    if (this.weather.includes('rain')) {
      for (let i = 0; i < (dt / 7) * this.area; i++) { const x = r.range(-40, this.W + 10), y = r.range(-20, 10), vy = r.range(0.32, 0.42), land = r.range(40, this.H); this.drops.push({ x, y: y + Math.max(0, land - 180), vy, land }); } // (as before on a screen-sized field; lower down a bigger one, each drop starts a screen above where it lands)
      for (const d of this.drops) { d.y += d.vy * dt; d.x += gust * 0.18 * dt; }
      for (const d of this.drops) if (d.y >= d.land) { d.dead = true; if (r() < 0.4) this.fx.burst(d.x, d.land, 'splash', r, { n: 2, power: 0.3 }); }
      this.drops = this.drops.filter((d) => !d.dead);
    }
    if (this.weather.includes('pollen') && r() < (dt / 260) * this.area) this.fx.burst(r.range(0, this.W), r.range(20, this.H - 10), 'heal', r, { n: 1, power: 0.25 });
    if (this.weather.includes('ash') && r() < (dt / 60) * this.area) this.fx.burst(r.range(-10, this.W), r.range(-2, this.H - 180), 'smoke', r, { n: 1, power: 0.1 });
    if (this.weather.includes('embers') && r() < (dt / 90) * this.area) this.fx.burst(r.range(0, this.W), r.range(182, this.H + 2), 'ember', r, { n: 1, power: 0.6 });
    for (const [x, y] of this.smoke) if (r() < dt / 170) this.fx.burst(x + r.range(-1, 1), y, 'smoke', r, { n: 1 });
    // water winks where the light catches it
    if (this.water.length && r() < (dt / 110) * this.wetRate) { const [x, y] = r.pick(this.water); this.glints.push({ x: x + r.int(2, this.T - 3), y: y + r.int(3, this.T - 3), age: 0, life: r.range(300, 600), w: r.int(1, 3) }); }
    for (const g of this.glints) g.age += dt;
    this.glints = this.glints.filter((g) => g.age < g.life);
    // a wood lets go of a leaf now and then
    if (this.woods.length && r() < (dt / 900) * this.leafRate) { const [x, y] = r.pick(this.woods); this.fx.burst(x + r.range(3, this.T - 3), y + r.range(2, this.T / 2), 'leaf', r, { n: 1, dir: [gust, 0.3], spread: 0.6 }); }
    for (const f of this.flies) { f.ph += dt / 900 * f.sp; f.x += Math.cos(f.ph * 1.3) * 0.012 * dt; f.y += Math.sin(f.ph) * 0.008 * dt; if (f.x < 0) f.x += this.W; if (f.x > this.W) f.x -= this.W; }
  }
  /** what goes under the units: glints on the water */
  drawGround(ctx) {
    for (const g of this.glints) {
      const k = g.age / g.life, c = k < 0.3 || k > 0.75 ? HM.P.U : HM.P.w;
      ctx.fillStyle = c; ctx.fillRect(g.x, g.y, k > 0.3 && k < 0.75 ? g.w + 1 : g.w, 1);
    }
  }
  /** what goes over everything: rain, fireflies */
  drawSky(ctx, now) {
    if (this.drops.length) {
      ctx.fillStyle = HM.P.U; ctx.globalAlpha = 0.55;
      const lean = this.wind * 0.45;
      for (const d of this.drops) { const x = Math.round(d.x), y = Math.round(d.y); ctx.fillRect(x, y, 1, 3); ctx.fillRect(x + (lean > 0.2 ? 1 : 0), y + 3, 1, 2); }
      ctx.globalAlpha = 1;
    }
    for (const f of this.flies) {
      const on = Math.sin(now / 380 + f.ph * 3) > 0.2; if (!on) continue;
      ctx.fillStyle = HM.P.F; ctx.fillRect(Math.round(f.x), Math.round(f.y), 1, 1);
      ctx.globalAlpha = 0.25; ctx.fillRect(Math.round(f.x) - 1, Math.round(f.y), 3, 1); ctx.fillRect(Math.round(f.x), Math.round(f.y) - 1, 1, 3); ctx.globalAlpha = 1;
    }
  }
  /** the beds of sound that go with the weather and the ground */
  sounds() {
    const s = [];
    if (this.water.length) s.push('river');
    if (this.weather.includes('rain')) s.push('rain');
    if (this.smoke.length || this.weather.includes('embers')) s.push('fire');
    s.push('wind');
    return s;
  }
}
