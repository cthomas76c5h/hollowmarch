// The stage: everything about a battle that is seen and heard, and nothing that decides it.
//
// The rules engine settles every action before the stage hears of it; the stage receives the resulting events and
// performs them (stage/choreo.js) with the actors, effects, light, camera and sound it owns. It reads the battle,
// never writes to it, and draws its randomness from its own stream, so effects can't change an outcome or move the
// dice. Because each event's performance ends in the same final state however fast it is played, a sequence can be
// watched, hurried (hold confirm), skipped (instant speed) or replayed (the last action, from its log entry).
import { Director } from './director.js';
import { Camera } from './camera.js';
import { FX, Lights } from './fx.js';
import { Ambience } from './ambience.js';
import { sfx } from './audio.js';
import { choreograph } from './choreo.js';
import { rng, hash, ease } from './util.js';

const HM = window.HM;
const SETTINGS = 'hollowmarch-world/stage';
/** promoted classes (engine.js PROMOTE): they wear their base class's sprite, and the Old Guard insignia over it */
const PROMOTED = new Set(['blademaster', 'bastion', 'ravager', 'marksman', 'magister', 'paladin', 'hierarch']);

export function loadSettings() {
  try { return { speed: 'normal', calm: false, ...JSON.parse(localStorage.getItem(SETTINGS) || '{}') }; } catch { return { speed: 'normal', calm: false }; }
}
export function saveSettings(s) { try { localStorage.setItem(SETTINGS, JSON.stringify(s)); } catch {} }

/** A unit as the stage shows it: where it stands, how it leans, squashes, flashes and fades. */
class Actor {
  constructor(u, T = 16) {
    this.id = u.id; this.u = u;
    this.x = u.x * T; this.y = u.y * T; // the tile it stands on, in pixels (T: the field's tile pitch)
    this.ox = 0; this.oy = 0; this.lift = 0; // a lunge, a recoil, a hop
    this.sx = 1; this.sy = 1; // squash and stretch, about the feet
    this.flash = 0; this.fade = 0; this.hp = u.hp;
    this.face = u.side === 'red' ? -1 : 1; // which way it looks: blue faces east, red west, until something turns them
    this.walk = 0;
  }
  snap() { const { x, y, ox, oy, lift, sx, sy, flash, fade, hp, face } = this; return { x, y, ox, oy, lift, sx, sy, flash, fade, hp, face }; }
  rest() { this.ox = 0; this.oy = 0; this.lift = 0; this.sx = 1; this.sy = 1; }
}

export class Stage {
  /** B: the battle (read only); field: the painted field; spriteOf(u) -> { frames, map }; seed: the battle's seed */
  constructor({ B, field, spriteOf, seed = 1, hooks = {} }) {
    this.B = B; this.field = field; this.spriteOf = spriteOf; this.seed = seed; this.hooks = hooks;
    this.x0 = field.x0 || 0; this.y0 = field.y0 || 0; this.T = field.T || 16; // the tile pitch: an actor's x, y are tiles × T
    this.dir = new Director(); this.cam = new Camera(); this.fx = new FX(); this.lights = new Lights();
    this.amb = new Ambience(field, this.fx, hash(seed, 77));
    this.lights.place((field.ambience && field.ambience.lights) || []);
    this.lights.veil = (field.ambience && field.ambience.veil) || 0;
    this.sfx = sfx;
    this.actors = new Map();
    for (const u of B.units) this.actors.set(u.id, new Actor(u, this.T));
    this.popups = []; this.log = []; this.n = 0;
    // emphasis for a blow (choreo.js): the field dims round the two in the exchange, the camera may punch in, and the
    // defender's HP shows over their head as it drains. Off at instant speed.
    this.spot = { ids: null, k: 0, to: 0, linger: 0 }; this.zoom = { x: 160, y: 90, z: 1, k: 0, to: 0 }; this.bars = new Map();
    const s = loadSettings(); this.dir.speed = s.speed; this.cam.calm = s.calm;
    sfx.ambience(this.amb.sounds());
  }

  // ------------------------------------------------------------------ reading
  actor(id) {
    let a = this.actors.get(id);
    if (!a) { a = new Actor(this.B.units[id], this.T); this.actors.set(id, a); }
    return a;
  }
  hpOf(u) { return this.actor(u.id).hp; }
  /** where an actor's feet are on the screen (before the camera) */
  feet(a) { return [this.x0 + a.x + this.T / 2 + a.ox, this.y0 + a.y + this.T + a.oy - a.lift]; }
  /** the middle of its body: where blows land and arrows fly to */
  chest(a) { const [x, y] = this.feet(a), h = this.heightOf(a); return [x, y - Math.round(h * 0.42)]; }
  heightOf(a) { const f = this.spriteOf(a.u).frames; return f ? f[0].length : 24; }
  pan(a) { return (this.feet(a)[0] - 160) / 180; }
  terrainUnder(a) {
    const rows = this.field.rows, tx = Math.round(a.x / this.T), ty = Math.round(a.y / this.T);
    return (rows[ty] && rows[ty][tx]) || '.';
  }
  /** a random stream for one event's flourishes, fixed by the battle and the event's place in the log */
  rand(k = 0) { return rng(hash(this.seed, this.n, k)); }
  get busy() { return this.dir.busy; }

  // ------------------------------------------------------------------ performing
  /** Perform a list of engine events; done() when they are over. opts.fast: the player's own walk. */
  play(evs, done, opts = {}) {
    const snap = new Map([...this.actors].map(([id, a]) => [id, a.snap()]));
    if (!opts.replay) this.log.push({ evs, snap, n: this.n });
    for (const e of evs) { this.n++; this.dir.push(...choreograph(this, e, opts)); }
    this.dir.push({ dur: 0, start: () => { this.cam.rest(); this.spotlight(null); this.punch(0, 0, 1); done && done(); } }); // the exchange is over: the light and the camera come back
  }
  /** Show the last action again, from where it began. Nothing in the battle changes. */
  replay() {
    const last = this.log.at(-1); if (!last || this.busy) return false;
    const end = new Map([...this.actors].map(([id, a]) => [id, a.snap()]));
    for (const [id, s] of last.snap) Object.assign(this.actor(id), s);
    const n = this.n; this.n = last.n;
    this.play(last.evs.filter((e) => !['talk', 'visit'].includes(e.type)), () => { for (const [id, s] of end) Object.assign(this.actor(id), s); }, { replay: true });
    this.n = n;
    return true;
  }
  /** a number or word rising from a unit */
  popup(a, text, col, dur = 800, big = false, size = 1) {
    const [x, y] = this.feet(a);
    this.popups.push({ x, y: y - this.heightOf(a) - 2, text, col, t: 0, dur, big, size });
  }
  /** dim everything but these actors (ids), or nothing (null) */
  spotlight(ids) {
    if (this.dir.instant) return;
    // the light comes back slowly between actions: through a phase of blows the field stays stepped back, under the
    // figures, instead of pulsing with every exchange (the director's integrated review, Dec 16)
    if (ids) { this.spot.ids = ids; this.spot.to = 1; this.spot.linger = 0; } else { this.spot.to = 0; this.spot.linger = 900; this.spot.ids = null; }
  }
  /** punch the camera in on a point, z times, or back out (z = 1) */
  punch(x, y, z = 2) { if (this.dir.instant || this.cam.calm) return; if (z > 1) Object.assign(this.zoom, { x, y, z }); this.zoom.to = z > 1 ? 1 : 0; }
  /** the zoom as it stands: a point on the field -> where it is on the screen */
  zoomed(x, y) { const Z = this.zoom, z = 1 + (Z.z - 1) * ease.inOutSine(Z.k); return [Z.x + (x - Z.x) * z, Z.y + (y - Z.y) * z, z]; }
  /** show a's HP over its head, draining from `from` to `to` */
  drain(a, from, to) { this.bars.set(a.id, { a, from, to, t: 0, dur: 1100 }); }
  setSpeed(speed) { this.dir.speed = speed; this.fx.off = speed === 'instant'; saveSettings({ ...loadSettings(), speed }); }
  setCalm(calm) { this.cam.calm = calm; saveSettings({ ...loadSettings(), calm }); }
  boost(on) { this.dir.boost = on ? 3 : 1; }

  update(dt) {
    this.fx.off = this.dir.instant;
    const scaled = this.dir.instant ? dt : dt * this.dir.rate;
    this.dir.update(dt);
    this.fx.update(scaled); this.lights.update(scaled); this.amb.update(dt); this.cam.update(dt);
    for (const a of this.actors.values()) if (a.flash > 0) a.flash = Math.max(0, a.flash - scaled);
    this.popups = this.popups.filter((p) => (p.t += scaled) < p.dur);
    const step = (o, ms) => { o.k = o.to > o.k ? Math.min(o.to, o.k + dt / ms) : Math.max(o.to, o.k - dt / (ms * 2.2)); };
    if (this.spot.linger > 0 && this.spot.to === 0) this.spot.linger -= dt; else step(this.spot, 120);
    step(this.zoom, 110);
    if (this.dir.instant) { this.spot.k = this.zoom.k = 0; }
    for (const [id, b] of this.bars) if ((b.t += scaled) >= b.dur) this.bars.delete(id);
  }

  // ------------------------------------------------------------------ drawing
  /** Units back to front, each with its shadow, and the ground's say over its feet (water, undergrowth).
   *  mapFor(u, a): a palette map for the unit (spent, flashing); decorate(ctx, u, X, Y, w): marks over it. */
  drawUnits(ctx, now, { mapFor = () => null, decorate = null, skip = null } = {}) {
    const B = this.B, list = [];
    for (const u of B.units) {
      const a = this.actors.get(u.id); if (!a) continue;
      if (u.dead && a.fade >= 1) continue;
      if (a.hidden) continue;
      if (skip && skip(u)) continue; // in the dark: not seen
      list.push(a);
    }
    list.sort((p, q) => p.y - q.y || p.x - q.x);
    this.amb.drawGround(ctx);
    const spot = this.spot.k > 0 && this.spot.ids ? this.spot.ids : null;
    if (this.spot.k > 0 && !spot) { ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.3 * ease.outCubic(this.spot.k); ctx.fillRect(-40, -40, 9000, 9000); ctx.globalAlpha = 1; } // between blows: the ground stays back, the figures don't
    for (const a of list) if (!spot || !spot.includes(a.id)) this.drawActor(ctx, a, now, mapFor, decorate);
    if (spot) { // the rest of the field steps back into the dark; the two in the exchange stay in the light
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.3 * ease.outCubic(this.spot.k); /* 0.42 pulsed the whole screen on every action of an enemy phase */ ctx.fillRect(-40, -40, 9000, 9000); /* the whole field, however big */ ctx.globalAlpha = 1;
      for (const a of list) if (spot.includes(a.id)) this.drawActor(ctx, a, now, mapFor, decorate);
    }
    for (const b of this.bars.values()) this.drawBar(ctx, b);
    if (this.xpbar) this.drawXp(ctx, this.xpbar);
  }
  /** the experience bar after an exchange (choreo 'xp'): gold, over the figure's head, filling from where it was */
  drawXp(ctx, b) {
    const [fx, fy] = this.feet(b.a), W = 22, X = Math.round(fx - W / 2), Y = Math.round(fy - this.heightOf(b.a) - 9), now = b.from + (b.to - b.from) * b.k;
    ctx.fillStyle = HM.P.K; ctx.fillRect(X - 1, Y - 1, W + 2, 5);
    ctx.fillStyle = HM.P.k; ctx.fillRect(X, Y, W, 3);
    ctx.fillStyle = HM.P.Y; ctx.fillRect(X, Y, Math.round((W * now) / 100), 3);
    ctx.fillStyle = HM.P.F; ctx.fillRect(X, Y, Math.round((W * now) / 100), 1);
  }
  /** a small HP bar over a unit's head while a blow drains it: the old HP in pale ember, the new in its colour */
  drawBar(ctx, b) {
    const a = b.a, u = a.u, max = u.maxhp || 1, k = Math.min(1, Math.max(0, (b.t - 120) / 420)), now = b.from + (b.to - b.from) * ease.outCubic(k);
    if (b.t > b.dur - 200 && Math.floor(b.t / 50) % 2) return; // blink out
    const [fx, fy] = this.feet(a), W = 18, X = Math.round(fx - W / 2), Y = Math.round(fy - this.heightOf(a) - 5);
    ctx.fillStyle = HM.P.K; ctx.fillRect(X - 1, Y - 1, W + 2, 4);
    ctx.fillStyle = HM.P.k; ctx.fillRect(X, Y, W, 2);
    ctx.fillStyle = HM.P.S; ctx.fillRect(X, Y, Math.round((W * b.from) / max), 2);
    const c = now * 3 <= max ? HM.P.R : HM.P.T;
    ctx.fillStyle = c; ctx.fillRect(X, Y, Math.round((W * Math.max(0, now)) / max), 2);
  }
  drawActor(ctx, a, now, mapFor, decorate) {
    const u = a.as ? { ...a.u, cls: a.as } : a.u, { frames } = this.spriteOf(u); if (!frames) return; // a.as: drawn as another class for a moment (a promotion's old form)
    if (this.spot.ids && this.spot.ids.includes(a.id)) mapFor = () => null; // in the exchange, in full colour: nobody greys out mid-blow
    const moving = a.walk > 0;
    const k0 = (HM.mapLook && HM.mapLook.scale) || this.spriteScale || 1, frame = shrunk(frames[(Math.floor(now / 420) + u.id) % frames.length], k0);
    const w = frame[0].length, h = frame.length;
    const ground = this.terrainUnder(a), wade = (ground === '~' || ground === 's') && a.lift < 1 ? 3 : 0;
    const [fx, fy] = this.feet(a);
    // whose side it is, at a glance (the way Fire Emblem colours a whole army): a ring of the side's colour on the
    // ground where the shadow was, and a one-pixel line of it round the figure. Spent units go grey, rings and all.
    const spent = !!(mapFor(u, a)) && a.flash <= 0, team = u.stone ? TEAM.stone : spent ? TEAM.spent : TEAM[u.side] || TEAM.red; // a king in stone, asleep, is nobody's side yet
    const sw = Math.max(6, this.T - 2 - Math.round(a.lift)), sy = this.y0 + a.y + this.T - 3 + a.oy, cx = Math.round(this.x0 + a.x + this.T / 2 + a.ox);
    if (!wade && a.fade < 1 && this.rings === false) { ctx.globalAlpha = (1 - a.fade) * 0.9; ctx.fillStyle = 'rgba(31,28,42,0.5)'; ctx.fillRect(cx - sw / 2 + 1, Math.round(sy), sw - 2, 3); ctx.globalAlpha = 1; } // off a battle (a walked place, interior.js): a shadow, and nobody's side
    else if (!wade && a.fade < 1) {
      ctx.globalAlpha = (1 - a.fade) * 0.9;
      ctx.fillStyle = 'rgba(31,28,42,0.5)'; ctx.fillRect(cx - sw / 2 + 1, Math.round(sy), sw - 2, 3); // the shadow, under the ring
      ctx.fillStyle = HM.P[team.ring];
      ctx.fillRect(cx - sw / 2 + 2, Math.round(sy) - 1, sw - 4, 1); ctx.fillRect(cx - sw / 2 + 2, Math.round(sy) + 3, sw - 4, 1);
      ctx.fillRect(cx - sw / 2, Math.round(sy), 1, 3); ctx.fillRect(cx + sw / 2 - 1, Math.round(sy), 1, 3);
      ctx.fillRect(cx - sw / 2 + 1, Math.round(sy) - 1 + 0, 1, 1); ctx.fillRect(cx + sw / 2 - 2, Math.round(sy) - 1, 1, 1);
      ctx.fillRect(cx - sw / 2 + 1, Math.round(sy) + 3, 1, 1); ctx.fillRect(cx + sw / 2 - 2, Math.round(sy) + 3, 1, 1);
      ctx.globalAlpha = 1;
    }
    const flip = a.face < 0, map = a.flash > 0 ? FLASH() : mapFor(u, a);
    // HM.mapLook (for comparing looks; the defaults are the game's): line 'team' rings the figure in its side's colour,
    // 'neutral' in dark ink (the side then shows in the ring and the cloth); scale draws the figure smaller on the map
    // (a preview scale resamples the grid itself, nearest-neighbour, so the outline stays one true pixel: see shrunk)
    const look = HM.mapLook || {}, ink = look.line === 'neutral' || this.rings === false ? (spent ? 'i' : 'K') : team.line, k = 1;
    const cv = canvasOf(frame, flip, map), line = outlineOf(frame, flip, ink);
    const dw = Math.max(1, Math.round(w * a.sx * k)), dh = Math.max(1, Math.round(h * a.sy * k));
    const X = Math.round(fx - dw / 2), Y = Math.round(fy - dh) + (moving ? 0 : 0);
    ctx.globalAlpha = 1 - a.fade;
    if (wade) { ctx.drawImage(line, 0, 0, w + 2, h + 2 - wade, X - 1, Y - 1 + Math.round(wade * k), dw + 2, Math.round((h + 2 - wade) * a.sy * k)); ctx.drawImage(cv, 0, 0, w, h - wade, X, Y + Math.round(wade * k), dw, Math.round((h - wade) * a.sy * k)); } // stood in water to the shins
    else { ctx.drawImage(line, X - 1, Y - 1, dw + 2, dh + 2); ctx.drawImage(cv, X, Y, dw, dh); }
    // the Old Guard insignia, pinned at the shoulder of anyone the company has promoted; it catches the light now and then
    if (PROMOTED.has(u.cls) && u.side === 'blue' && a.fade < 1) {
      const px = Math.round(fx) + (flip ? -4 : 1), py = Y + Math.round(dh * 0.42), glint = (Math.floor(now / 90) + u.id * 7) % 40 === 0;
      ctx.fillStyle = HM.P.K; ctx.fillRect(px - 1, py - 1, 5, 5);
      ctx.fillStyle = HM.P.Y; ctx.fillRect(px, py, 3, 3);
      ctx.fillStyle = glint ? HM.P.W : HM.P.F; ctx.fillRect(px + 1, py, 1, 1);
    }
    ctx.globalAlpha = 1;
    if (wade) { // the water closes round the legs, and rings out
      const k = Math.floor(now / 180) % 3, wx = Math.round(fx), wy = Math.round(fy) - 1;
      ctx.fillStyle = HM.P.w; ctx.fillRect(wx - 5 - k, wy, 3, 1); ctx.fillRect(wx + 3 + k, wy, 3, 1);
      ctx.fillStyle = HM.P.U; ctx.fillRect(wx - 3, wy, 7, 1);
    } else if (ground === 'f' && a.lift < 1 && a.fade < 1) { // undergrowth in front of the feet
      const sway = Math.round(Math.sin(now / 700 + a.x) * 0.6), bx = Math.round(fx) - 6 + sway, by = Math.round(fy) - 3;
      ctx.fillStyle = HM.P.h; ctx.fillRect(bx, by + 1, 12, 2);
      ctx.fillStyle = HM.P.g; ctx.fillRect(bx + 1, by, 3, 2); ctx.fillRect(bx + 6, by, 4, 2); ctx.fillRect(bx + 3, by + 1, 3, 1);
      ctx.fillStyle = HM.P.G; ctx.fillRect(bx + 2, by, 1, 1); ctx.fillRect(bx + 7, by, 2, 1);
    }
    if (decorate && !u.dead) decorate(ctx, u, X, Y, dw);
  }
  /** effects and light over the units, and the weather over everything */
  drawOver(ctx, now) { this.fx.draw(ctx, now); this.lights.draw(ctx, now); this.amb.drawSky(ctx, now); }
  /** rising numbers, on the UI layer (a Pix), so they do not shake */
  drawPopups(p, toScreen = (x, y) => [x, y]) { // toScreen: the player's camera (view.js), from the field to the screen
    for (const q of this.popups) {
      const k = q.t / q.dur, rise = q.big ? ease.outBack(Math.min(1, k * 3)) * 10 : ease.outCubic(k) * 8;
      const jit = q.big && k < 0.25 ? (Math.floor(q.t / 30) % 2 ? 1 : -1) : 0;
      if (k > 0.8 && Math.floor(q.t / 40) % 2) continue; // blink out
      const [zx, zy] = toScreen(...this.zoomed(q.x, q.y)), x = zx + this.cam.x, y = zy + this.cam.y; // the numbers sit where the zoomed field puts the unit
      if (q.size === 2) { bigText(p, q.text, Math.round(x) + jit, Math.round(y - rise * 1.4), q.col); continue; }
      const w = HM.textWidth(q.text);
      HM.text(p, q.text, Math.round(x - w / 2) + jit, Math.round(y - rise), q.col, 'K');
    }
  }
}

/** text at twice the size, centred on x, ringed all round in ink so it reads over anything (damage numbers) */
function bigText(p, text, x, y, col) {
  const w = HM.textWidth(text), t = new HM.Pix(w + 2, 11);
  HM.text(t, text, 1, 1, col);
  const o = new HM.Pix(w + 2, 11);
  for (let j = 0; j < 11; j++) for (let i = 0; i < w + 2; i++) if (t.get(i, j)) o.set(i, j, t.get(i, j)); else if ([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1]].some(([dx, dy]) => t.get(i + dx, j + dy))) o.set(i, j, 'K');
  const X = Math.round(x - w - 1), Y = Math.round(y - 18);
  for (let j = 0; j < 11; j++) for (let i = 0; i < w + 2; i++) { const c = o.get(i, j); if (c) p.rect(X + i * 2, Y + j * 2, 2, 2, c); }
}

/** the sides' colours: the company in lapis, its enemies in ember red, the spent in grey (art/pal.js) */
const TEAM = { blue: { ring: 'b', line: 'b' }, red: { ring: 'D', line: 'D' }, spent: { ring: 'i', line: 'i' }, stone: { ring: 'x', line: 'k' } };
/** a one-pixel line of colour c round a sprite's silhouette, on a canvas one pixel bigger all round */
const LINES = new Map();
function outlineOf(rows, flip, c) {
  const key = (rows.__sk || (rows.__sk = Math.random().toString(36).slice(2))) + (flip ? 'f' : '') + c;
  let cv = LINES.get(key);
  if (!cv) {
    const w = rows[0].length, h = rows.length, solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && !'. '.includes(rows[y][flip ? w - 1 - x : x]);
    const p = new HM.Pix(w + 2, h + 2);
    for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) if (!solid(x, y) && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) p.set(x + 1, y + 1, c);
    cv = document.createElement('canvas'); cv.width = w + 2; cv.height = h + 2; p.draw(cv.getContext('2d'), 0, 0);
    LINES.set(key, cv);
  }
  return cv;
}

// a sprite grid resampled nearest-neighbour to a preview scale (HM.mapLook.scale), cached; at 1 the grid itself.
// For judging sizes only: a size the director picks is resampled from the original art, never shipped like this.
const SHRUNK = new Map();
function shrunk(rows, k) {
  if (k === 1) return rows;
  const key = (rows.__sk || (rows.__sk = Math.random().toString(36).slice(2))) + k;
  let g = SHRUNK.get(key);
  if (!g) {
    const w = rows[0].length, h = rows.length, W = Math.max(1, Math.round(w * k)), H = Math.max(1, Math.round(h * k));
    g = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => rows[Math.min(h - 1, Math.floor((y + 0.5) * h / H))][Math.min(w - 1, Math.floor((x + 0.5) * w / W))]).join(''));
    SHRUNK.set(key, g);
  }
  return g;
}

// sprites as small canvases, cached by grid, direction and recolouring
const CACHE = new Map();
let flashMap = null;
const FLASH = () => flashMap || (flashMap = Object.fromEntries(Object.keys(HM.P).map((c) => [c, 'w'])));
function canvasOf(rows, flip, map) {
  const key = (rows.__sk || (rows.__sk = Math.random().toString(36).slice(2))) + (flip ? 'f' : '') + (map ? (map.__sk || (map.__sk = Math.random().toString(36).slice(2))) : '');
  let cv = CACHE.get(key);
  if (!cv) {
    const w = rows[0].length, h = rows.length, p = new HM.Pix(w, h); p.stamp(rows, 0, 0, { flip, map });
    cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    p.draw(cv.getContext('2d'), 0, 0);
    CACHE.set(key, cv);
  }
  return cv;
}
