// Inside a place: a small walkable room of the march, the way a town is in an old adventure game. Wren walks it
// alone (the rest of the company is with her; they speak in the conversations). Z looks at whatever she is facing,
// or talks to whoever is there. Walking onto the way out leaves. A room is data (rooms.js): a grid, a painter, the
// things in it, the people in it. Nothing here touches the rules of battle.
// A room may instead stand on a place a battle is fought on (room.place: docs/EXPLORATION_PLAN.md): the field's own
// painting and ground, seen as the battle sees it (400×225 of the field), with the people drawn as the battle draws
// them (stage/stage.js, at 80%). Then what is solid, where the way out is and where everyone stands are on the field's
// tiles. Rooms without a place are as they always were.
import { Dialogue } from './dialogue.js';
import { Stage } from './stage/stage.js';
import { spriteOf } from './sprites.js';

const HM = window.HM;
const VW = 320, VH = 180, STEP = 170;
/** a place is walked at the battle's standard view (DIRECTION.md: a 20px field is seen 400×225), a little quicker */
const PLACE_VIEW = 400, PLACE_STEP = 130;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export class Interior {
  /** room: a rooms.js definition; ctx: what the lines may read (stage, who walks, found, fates); onExit(lines) */
  constructor({ room, ctx, onExit }) {
    this.room = room; this.ctx = ctx; this.onExit = onExit;
    const pl = (this.place = room.place ? room.place(ctx) : null); // { field, grid }: the place, in this state
    this.T = pl ? pl.field.T || 20 : 16; this.z = pl ? VW / PLACE_VIEW : 1; this.step = pl ? PLACE_STEP : STEP;
    this.grid = (pl ? pl.grid : room.grid).map((r) => r.split(''));
    if (room.setup) room.setup(this, ctx);
    this.W = this.grid[0].length; this.H = this.grid.length;
    const [x, y] = room.startAt ? room.startAt(ctx) : room.start;
    const T = this.T;
    this.wren = { x, y, px: x * T, py: y * T, face: [0, -1], flip: false };
    // someone may stand with someone else (two captains at one table): each figure answers for both
    const here = room.npcs.filter((n) => !n.when || n.when(ctx)).flatMap((n) => [n, ...(n.with || []).map((w) => ({ ...n, ...w, with: null }))]);
    this.npcs = here.map((n) => ({ ...n, x: n.at[0], y: n.at[1], px: n.at[0] * T, py: n.at[1] * T, k: 0, t: 0, from: null, flip: !!n.flip }));
    if (pl) { // the people, as the battle draws them: Wren first, then everyone else
      const units = [{ id: 0, side: 'blue', name: 'Wren', cls: 'lord', x, y, hp: 1, maxhp: 1 },
        ...this.npcs.map((n, i) => ({ id: i + 1, side: n.sprite.side || 'blue', name: n.sprite.name, cls: n.sprite.cls, look: n.sprite.look, map: n.sprite.map || null, x: n.x, y: n.y, hp: 1, maxhp: 1 }))];
      this.S = new Stage({ B: { units }, field: pl.field, spriteOf, seed: 5 });
      this.S.spriteScale = 0.8; this.S.rings = false; // nobody is on a side here
      this.npcs.forEach((n, i) => { n.uid = i + 1; this.S.actor(i + 1).face = n.flip ? -1 : 1; });
    }
    this.walk = null; this.held = null; this.route = null; this.menu = null;
    this.titleT = 2600;
    const intro = room.intro ? room.intro(ctx).filter(Boolean) : [];
    this.talk = intro.length ? new Dialogue(intro, { dim: 0.12, scene: true }) : null; this.afterTalk = null;
    if (room.onEnter) room.onEnter(ctx);
    this.cam = this.camFor(this.wren.px, this.wren.py);
    this.repaint();
  }
  /** paint the room once (again when something in it changes) */
  repaint() {
    if (this.place) return; // a place's painting is the field's own, painted once for every state (fields.js)
    const T = this.T, p = new HM.Pix(this.W * T, this.H * T);
    this.room.paint(p, this);
    const cv = document.createElement('canvas'); cv.width = this.W * T; cv.height = this.H * T;
    p.draw(cv.getContext('2d')); this.bg = cv;
  }
  camFor(px, py) {
    const T = this.T, mw = this.W * T, mh = this.H * T, vw = VW / this.z, vh = VH / this.z, h = T / 2;
    return [mw <= vw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, px + h - vw / 2)), mh <= vh ? (mh - vh) / 2 : Math.max(0, Math.min(mh - vh, py + h - vh / 2))];
  }
  cell(x, y) { return x < 0 || y < 0 || x >= this.W || y >= this.H ? '#' : this.grid[y][x]; }
  thingAt(x, y) { return this.room.things.find((t) => t.at.some(([a, b]) => a === x && b === y) && (!t.when || t.when(this.ctx))) || null; }
  npcAt(x, y) { return this.npcs.find((n) => n.x === x && n.y === y) || null; }
  blocked(x, y) {
    if (this.room.solid.includes(this.cell(x, y))) return true;
    const t = this.thingAt(x, y); if (t && !t.floor) return true;
    return !!this.npcAt(x, y);
  }

  // ------------------------------------------------------------------ input
  move(dx, dy) {
    if (this.talk) return;
    if (this.menu) { this.menu.i = (this.menu.i + dy + this.menu.items.length) % this.menu.items.length; return; }
    this.held = [dx, dy]; this.route = null;
    if (!this.walk) this.tryStep(dx, dy);
  }
  release(dx, dy) { if (this.held && this.held[0] === dx && this.held[1] === dy) this.held = null; }
  confirm() {
    if (this.talk) { this.talk.confirm(); if (this.talk.done) { this.talk = null; const a = this.afterTalk; this.afterTalk = null; a && a(); } return; }
    if (this.menu) { const m = this.menu; this.menu = null; m.items[m.i][1](); return; }
    if (this.walk) return;
    this.interact();
  }
  cancel() {
    if (this.talk) { this.confirm(); return; }
    if (this.menu) { this.menu = null; return; }
    if (!this.walk) this.menu = { i: 0, items: [['stay', () => {}], [this.room.leave || 'leave', () => this.leave()]] };
  }
  say(lines, then) { lines = lines.filter(Boolean); if (!lines.length) { then && then(); return; } this.talk = new Dialogue(lines, { dim: 0.12, scene: true }); this.afterTalk = then || null; }
  /** what Wren is facing: someone, or something worth a look */
  facing() {
    const w = this.wren, x = w.x + w.face[0], y = w.y + w.face[1];
    return this.npcAt(x, y) || this.thingAt(x, y) || this.thingAt(w.x, w.y) || null;
  }
  interact() {
    const it = this.facing(); if (!it || !it.lines) return;
    if (it.route) it.paused = 2000; // someone on a round stops to listen
    this.say(this.news(it), () => { if (it.after) it.after(this.ctx, this); });
  }
  /** a thing or person come back to says only what has changed since (docs/ACT_I_REVIEW_5.md: revisits replayed in full).
   *  Nothing new: its first line, as a reminder (marked stale, so a harness can skip it). What ends the room is exempt. */
  news(it) {
    const lines = it.lines(this.ctx).filter(Boolean);
    const save = this.ctx.save; if (!save || it.ends || it.replay) return lines;
    const h = (save.heardIn = save.heardIn || {}), mine = (h[`${this.room.id}:${it.id}`] = h[`${this.room.id}:${it.id}`] || []);
    const key = (l) => { let k = 0; for (const ch of JSON.stringify(l)) k = (k * 31 + ch.charCodeAt(0)) | 0; return k; };
    const fresh = lines.filter((l) => !mine.includes(key(l)));
    if (!mine.length) { for (const l of lines) mine.push(key(l)); return lines; }
    for (const l of fresh) mine.push(key(l));
    if (!fresh.length) { const r = lines.slice(0, 1); r.stale = true; return r; }
    if (!it.npc && !this.npcs.includes(it) && fresh[0] !== lines[0] && it.name) fresh.unshift([null, `${it.name[0].toUpperCase()}${it.name.slice(1)}, again.`]);
    return fresh;
  }
  leave() {
    const no = this.room.stay ? this.room.stay(this.ctx) : null; // somewhere Wren is wanted first
    const T = this.T;
    if (no) { if (this.back) { const [x, y] = this.back; this.wren.x = x; this.wren.y = y; this.wren.px = x * T; this.wren.py = y * T; } this.route = null; this.held = null; this.say(no); return; }
    // a leaving that has to be chosen (Hollowmarch's last night): asked at the gate, and "not yet" is always an answer
    const ask = !this.asked && this.room.farewell ? this.room.farewell(this.ctx) : null;
    if (ask) {
      const stepBack = () => { if (this.back) { const [x, y] = this.back; this.wren.x = x; this.wren.y = y; this.wren.px = x * T; this.wren.py = y * T; } };
      this.route = null; this.held = null;
      this.menu = { i: 1, items: [[ask.yes, () => { this.asked = true; if (ask.then) ask.then(); this.say(ask.lines, () => this.leave()); }],
        [ask.no, ask.away ? () => { this.asked = true; this.onExit && this.onExit(null, 'away'); } : stepBack]] }; // away: the other answer leaves by the road instead
      return;
    }
    const lines = this.room.exitLines ? this.room.exitLines(this.ctx) : null; this.onExit && this.onExit(lines);
  }
  point(x, y) { this.hover = [Math.floor((x / this.z + this.cam[0]) / this.T), Math.floor((y / this.z + this.cam[1]) / this.T)]; }
  pointMenu() { return false; }
  /** a click: walk there, or up to whatever is there and look at it */
  click() {
    if (this.talk || this.menu || !this.hover) return false;
    const [tx, ty] = this.hover, it = this.npcAt(tx, ty) || this.thingAt(tx, ty);
    const goals = it && !it.floor ? DIRS.map(([dx, dy]) => [tx + dx, ty + dy]).filter(([x, y]) => !this.blocked(x, y) || (x === this.wren.x && y === this.wren.y)) : [[tx, ty]];
    if (it && !it.floor && goals.some(([x, y]) => x === this.wren.x && y === this.wren.y)) { this.wren.face = [tx - this.wren.x, ty - this.wren.y]; this.interact(); return true; }
    const r = this.pathTo(goals); if (!r) return true;
    this.route = r; this.held = null; this.then = it && !it.floor ? [tx, ty] : null;
    if (!this.walk) this.nextFromRoute();
    return true;
  }
  pathTo(goals) {
    const k = (x, y) => y * this.W + x, want = new Set(goals.map(([x, y]) => k(x, y))), start = k(this.wren.x, this.wren.y);
    const prev = new Map([[start, -1]]), q = [[this.wren.x, this.wren.y]]; let end = null;
    while (q.length) {
      const [x, y] = q.shift(); if (want.has(k(x, y))) { end = k(x, y); break; }
      for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (prev.has(k(nx, ny)) || this.blocked(nx, ny)) continue; prev.set(k(nx, ny), k(x, y)); q.push([nx, ny]); }
    }
    if (end === null || end === start) return end === start ? [] : null;
    const out = []; for (let c = end; c !== start; c = prev.get(c)) out.unshift([c % this.W, (c / this.W) | 0]);
    return out;
  }

  // ------------------------------------------------------------------ walking
  tryStep(dx, dy) {
    const w = this.wren; w.face = [dx, dy]; if (dx) w.flip = dx < 0;
    const nx = w.x + dx, ny = w.y + dy;
    if (this.blocked(nx, ny)) return false;
    this.walk = { from: [w.px, w.py], to: [nx * this.T, ny * this.T], t: 0 }; this.back = [w.x, w.y]; w.x = nx; w.y = ny;
    return true;
  }
  nextFromRoute() {
    if (!this.route || !this.route.length) {
      this.route = null;
      if (this.then) { const [tx, ty] = this.then; this.then = null; this.wren.face = [Math.sign(tx - this.wren.x), Math.sign(ty - this.wren.y)]; this.interact(); }
      return false;
    }
    const [nx, ny] = this.route.shift();
    if (!this.tryStep(nx - this.wren.x, ny - this.wren.y)) { this.route = null; return false; }
    return true;
  }
  landed() {
    if (this.room.exits.includes(this.cell(this.wren.x, this.wren.y))) { this.route = null; this.held = null; this.leave(); return; }
    const t = this.thingAt(this.wren.x, this.wren.y); // something you walk onto speaks for itself
    if (t && t.floor && t.step) { this.route = null; this.held = null; this.say(t.lines(this.ctx), () => t.after && t.after(this.ctx, this)); return; }
    if (this.route) this.nextFromRoute(); else if (this.held) this.tryStep(...this.held);
  }

  // ------------------------------------------------------------------ clock
  update(dt) {
    if (this.talk) this.talk.update(dt);
    if (this.S) this.S.update(dt);
    const T = this.T;
    this.titleT = Math.max(0, this.titleT - dt);
    if (this.walk) {
      const wk = this.walk; wk.t += dt; const u = Math.min(1, wk.t / this.step);
      this.wren.px = Math.round(wk.from[0] + (wk.to[0] - wk.from[0]) * u); this.wren.py = Math.round(wk.from[1] + (wk.to[1] - wk.from[1]) * u);
      if (u >= 1) { this.walk = null; this.landed(); }
    }
    // people on a round walk it, and stop for whoever is in the way (or talking to them)
    for (const n of this.npcs) {
      if (!n.route) continue;
      if (n.from) { n.t += dt; const u = Math.min(1, n.t / (n.pace || 600)); n.px = Math.round(n.from[0] + (n.x * T - n.from[0]) * u); n.py = Math.round(n.from[1] + (n.y * T - n.from[1]) * u); if (u >= 1) n.from = null; continue; }
      if (this.talk || n.paused > 0) { n.paused = Math.max(0, (n.paused || 0) - dt); continue; }
      n.wait = (n.wait || 0) - dt; if (n.wait > 0) continue;
      const [nx, ny] = n.route[(n.k + 1) % n.route.length];
      if ((nx === this.wren.x && ny === this.wren.y) || this.npcAt(nx, ny)) { n.wait = 400; continue; }
      n.k = (n.k + 1) % n.route.length; n.from = [n.px, n.py]; n.t = 0; if (nx !== n.x) n.flip = nx < n.x; n.x = nx; n.y = ny;
      n.wait = n.rest ? n.rest(n) : 0;
    }
    const [tx, ty] = this.camFor(this.wren.px, this.wren.py);
    this.cam[0] += (tx - this.cam[0]) * Math.min(1, dt / 120); this.cam[1] += (ty - this.cam[1]) * Math.min(1, dt / 120);
    if (Math.abs(tx - this.cam[0]) < 0.5) this.cam[0] = tx; if (Math.abs(ty - this.cam[1]) < 0.5) this.cam[1] = ty;
  }

  // ------------------------------------------------------------------ drawing
  /** a place: the field as the battle draws it, and the people on it as the battle draws them */
  drawPlace(c, now) {
    const cx = Math.round(this.cam[0]), cy = Math.round(this.cam[1]), f = this.place.field, S = this.S;
    const w = this.wren, a = S.actor(0), moving = !!this.walk;
    a.x = w.px; a.y = w.py; a.face = w.flip ? -1 : 1; a.oy = moving && ((now / 85) | 0) % 2 ? -1 : 0;
    for (const n of this.npcs) { const b = S.actor(n.uid); b.x = n.px; b.y = n.py; if (n.from) b.face = n.flip ? -1 : 1; }
    c.fillStyle = HM.P.K; c.fillRect(0, 0, VW, VH);
    c.save(); c.scale(this.z, this.z); c.translate(-cx, -cy);
    f.draw(c, now);
    if (f.occ) this.drawPeople(c, now, f.occ()); else S.drawUnits(c, now, { mapFor: (u) => u.map });
    f.front(c); S.drawOver(c, now);
    c.restore();
  }
  /** the people, and what they can walk behind (the twelfth review: Wren passes behind the trees and the roofs). Back
   *  to front: each figure, and each tree or building whose foot is below someone's feet, drawn again over that someone
   *  only. Wren, if anything hides her, shows through it faintly, so the player never loses her */
  drawPeople(c, now, occ) {
    const S = this.S, mapFor = (u) => u.map, k = S.spriteScale || 1;
    S.amb.drawGround(c);
    const figs = S.B.units.map((u) => S.actor(u.id)).filter(Boolean).map((a) => {
      const [fx, fy] = S.feet(a), h = Math.round(S.heightOf(a) * k);
      return { a, key: fy, x0: fx - 11, x1: fx + 11, y0: fy - h - 1, y1: fy + 1 };
    });
    const over = (o, f) => o.x0 < f.x1 && o.x1 > f.x0 && o.y0 < f.y1 && o.y1 > f.y0;
    const items = figs.map((f) => ({ f, key: f.key }));
    for (const o of occ.list) { const behind = figs.filter((f) => f.key < o.base && over(o, f)); if (behind.length) items.push({ o, behind, key: o.base }); }
    items.sort((p, q) => p.key - q.key || (p.f ? 1 : 0) - (q.f ? 1 : 0));
    let hidden = false;
    for (const it of items) {
      if (it.f) { S.drawActor(c, it.f.a, now, mapFor, null); continue; }
      for (const f of it.behind) {
        const x0 = Math.max(it.o.x0, f.x0), y0 = Math.max(it.o.y0, f.y0), x1 = Math.min(it.o.x1, f.x1), y1 = Math.min(it.o.y1, f.y1);
        if (x1 <= x0 || y1 <= y0) continue;
        c.drawImage(occ.canvas, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
        if (f.a.id === 0) hidden = true;
      }
    }
    if (hidden) this.ghost(c, now, figs.find((f) => f.a.id === 0));
  }
  /** Wren, faint, over whatever she has walked behind */
  ghost(c, now, f) {
    if (!f) return;
    const w = 40, h = 48, g = (this.ghostCv = this.ghostCv || document.createElement('canvas')); g.width = w; g.height = h;
    const gc = g.getContext('2d'), X = Math.round(f.x0 + 11 - w / 2), Y = Math.round(f.y1 - h + 4);
    gc.save(); gc.translate(-X, -Y); this.S.drawActor(gc, f.a, now, (u) => u.map, null); gc.restore();
    c.globalAlpha = 0.42; c.drawImage(g, X, Y); c.globalAlpha = 1;
  }
  draw(c, now) {
    const cx = Math.round(this.cam[0]), cy = Math.round(this.cam[1]);
    if (this.place) this.drawPlace(c, now);
    else { c.fillStyle = HM.P.K; c.fillRect(0, 0, VW, VH); c.drawImage(this.bg, -cx, -cy); this.drawRoom(c, now, cx, cy); }
    this.drawInterface(c, now);
  }
  /** a room of its own: its animation and its people, drawn by the room */
  drawRoom(c, now, cx, cy) {
    const q = new HM.Pix(VW, VH);
    if (this.room.anim) this.room.anim(q, now, cx, cy, this);
    q.draw(c, 0, 0);
    // the people, back to front; Wren among them
    const units = HM.units || {}, f = Math.floor(now / 420) % 2, moving = !!this.walk;
    const list = [{ py: this.wren.py, draw: () => {
      const fr = units.wren; if (!fr) return;
      // centred on her tile by her size, feet on its floor (art/wren.js is 17×28, not the old 24×24)
      const X = this.wren.px - cx + 8 - fr[0][0].length / 2, Y = this.wren.py - cy + 16 - fr[0].length - (moving && ((now / 85) | 0) % 2 ? 1 : 0);
      c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(this.wren.px - cx + 2, this.wren.py - cy + 13, 12, 2);
      HM.blit(c, fr[f % fr.length], X, Y, { flip: this.wren.flip });
    } }];
    for (const n of this.npcs) list.push({ py: n.py, draw: () => n.draw(c, n.px - cx, n.py - cy, now, n) });
    list.sort((a, b) => a.py - b.py).forEach((e) => e.draw());
    const p = new HM.Pix(VW, VH);
    if (this.room.over) this.room.over(p, now, cx, cy, this); // what stands in front: lamp heads, arches, hanging lights
    p.draw(c, 0, 0);
  }
  /** what is laid over every room: its name, what Z would do, the menu, the talk */
  drawInterface(c, now) {
    const p = new HM.Pix(VW, VH);
    // the interface: the room's name on the way in, and what Z would do
    if (this.titleT > 0 && !this.talk) {
      const s = this.room.name, w = HM.textWidth(s) + 14, k = Math.min(1, this.titleT / 400, (2600 - this.titleT) / 300);
      HM.panel(p, 6 - Math.round((1 - k) * (w + 8)), 160, w, 16); HM.text(p, s, 13 - Math.round((1 - k) * (w + 8)), 164, 'x');
    }
    // what Wren is carrying (a room's errand: the lamp-glass), in the corner, with a small picture of it
    const carry = this.room.carry ? this.room.carry(this.ctx) : null;
    if (carry && !this.talk) {
      const s = carry, w = HM.textWidth(s) + 30, x = 314 - w;
      HM.panel(p, x, 158, w, 18); HM.text(p, s, x + 24, 163, 'k');
      const gx = x + 13, gy = 167, k = Math.floor(now / 500) % 4; // the glass: a round lamp-glass catching the light
      p.ellipse(gx, gy, 5, 5, 'K'); p.ellipse(gx, gy, 4, 4, 'u'); p.ellipse(gx, gy, 3, 3, 'U'); p.set(gx - 1 + (k % 2), gy - 2, 'W'); p.hline(gx - 2, gx + 2, gy - 5, 'n'); p.hline(gx - 2, gx + 2, gy + 5, 'n');
    }
    const it = !this.talk && !this.walk && !this.menu ? this.facing() : null;
    if (it && it.name) { const s = it.name, w = HM.textWidth(s) + 16, x = 160 - w / 2; HM.panel(p, x, 4, w, 18); HM.text(p, s, x + 8, 9, 'k'); const h = it.npc ? 'z  talk' : 'z  look'; HM.text(p, h, 160 - HM.textWidth(h) / 2, 25, 'w', 'K'); }
    if (this.menu) {
      const m = this.menu, w = Math.max(76, ...m.items.map(([s]) => HM.textWidth(s) + 26)), h = m.items.length * 11 + 10, x = 160 - w / 2, y = 70;
      HM.panel(p, x, y, w, h); m.box = [x, y, w];
      m.items.forEach(([s], i) => HM.text(p, s, x + 16, y + 5 + i * 11, i === m.i ? 'k' : 'x'));
      p.stamp(['.KKK.....', 'KwwwKKKK.', 'KwVwwwwwK', 'KwVVKKKK.', 'KvVVwK...', '.KvvVK...', '..KKK....'], x + 3 + (Math.floor(now / 300) % 2), y + 5 + m.i * 11);
    }
    p.draw(c, 0, 0);
    if (this.talk) this.talk.draw(c, now);
  }
}
