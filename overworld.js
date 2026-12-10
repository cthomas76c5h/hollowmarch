// The march, walked. The world of world.js painted once with the shared tiles (tiles.js), a camera that follows the
// company, and the places along the road. Standing on a battle place offers its chapter; everything else names itself.
// The screen knows nothing about battles: it asks its owner through onPlace(place) and gets control back afterwards.
import { WW, WH, WORLD, at, PLACES, walkable, regionOf, BANDS } from './world.js';
import { spriteOf } from './sprites.js';
import { paintWorld, FIRES } from './worldpaint.js';
import { Dialogue } from './dialogue.js';
import { Fog, passOpen, drawSecrets, drawDoodles, drawMap } from './explore.js';

const HM = window.HM;
const T = 16, VW = 320, VH = 180, STEP = 150; // ms per tile
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const CHASE = 5, LEASH = 7, ROAM = 3; // a band sees the company this far off, follows it this far from camp, wanders this far
const BAND_LOOK = { side: 'red', cls: 'reaver', look: 'pennant' }, BAND_SEC = { side: 'red', cls: 'archer', look: 'pennant' };
const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;

// ---------------------------------------------------------------- the painted world: made once per state of the march
let worldCv = null, worldKey = null;
function worldFor(flags) {
  const key = Object.keys(flags).filter((k) => flags[k]).sort().join() || 'start';
  if (worldKey === key) return worldCv;
  const p = paintWorld(flags), cv = document.createElement('canvas'); cv.width = WW * T; cv.height = WH * T;
  p.draw(cv.getContext('2d'));
  worldCv = cv; worldKey = key;
  return cv;
}

// small pictures for the smoke, cached by radius
const PUFF = {};
function puff(r) {
  if (PUFF[r]) return PUFF[r];
  const q = new HM.Pix(2 * r + 4, 2 * r + 4), o = r + 2;
  q.ellipse(o + 1, o + 1, r, Math.round(r * 0.8), 'l'); q.ellipse(o, o, r, Math.round(r * 0.8), 'L');
  q.ellipse(o - Math.round(r * 0.3), o - Math.round(r * 0.3), Math.max(1, Math.round(r * 0.5)), Math.max(1, Math.round(r * 0.35)), 'm');
  const cv = document.createElement('canvas'); cv.width = cv.height = 2 * r + 4; q.draw(cv.getContext('2d'));
  return (PUFF[r] = cv);
}

// river glints: a few authored spots per water tile, blinking in turn
const GLINTS = [];
for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) if (at(x, y) === '~' && h2(x, y) % 3 === 0) GLINTS.push([x * T + 3 + (h2(x, y) % 9), y * T + 4 + (h2(y, x) % 8), h2(x, y)]);

// ---------------------------------------------------------------- the screen
export class Overworld {
  /** state: { at: [x, y], flags: {} } (kept by the owner, so it survives battles). onPlace(place, done) runs a place. */
  /** camp: { waiting() -> how many conversations are waiting, run() -> make camp and hear the next one } */
  constructor({ state, onPlace, intro = null, onStep = null, camp = null }) {
    this.state = state; this.onPlace = onPlace; this.onStep = onStep; this.camp = camp;
    const [x, y] = state.at;
    this.wren = { x, y, px: x * T, py: y * T, face: 1 };
    this.trail = [[x, y]]; // where the company has been, newest first: Garran walks one behind
    this.garran = { px: x * T, py: y * T, face: 1 };
    this.walk = null; this.held = null; this.route = null;
    this.region = regionOf(x, y).name; this.regionT = 2600;
    this.menu = null;
    this.talk = intro ? new Dialogue(intro) : null;
    this.cam = this.camFor(x * T, y * T);
    this.fog = new Fog(state); this.sights = this.fog.look(x, y); // the map in the company's head
    this.mapOpen = false;
    // the bands: where each is (kept in the save), and where each is drawn (only here)
    state.bands = state.bands || {}; state.steps = state.steps || 0;
    for (const d of BANDS) if (!state.bands[d.id]) state.bands[d.id] = { x: d.at[0], y: d.at[1] };
    this.bv = {};
    for (const d of BANDS) { const b = state.bands[d.id]; this.bv[d.id] = { px: b.x * T, py: b.y * T, from: null, face: -1 }; }
  }

  camFor(px, py) {
    return [Math.max(0, Math.min(WW * T - VW, px + 8 - VW / 2)), Math.max(0, Math.min(WH * T - VH, py + 8 - VH / 2))];
  }
  place() { return PLACES[`${this.wren.x},${this.wren.y}`] || null; }
  open(x, y) { return walkable(at(x, y), this.state.flags) || passOpen(x, y, this.state.found); }

  // ------------------------------------------------------------------ input
  move(dx, dy) {
    if (this.talk || this.mapOpen) return;
    if (this.menu) { this.menu.i = (this.menu.i + dy + this.menu.items.length) % this.menu.items.length; return; }
    this.held = [dx, dy]; this.route = null;
    if (!this.walk) this.tryStep(dx, dy);
  }
  release(dx, dy) { if (this.held && this.held[0] === dx && this.held[1] === dy) this.held = null; }
  confirm() {
    if (this.mapOpen) { this.mapOpen = false; return; }
    if (this.talk) { this.talk.confirm(); if (this.talk.done) { this.talk = null; const a = this.afterTalk; this.afterTalk = null; a && a(); } return; }
    if (this.menu) { const m = this.menu; this.menu = null; m.items[m.i][1](); return; }
    if (this.walk) return;
    const pl = this.place(); if (pl) this.arriveAt(pl, true);
  }
  cancel() {
    if (this.mapOpen) { this.mapOpen = false; return; }
    if (this.talk) { this.talk.confirm(); if (this.talk.done) { this.talk = null; const a = this.afterTalk; this.afterTalk = null; a && a(); } return; }
    if (this.menu) { this.menu = null; return; }
    if (!this.walk) this.openCamp();
  }
  /** stop for the night, if the company has something to say to itself */
  openCamp() {
    const n = this.camp ? this.camp.waiting() : 0;
    this.menu = { i: 0, title: 'the road', items: [...(n ? [['make camp', () => this.camp.run()]] : []), ...(this.camp && this.camp.company ? [['the company', () => this.camp.company()]] : []), ['the map', () => { this.mapOpen = true; }], ['keep walking', () => {}]] };
  }
  point(x, y) { this.hover = [Math.floor((x + this.cam[0]) / T), Math.floor((y + this.cam[1]) / T)]; }
  pointMenu(x, y) {
    const m = this.menu; if (!m || !m.box) return false;
    const [mx, my, mw] = m.box, k = Math.floor((y - my - 6) / 11);
    if (x >= mx && x < mx + mw && k >= 0 && k < m.items.length) { m.i = k; return true; }
    if (this.menu) { this.menu = null; return false; } // a click outside closes it
    return false;
  }
  /** a click on the map: walk there along the shortest open road */
  click() {
    if (this.mapOpen) { this.mapOpen = false; return true; }
    if (this.talk || this.menu || !this.hover) return false;
    const [tx, ty] = this.hover;
    if (tx === this.wren.x && ty === this.wren.y) return false;
    const r = this.pathTo(tx, ty); if (!r) return true;
    this.route = r; this.held = null;
    if (!this.walk) this.nextFromRoute();
    return true;
  }
  pathTo(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= WW || ty >= WH || !this.open(tx, ty) || !this.fog.mapped(tx, ty)) return null; // nobody plans a route across blank parchment
    const prev = new Map(), k = (x, y) => y * WW + x, start = k(this.wren.x, this.wren.y), q = [[this.wren.x, this.wren.y]];
    prev.set(start, -1);
    while (q.length) {
      const [x, y] = q.shift();
      if (x === tx && y === ty) break;
      for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= WW || ny >= WH || prev.has(k(nx, ny)) || !this.open(nx, ny) || !this.fog.mapped(nx, ny)) continue; prev.set(k(nx, ny), k(x, y)); q.push([nx, ny]); }
    }
    if (!prev.has(k(tx, ty))) return null;
    const out = []; for (let c = k(tx, ty); c !== start; c = prev.get(c)) out.unshift([c % WW, (c / WW) | 0]);
    return out;
  }

  // ------------------------------------------------------------------ walking
  tryStep(dx, dy) {
    const w = this.wren; if (dx) w.face = dx;
    const nx = w.x + dx, ny = w.y + dy;
    const blocker = this.bandAt(nx, ny); if (blocker && !this.state.bands[blocker.id].peace) return false; // a band at peace stands aside
    if (!this.open(nx, ny)) { if (at(nx, ny) === 's' && !this.bumped) { this.bumped = true; this.say([[null, 'The fords are held by Grey Pennants. Their camp is the fort on the north bank.']]); } return false; }
    this.walk = { from: [w.x * T, w.y * T], to: [nx * T, ny * T], t: 0 };
    this.trail.unshift([nx, ny]); this.trail.length = Math.min(this.trail.length, 3);
    w.x = nx; w.y = ny;
    const g = this.trail[1]; this.gwalk = { from: [this.garran.px, this.garran.py], to: [g[0] * T, g[1] * T] };
    if (g[0] * T !== this.garran.px) this.garran.face = Math.sign(g[0] * T - this.garran.px);
    this.moveBands();
    return true;
  }
  nextFromRoute() {
    if (!this.route || !this.route.length) { this.route = null; return false; }
    const [nx, ny] = this.route.shift();
    if (!this.tryStep(nx - this.wren.x, ny - this.wren.y)) { this.route = null; return false; }
    return true;
  }
  landed() {
    const w = this.wren;
    this.state.at = [w.x, w.y];
    this.sights.push(...this.fog.look(w.x, w.y)); // new country goes on the map
    if (this.onPlace && this.onPlace.underfoot) this.sights.push(...(this.onPlace.underfoot(w.x, w.y) || [])); // something on the ground itself (Merrin reads the lamp roads)
    if (this.onStep) this.onStep(); // the company and every band have moved: keep it
    this.afterLanding();
  }
  afterLanding() {
    const w = this.wren;
    const reg = regionOf(w.x, w.y).name; if (reg !== this.region) { this.region = reg; this.regionT = 2600; }
    const met = this.contact();
    if (met) { this.route = null; this.held = null; this.meet(met); return; }
    if (this.sights.length) { const sg = this.sights; this.sights = []; this.route = null; this.held = null; this.say(sg, () => this.afterLanding()); return; } // a landmark, seen for the first time
    const pl = this.place();
    if (pl) { this.route = null; this.held = null; this.arriveAt(pl, false); return; }
    if (this.route) this.nextFromRoute(); else if (this.held) this.tryStep(...this.held);
  }

  // ------------------------------------------------------------------ the roaming bands
  /** Is this band on the road yet? The march's bands from the start, the south's once the fords are open, the vale's past the Spine. */
  live(d) {
    const b = this.state.bands[d.id], f = this.state.flags;
    if (b.beaten || b.gone) return false;
    const found = this.state.found || {}; // a secret way into the south or the vale puts its bands on the road early
    if (d.home === 'lock') return false; // met only through the lock-house (game.js lockEncounter)
    if (d.home === 'coast') return !!found.departed && !f.cassiel; // Act II (any order): on the strand until the company has been to the vault
    if (d.home === 'avel') return !!found.departed && !f.avel; // Act II (any order): on the Avel road until the company has been to the College
    if (d.home === 'exile') return !!((this.state.found || {}).leads || {}).thale && !f.exile; // on the river road once the ferry is a lead
    if (d.home === 'hollow') return !!found.departed; // Act II's: on the road only once the company has left home
    return d.home === 'north' || (d.home === 'vale' ? !!(f.greywater || found.weir) : !!(f.smoke || found.stones));
  }
  bandAt(x, y, except = null) { return BANDS.find((d) => d !== except && this.live(d) && this.state.bands[d.id].x === x && this.state.bands[d.id].y === y) || null; }
  bandOpen(x, y, d) { return this.open(x, y) && !PLACES[`${x},${y}`] && !this.bandAt(x, y, d) && !(x === this.wren.x && y === this.wren.y); }
  /** One step on a band's way to (tx, ty), by the shortest open road, or null. Searches only nearby. */
  bandStep(d, tx, ty) {
    const b = this.state.bands[d.id], k = (x, y) => y * WW + x, prev = new Map([[k(b.x, b.y), -1]]), q = [[b.x, b.y]];
    for (let n = 0; q.length && n < 400; n++) {
      const [x, y] = q.shift();
      if (Math.abs(x - tx) + Math.abs(y - ty) <= (tx === this.wren.x && ty === this.wren.y ? 1 : 0)) {
        let c = k(x, y), p = prev.get(c); if (p === -1) return null;
        while (prev.get(p) !== -1) { c = p; p = prev.get(c); }
        return [c % WW, (c / WW) | 0];
      }
      for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (prev.has(k(nx, ny)) || !this.bandOpen(nx, ny, d)) continue; prev.set(k(nx, ny), k(x, y)); q.push([nx, ny]); }
    }
    return null;
  }
  /** The company took a step: every band on the road takes one too. They chase what they see, and go home when it gets away. */
  moveBands() {
    const n = ++this.state.steps;
    for (const d of BANDS) {
      if (!this.live(d)) continue;
      const b = this.state.bands[d.id], home = { x: d.at[0], y: d.at[1] };
      let to = null;
      if (b.rest) b.rest--;
      const seen = !d.still && !b.rest && !b.peace && !b.wary && dist(b, this.wren) <= CHASE && dist(this.wren, home) <= LEASH; // a band at peace with the company lets it pass
      if (seen) to = this.bandStep(d, this.wren.x, this.wren.y);
      else if (dist(b, home) > ROAM) to = this.bandStep(d, home.x, home.y);
      else if (b.wary && (b.x !== home.x || b.y !== home.y)) to = this.bandStep(d, home.x, home.y); // slipped once: it keeps to its camp
      else if (!b.wary && (n + h2(home.x, home.y)) % 2 === 0) { // a lazy wander round the camp
        const [dx, dy] = DIRS[h2(n, home.x * 7 + home.y) % 4], nx = b.x + dx, ny = b.y + dy;
        if (dist({ x: nx, y: ny }, home) <= ROAM && this.bandOpen(nx, ny, d)) to = [nx, ny];
      }
      if (!to) continue;
      const v = this.bv[d.id]; v.from = [b.x * T, b.y * T]; if (to[0] !== b.x) v.face = Math.sign(to[0] - b.x);
      b.x = to[0]; b.y = to[1];
    }
  }
  /** a band next to the company, spoiling for it */
  contact() { return BANDS.find((d) => { const b = this.state.bands[d.id]; return this.live(d) && !b.rest && !b.peace && dist(b, this.wren) <= 1; }) || null; }
  meet(d) {
    const b = this.state.bands[d.id], lines = this.onPlace && this.onPlace.bandLines ? this.onPlace.bandLines(d) : [[null, 'Grey Pennants!']];
    this.say(lines, () => this.meetAgain(d));
  }
  /** what the company can do about a band: the owner's answers if it has them, else fight or slip away */
  meetAgain(d) {
    const b = this.state.bands[d.id], O = this.onPlace || {};
    const items = O.bandChoices ? O.bandChoices(d) : [['fight', () => O.band(d)], ['slip away', () => { b.rest = 6; b.wary = 1; if (this.onStep) this.onStep(); }]];
    this.menu = { i: 0, title: O.bandTitle ? O.bandTitle(d) : `grey pennants  ${d.size} strong`, items };
  }

  // ------------------------------------------------------------------ places
  arriveAt(pl, asked) {
    const f = this.state.flags;
    if (pl.kind === 'battle' && pl.chapter && !f[pl.chapter]) {
      if (!this.onPlace || !this.onPlace.has(pl)) { // here before the story is: the place says so, once (or when asked)
        if (asked || !this.seen({ id: `early:${pl.id}` })) this.say(this.onPlace && this.onPlace.early ? this.onPlace.early(pl) : [[null, `${pl.name}. The road beyond this point is still being built.`]]);
        return;
      }
      // what the company has found that bears on this battle, under the choice of how to march in (ACT_I_REVIEW_6.md, weakness 1)
      const menu = () => { this.menu = { i: 0, title: pl.name, items: [[pl.march || 'march in', () => this.onPlace.run(pl)], ...(this.onPlace.ways ? this.onPlace.ways(pl) : []), ['not yet', () => {}]], notes: this.onPlace.known ? this.onPlace.known(pl) : [] }; };
      const pre = this.onPlace.preBattle ? this.onPlace.preBattle(pl) : null;
      if (pre && pre.length) this.say(pre, menu); else menu();
      return;
    }
    const gifts = this.onPlace && this.onPlace.gifts ? this.onPlace.gifts(pl) : []; // asked before the visit is counted
    let lines = this.onPlace && this.onPlace.lines(pl);
    const inside = this.onPlace && this.onPlace.inside ? this.onPlace.inside(pl) : null; // a place you can walk into
    if (inside) {
      const fed0 = this.onPlace.arrive ? this.onPlace.arrive(pl) : null, menu = () => { this.menu = { i: 0, title: pl.name, items: [[inside, () => this.onPlace.enter(pl)], ['not now', () => {}]] }; };
      const show = lines && (asked || !this.seen(pl)) ? this.news(pl, lines, asked) : [];
      if (show.length || gifts.length) this.say([...(show.length ? fed0 || [] : []), ...show, ...gifts], menu); else menu();
      return;
    }
    const fed = this.onPlace && this.onPlace.arrive ? this.onPlace.arrive(pl) : null; // a village may feed the company
    const show = lines && (asked || !this.seen(pl)) ? this.news(pl, lines, asked) : [];
    if (show.length || fed || gifts.length) this.say([...(fed || []), ...show, ...gifts]); // the village feeds the company first; the scene ends on its own last word (and what it gives)
  }
  /** a place come back to says only what has changed (asked, with z, it says everything again) */
  news(pl, lines, asked) {
    const h = (this.state.heard = this.state.heard || {}), mine = (h[pl.id] = h[pl.id] || []);
    const key = (l) => { let k = 0; for (const ch of `${l[0] || ''}|${l[1]}`) k = (k * 31 + ch.charCodeAt(0)) | 0; return k; };
    const fresh = lines.filter((l) => !mine.includes(key(l)));
    for (const l of fresh) mine.push(key(l));
    if (asked) return lines;
    if (fresh.length && mine.length > fresh.length && fresh[0] !== lines[0]) fresh.unshift([null, `${pl.name}, again.`]);
    return fresh;
  }
  seen(pl) { const s = (this.state.seen = this.state.seen || {}), k = this.onPlace && this.onPlace.seenKey && PLACES[`${this.wren.x},${this.wren.y}`] === pl ? this.onPlace.seenKey(pl) : pl.id; const was = s[k]; s[k] = 1; return was; }
  say(lines, then) { this.talk = new Dialogue(lines, { dim: 0.25 }); this.afterTalk = then || null; }

  // ------------------------------------------------------------------ clock
  update(dt) {
    if (this.talk) this.talk.update(dt);
    this.regionT = Math.max(0, this.regionT - dt);
    if (this.walk) {
      const wk = this.walk; wk.t += dt;
      const u = Math.min(1, wk.t / STEP), g = this.gwalk;
      this.wren.px = Math.round(wk.from[0] + (wk.to[0] - wk.from[0]) * u); this.wren.py = Math.round(wk.from[1] + (wk.to[1] - wk.from[1]) * u);
      this.garran.px = Math.round(g.from[0] + (g.to[0] - g.from[0]) * u); this.garran.py = Math.round(g.from[1] + (g.to[1] - g.from[1]) * u);
      for (const d of BANDS) { const v = this.bv[d.id], b = this.state.bands[d.id]; if (!v.from) continue; v.px = Math.round(v.from[0] + (b.x * T - v.from[0]) * u); v.py = Math.round(v.from[1] + (b.y * T - v.from[1]) * u); if (u >= 1) v.from = null; }
      if (u >= 1) { this.walk = null; this.landed(); }
    }
    // the camera eases after the company
    const [tx, ty] = this.camFor(this.wren.px, this.wren.py);
    this.cam[0] += (tx - this.cam[0]) * Math.min(1, dt / 120); this.cam[1] += (ty - this.cam[1]) * Math.min(1, dt / 120);
    if (Math.abs(tx - this.cam[0]) < 0.5) this.cam[0] = tx; if (Math.abs(ty - this.cam[1]) < 0.5) this.cam[1] = ty;
  }

  // ------------------------------------------------------------------ drawing
  draw(c, now) {
    if (this.mapOpen) { const p = new HM.Pix(VW, VH); drawMap(p, now, this.fog, this.state.found || {}, this.state.flags, this.wren); p.draw(c, 0, 0); return; }
    const cx = Math.round(this.cam[0]), cy = Math.round(this.cam[1]);
    c.drawImage(worldFor(this.state.flags), cx, cy, VW, VH, 0, 0, VW, VH);
    // the river catches the light
    c.fillStyle = HM.P.U;
    for (const [x, y, r] of GLINTS) {
      if (x < cx - 4 || y < cy - 4 || x > cx + VW || y > cy + VH) continue;
      const ph = (now / 700 + r) % 6; if (ph < 3) c.fillRect(x - cx + (ph < 1.5 ? 0 : 1), y - cy, ph < 1.5 ? 3 : 2, 1);
    }
    // smoke from the burnt mill until the fords are taken back, and a thinner thread after
    this.smoke(c, now, 27 * T + 6 - cx, 16 * T - 2 - cy, this.state.flags.smoke ? 3 : 7);
    const q = new HM.Pix(VW, VH), fl = Math.floor(now / 120) % 3;
    for (const [x, y, flag] of FIRES) if (!this.state.flags[flag]) { const X = x - cx, Y = y - cy; q.ellipse(X, Y + 1, 2, 3, 'D'); q.ellipse(X, Y - fl % 2, 1, 2 + (fl === 1 ? 1 : 0), 'E'); q.set(X, Y - 3 - fl, 'F'); }
    drawSecrets(q, now, this.fog, this.state.found || {}, cx, cy, this.wren); // the opened ways, the hidden places, the goat
    q.draw(c, 0, 0);
    // the company: Garran a step behind Wren, drawn back to front
    const units = HM.units || {}, frame = Math.floor(now / 420) % 2, moving = !!this.walk;
    const list = [[units.garran, this.garran, 1], [units.wren, this.wren, 0]];
    for (const d of BANDS) if (this.live(d)) { const v = this.bv[d.id], b = this.state.bands[d.id]; if (!this.fog.mapped(b.x, b.y)) continue; if (v.px > cx - 24 && v.px < cx + VW + 8 && v.py > cy - 24 && v.py < cy + VH + 8) list.push([null, v, 0, d]); }
    list.sort((a, b) => a[1].py - b[1].py);
    for (const [frames, u, k, band] of list) {
      if (band) { this.drawBand(c, now, band, u, cx, cy, moving); continue; }
      if (!frames) continue;
      const f0 = frames[0], X = u.px - cx + 8 - f0[0].length / 2, Y = u.py - cy + 16 - f0.length - (moving && ((now / 75) | 0) % 2 ? 1 : 0);
      c.fillStyle = 'rgba(31,28,42,0.45)'; c.fillRect(u.px - cx + 2, u.py - cy + 13, 12, 2);
      HM.blit(c, frames[(frame + k) % frames.length], X, Y, { flip: u.face < 0 });
    }
    // the edge of the known world, and the mapmaker's guesses beyond it
    this.fog.draw(c, cx, cy);
    const p = new HM.Pix(VW, VH);
    drawDoodles(p, this.fog, cx, cy);
    // the interface
    if (this.hover && !this.menu && !this.talk) this.drawHover(p, now, cx, cy);
    const pl = this.place();
    if (pl && !this.walk) this.plate(p, pl);
    if (this.regionT > 0 && !this.talk) {
      const s = this.region, w = HM.textWidth(s) + 14, k = Math.min(1, this.regionT / 400, (2600 - this.regionT) / 300);
      HM.panel(p, 6 - Math.round((1 - k) * (w + 8)), 160, w, 16); HM.text(p, s, 13 - Math.round((1 - k) * (w + 8)), 164, 'x');
    }
    if (this.state.stores != null && !this.talk) this.drawStores(p);
    if (this.menu) this.drawMenu(p, now);
    if (!this.menu && !this.talk && !this.walk) { const h = this.camp && this.camp.waiting() ? 'x  camp / company' : 'x  company / map'; HM.text(p, h, 314 - HM.textWidth(h), 168, 'w', 'K'); }
    p.draw(c, 0, 0);
    if (this.talk) this.talk.draw(c, now);
  }
  /** a band on the road: its grey rag on a pole, the sergeant and one more, a third behind if it is a big one */
  drawBand(c, now, d, v, cx, cy, moving) {
    const b = this.state.bands[d.id], X = v.px - cx, Y = v.py - cy, frame = Math.floor(now / 420) % 2, bob = v.from && ((now / 75) | 0) % 2 ? 1 : 0;
    const q = new HM.Pix(24, 30);
    q.vline(16, 1, 22, 's'); q.vline(17, 1, 22, 'r'); q.rect(18, 1, 6, 4, 'l'); q.rect(18, 1, 6, 1, 'L'); q.set(23, 5, 'l'); // the grey rag
    q.draw(c, X - 4 - (v.face < 0 ? 0 : 10), Y - 12 - bob);
    if (b.rest) c.globalAlpha = 0.55; // licking its wounds: no threat for now
    const lead = spriteOf(BAND_LOOK), sec = spriteOf(BAND_SEC), flip = v.face < 0;
    c.fillStyle = 'rgba(31,28,42,0.45)'; c.fillRect(X + 2, Y + 13, 16, 2);
    if (sec.frames) HM.blit(c, sec.frames[(frame + 1) % sec.frames.length], X - 4 + (flip ? 5 : -5), Y - 11 - bob, { flip, map: sec.map });
    if (lead.frames) HM.blit(c, lead.frames[frame % lead.frames.length], X - 4, Y - 8 - bob, { flip, map: lead.map });
    c.globalAlpha = 1;
  }
  smoke(c, now, x0, y0, n) {
    if (x0 < -80 || x0 > VW + 20 || y0 < -20 || y0 > VH + 80) return;
    const life = 4600;
    for (let k = 0; k < n; k++) {
      const a = ((now + (k * life) / n) % life) / life;
      const r = Math.round(2 + a * (n > 3 ? 7 : 4)), X = Math.round(x0 - a * a * 44 + Math.sin(now / 600 + k * 2) * 1.5), Y = Math.round(y0 - a * 56);
      c.globalAlpha = Math.max(0, (n > 3 ? 0.85 : 0.5) * (1 - a * a)); c.drawImage(puff(r), X - r - 2, Y - r - 2);
    }
    c.globalAlpha = 1;
  }
  plate(p, pl) {
    const s = pl.name, w = HM.textWidth(s) + 16, x = 160 - w / 2;
    HM.panel(p, x, 4, w, 18, { seal: pl.kind === 'battle' }); HM.text(p, s, x + 8, 9, 'k');
    if (!this.menu && !this.talk) { const h = 'z  look around'; if (this.onPlace && this.onPlace.lines(pl)) HM.text(p, h, 160 - HM.textWidth(h) / 2, 25, 'w', 'K'); }
  }
  drawHover(p, now, cx, cy) {
    const [tx, ty] = this.hover, X = tx * T - cx, Y = ty * T - cy;
    if (X < -16 || Y < -16 || X > VW || Y > VH) return;
    const ok = this.open(tx, ty) && this.fog.mapped(tx, ty), c = ok ? 'w' : 'R', b = Math.floor(now / 400) % 2;
    for (const [ax, ay, sx, sy] of [[X - b, Y - b, 1, 1], [X + 15 + b, Y - b, -1, 1], [X - b, Y + 15 + b, 1, -1], [X + 15 + b, Y + 15 + b, -1, -1]]) {
      p.hline(Math.min(ax, ax + sx * 3), Math.max(ax, ax + sx * 3), ay, c); p.vline(ax, Math.min(ay, ay + sy * 3), Math.max(ay, ay + sy * 3), c);
    }
  }
  /** the company's provisions, top left: a sack for each share it could give away */
  drawStores(p) {
    const n = this.state.stores, max = 8, w = 30 + max * 5;
    HM.panel(p, 4, 4, w, 14); HM.text(p, 'pack', 8, 7, 'x');
    for (let i = 0; i < max; i++) { const X = 30 + i * 5; p.rect(X, 8, 3, 5, i < n ? 'y' : 'v'); p.set(X + 1, 7, i < n ? 'K' : 'v'); }
  }
  drawMenu(p, now) {
    const m = this.menu, notes = m.notes || [], w = Math.max(70, HM.textWidth(m.title) + 20, ...m.items.map(([s]) => HM.textWidth(s) + 26), ...notes.map((s) => HM.textWidth(s) + 20));
    const h = m.items.length * 11 + 22 + (notes.length ? notes.length * 10 + 6 : 0);
    const sx = this.wren.px - Math.round(this.cam[0]), sy = this.wren.py - Math.round(this.cam[1]);
    const x = sx < 160 ? Math.min(314 - w, sx + 24) : Math.max(6, sx - w - 8), y = Math.max(28, Math.min(174 - h, sy - 12));
    HM.panel(p, x, y, w, h); HM.text(p, m.title, x + 8, y + 5, 'x');
    p.hline(x + 6, x + w - 7, y + 15, 'v');
    m.box = [x, y + 12, w];
    m.items.forEach(([s], i) => HM.text(p, s, x + 16, y + 18 + i * 11, i === m.i ? 'k' : 'x'));
    if (notes.length) { // what the company has for this: read, not chosen
      const ny = y + 18 + m.items.length * 11 + 2; p.hline(x + 6, x + w - 7, ny - 2, 'v');
      notes.forEach((s, i) => HM.text(p, s, x + 10, ny + 2 + i * 10, 'v'));
    }
    p.stamp(['.KKK.....', 'KwwwKKKK.', 'KwVwwwwwK', 'KwVVKKKK.', 'KvVVwK...', '.KvvVK...', '..KKK....'], x + 3 + (Math.floor(now / 300) % 2), y + 18 + m.i * 11);
  }
}
