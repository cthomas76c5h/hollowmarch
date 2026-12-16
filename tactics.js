// A battle on a painted field, played by the tactics engine. The player commands blue; the engine's AI plays red.
// Everything the engine decides arrives as events; the stage (./stage) performs them. This file holds the rules flow
// and the player's controls, and never animates anything itself.
import * as E from './rules/engine.js';
import { Dialogue, wrap } from './dialogue.js';
import { spriteOf, SPENT } from './sprites.js';
import { Stage, loadSettings, saveSettings } from './stage/stage.js';
import { View } from './stage/view.js';
import { sfx } from './stage/audio.js';
import { GOD } from './god.js';
import { Recorder } from './rules/record.js';
import { iconOf } from './progress.js';

const HM = window.HM;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const FOE = { veyr: 'Veyrian', vantry: 'Greywater man' }; // what an unnamed enemy is called, by whose colours they wear
const ease = (u) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;

export class Tactics {
  /** field: from fields.js; map: the engine map id; chapter: { blue, red, rules, scenario, intro, win, lose, goal, foeLevel, foe };
   *  onEnd(result: 'blue' | 'red' | 'draw', B) when the battle and its closing lines are over. */
  constructor({ field, map, chapter, seed = 1, onEnd, onEvents, onSuspend = null, viewWidth = null }) {
    this.field = field; this.ch = chapter; this.onEnd = onEnd;
    this.onEvents = onEvents; // (B, events): every rules event, as it happens (the chronicle listens here)
    const setup = { map, blue: chapter.blue, red: chapter.red, rules: chapter.rules, seed, scenario: { ...chapter.scenario, levels: true, foeLevel: chapter.foeLevel || 1 } };
    // the playtest recording (rules/record.js): what the battle was given, before the rules touch any of it
    const md = E.MAPS[map];
    this.recorder = new Recorder({ ...setup, foe: chapter.foe || 'tactician', mapDef: md || null }); // the whole map, as registered (a field's is made at run time)
    this.B = E.newBattle(setup);
    this.B.god = GOD; // god mode (god.js), for playtesting: read live by the engine
    this.policy = E.POLICIES[chapter.foe || 'tactician'];
    this.y0 = field.y0 || 0; this.x0 = field.x0 || 0;
    // the field's tile pitch in its own pixels (16 for the original chapters; the director's 20 for the big maps). The rules
    // never see it: they work in tiles. Everything here turns tiles into pixels through T, wx/wy, or o16 for small marks
    this.T = field.T || 16;
    if (viewWidth == null && this.T >= 20) viewWidth = 400; // the standard (DIRECTION.md, current state): a 20px field is seen at 400×225
    this.S = new Stage({ B: this.B, field, spriteOf, seed, hooks: {
      note: (text, t) => { this.note = { text, t }; },
      cursor: (u) => { this.cursor = [u.x, u.y]; },
      talk: (e) => this.pauseFor(new Dialogue(e.lines || [])),
      // someone of the company falls: in classic, the last thing they say (game.js lastWords)
      die: (u) => { const l = u && this.ch.fall && this.ch.fall(u); if (l) this.pauseFor(new Dialogue(l)); },
      // a level-up: the panel, stat by stat. The unit already holds its new numbers; the event says what rose
      level: (e, u) => this.pauseFor(new Dialogue([{ levelup: { name: u.name || E.CLASSES[u.cls].name, cls: u.cls, look: u.look, level: e.level,
        stats: { ...Object.fromEntries(E.STATS.map((k) => [k, u[k]])), hp: u.maxhp }, gains: e.gains } }], { dim: 0 })),
      visit: (e) => {
        const lines = [[null, `${e.title}. ${e.text}`]];
        if (e.item) lines.push([null, e.full ? `(${E.itemInfo(e.item).name}: hands full, left behind.)` : `Received: ${E.itemInfo(e.item).name}.`]);
        this.pauseFor(new Dialogue(lines));
      },
    } });
    // map figures at 80% of their drawn size: the director's provisional scale (Dec 15), until the class art is redrawn compact
    this.S.spriteScale = 0.8;
    this.cursor = [...this.B.units.find((u) => u.side === 'blue').post];
    // the camera (stage/view.js): it only decides where the player looks, never what happens
    // the camera: a field the size of the screen is seen whole; a bigger one (fields.js W, H: the director's map standard)
    // is seen a screen at a time at 1:1, starting on the company, and zooming out shows the whole of it
    this.view = new View({ w: field.W || 320, h: field.H || 180 }); this.edgeScroll = !!loadSettings().edge;
    // the minimap (drawMinimap): only where the field is bigger than the screen; m hides it, and the choice is kept
    this.mini = (field.W || 320) > 320 || (field.H || 180) > 180; this.miniOn = loadSettings().minimap !== false; this.miniHit = null;
    this.hpBars = !!loadSettings().hpbars; // h: a small bar of each unit's hp under its feet, in its side's colour
    // home: the camera's usual closeness on a big field. 1 shows 320×180 of the field; viewWidth (the director's resolution
    // test, Dec 15: 400, 480) shows that many of the field's pixels across instead, the interface keeping its size
    this.home = viewWidth ? 320 / viewWidth : 1;
    if ((field.W || 320) > 320 || (field.H || 180) > 180) { this.view.z = this.view.tz = this.home; this.view.centerOn(this.wx(this.cursor[0]) + this.T / 2, this.wy(this.cursor[1]) + this.T / 2, true); }
    this.hoverAt = null; this.pointedAt = null; this.seenCursor = String(this.cursor);
    this.mode = 'intro'; this.banner = null;
    this.log = []; this.savedAt = 0; this.onSuspend = onSuspend; // (log) at each quiet moment of the player's phase: game.js stores it
    this.talk = new Dialogue(chapter.intro || []);
    this.after = () => { // the lantern, if someone carries it, has already seen something from where the company stands
      const lit = this.B.lampAtStart || [];
      const go = () => { if (lit.length) this.note = { text: `The lantern shows ${lit.length > 1 ? 'something hidden, more than once' : `something: ${lit[0].title.toLowerCase()}`}.`, t: 2400 }; this.phaseBanner('blue'); };
      if (!this.startTour(go)) go();
    };
  }

  // ------------------------------------------------------------------ the opening sweep (the eighth review)
  /** On a field bigger than the screen, before the first phase: the camera visits what the battle is about (their
   *  commander, the keep to take, people on a clock, the way out, where more will come) with a word for each, then comes
   *  back to the company. Any key ends it. Returns false when there is nothing to show. */
  startTour(then) {
    if (!this.mini) return false;
    const B = this.B, W = B.M.w, stops = [], seen = new Set(), add = (x, y, text) => { const k = `${x},${y}`; if (stops.length < 5 && !seen.has(k)) { seen.add(k); stops.push({ x, y, text }); } };
    // what is at stake first (the people, the prisoner), at most two stops, then the briefing: who leads them, what to
    // take, the way out, who is coming (the ninth review: show something worth caring about before it is in danger)
    const stakes = [];
    for (const [k, v] of Object.entries(B.visits || {})) if (v && !v.hidden && (v.until > 0 || v.cry)) stakes.push([+k % W, (+k / W) | 0, `${(v.title || 'people').replace(/^A /, 'a ')}${v.until > 0 ? `: before turn ${v.until}` : ''}`]);
    for (const u of B.units) if (u.bound && !u.dead) stakes.push([u.x, u.y, 'a prisoner, in chains']);
    for (const st of stakes.slice(0, 2)) add(...st);
    const boss = B.units.find((u) => u.side === 'red' && u.lead && !u.dead);
    if (boss) add(boss.x, boss.y, boss.name ? `${boss.name}: their commander` : 'their commander');
    if (B.R.seize && B.M.keeps && B.M.keeps.red && (!B.seizers || B.seizers.includes('blue'))) add(...B.M.keeps.red, 'the keep to take');
    if (B.escort && (B.escort.exit || []).length) add(...B.escort.exit[0], 'the way out');
    for (const r of B.reinforce || []) if (r.side === 'red' && r.at && !r.quiet) add(...r.at, `more of them, turn ${r.turn}`);
    if (!stops.length) return false;
    this.tour = { stops, i: -1, t: 0, then }; this.nextStop();
    return true;
  }
  nextStop() {
    const T = this.tour; T.i++; T.t = 0;
    if (T.i >= T.stops.length) return this.endTour();
    const st = T.stops[T.i]; this.view.centerOn(this.wx(st.x) + this.T / 2, this.wy(st.y) + this.T / 2); this.note = { text: st.text, t: 1500, low: true }; // low: under the subject, which may be pinned to the field's top edge
  }
  endTour() {
    const T = this.tour; if (!T) return; this.tour = null; this.note = null;
    this.view.centerOn(this.wx(this.cursor[0]) + this.T / 2, this.wy(this.cursor[1]) + this.T / 2);
    T.then();
  }
  /** look round the field with the arrows without moving the cursor (v; Shift+arrows do the same once): any confirm or
   *  cancel, or v again, brings the camera back to the cursor */
  toggleSurvey() {
    if (!this.mini || !['idle', 'move'].includes(this.mode) || this.tour) return;
    this.survey = !this.survey; sfx.play('ui-ok');
    if (this.survey) this.note = { text: 'looking round: arrows move the view, v returns', t: 2200 };
    else { this.note = null; this.centerView(); }
  }

  // ------------------------------------------------------------------ helpers
  unitAt(x, y) { const m = this.sight(); return this.B.units.find((u) => !u.dead && u.x === x && u.y === y && (!m || E.seenBy(this.B, 'blue', u, m))); } // in the dark, only what the company can see
  /** fog (engine.js sightMask): what the company's lights reach, or null on a battle with no dark */
  sight() { return E.darkFor(this.B, 'blue') ? E.sightMask(this.B, 'blue') : null; }
  tileOf(i) { return [i % this.B.M.w, (i / this.B.M.w) | 0]; }
  /** a tile's top-left on the screen through the camera, and its size there */
  /** a tile's top-left in the field's pixels */
  wx(tx) { return tx * this.T + this.x0; }
  wy(ty) { return ty * this.T + this.y0; }
  /** the top-left of a 16×16 box for a mark drawn at a fixed size (a pennant, a glint): centred in the tile, on its floor */
  o16(tx, ty) { return [this.wx(tx) + (this.T - 16) / 2, this.wy(ty) + this.T - 16]; }
  tileScreen(tx, ty) { const [sx, sy] = this.view.toScreen(this.wx(tx), this.wy(ty)); return [sx, sy, this.T * this.view.z]; }
  idx(x, y) { return y * this.B.M.w + x; }
  dangerOf(u) { const V = E.darkFor(this.B, 'blue') && u.side === 'blue' ? E.view(this.B, 'blue') : this.B, r = E.reach(V, u); return { move: new Set(r.tiles), hit: E.attackCover(V, u, r), r }; } // planned from what can be seen: an unseen foe in the way is an ambush
  phaseBanner(side) {
    this.mode = 'banner';
    sfx.play(side === 'blue' ? 'horn-blue' : 'horn-red');
    for (const u of this.B.units) this.S.actor(u.id).face = u.side === 'red' ? -1 : 1; // each side faces the other again
    this.banner = { text: side === 'blue' ? 'player phase' : 'enemy phase', side, t: 0, dur: 1100, then: () => { this.banner = null; if (side === 'blue') this.mode = 'idle'; else this.enemyTurn(); } };
  }

  // ------------------------------------------------------------------ input
  move(dx, dy) {
    if (this.tour) { this.endTour(); return; }
    if (this.survey) { this.view.panBy(-dx * 40, -dy * 40); this.note = null; return; }
    const was = this.mode + this.cursor + (this.menu ? this.menu.i : '') + (this.targets ? this.targets.i : '');
    this.moveRaw(dx, dy);
    if (was !== this.mode + this.cursor + (this.menu ? this.menu.i : '') + (this.targets ? this.targets.i : '')) sfx.play('ui-move');
  }
  moveRaw(dx, dy) {
    if (this.mode === 'act' || this.mode === 'sys' || this.mode === 'items') { const m = this.menu; m.i = (m.i + dy + m.items.length) % m.items.length; return; }
    if (this.mode === 'target') {
      const T = this.targets, arms = T.kind === 'attack' ? this.armsAt(T.list[T.i]) : [];
      if (dx && arms.length > 1) { T.weapon = arms[(arms.indexOf(T.weapon) + dx + arms.length) % arms.length]; return; } // the forecast changes with the weapon
      T.i = (T.i + (dx || dy) + T.list.length) % T.list.length; this.cursor = [T.list[T.i].x, T.list[T.i].y];
      if (arms.length) { const next = this.armsAt(T.list[T.i]); if (!next.includes(T.weapon)) T.weapon = next.includes(this.sel.eq) ? this.sel.eq : next[0]; }
      return;
    }
    if (!['idle', 'move'].includes(this.mode)) return;
    this.cursor = [Math.max(0, Math.min(this.B.M.w - 1, this.cursor[0] + dx)), Math.max(0, Math.min(this.B.M.h - 1, this.cursor[1] + dy))];
  }
  point(x, y) { // a mouse over the map, through the camera
    const mb = this.miniBox();
    if (mb && x >= mb.x && y >= mb.y && x < mb.x + mb.w && y < mb.y + mb.h) { this.miniHit = [(x - mb.x) / mb.s * this.T + this.x0, (y - mb.y) / mb.s * this.T + this.y0]; return; }
    this.miniHit = null;
    const [wx, wy] = this.view.toWorld(x, y), tx = Math.floor((wx - this.x0) / this.T), ty = Math.floor((wy - this.y0) / this.T);
    if (tx < 0 || ty < 0 || tx >= this.B.M.w || ty >= this.B.M.h) return;
    if (['idle', 'move'].includes(this.mode)) { this.cursor = [tx, ty]; this.pointedAt = String(this.cursor); }
    else if (this.mode === 'target') { const k = this.targets.list.findIndex((u) => u.x === tx && u.y === ty); if (k >= 0) { this.targets.i = k; this.cursor = [tx, ty]; this.pointedAt = String(this.cursor); } }
  }
  pointMenu(x, y) { // a mouse over an open menu: returns true if it chose a line
    const m = this.menu; if (!m || !m.box) return false;
    const [mx, my, mw] = m.box, k = Math.floor((y - my - 6) / 11);
    if (x >= mx && x < mx + mw && k >= 0 && k < m.items.length) { m.i = k; return true; }
    return false;
  }
  confirm() {
    if (this.tour) { this.endTour(); return; }
    if (this.survey) { this.toggleSurvey(); return; }
    if (!this.talk && ['idle', 'move', 'act', 'sys', 'items', 'target'].includes(this.mode)) sfx.play('ui-ok');
    this.confirmRaw();
  }
  confirmRaw() {
    const B = this.B, [cx, cy] = this.cursor;
    if (this.talk && !this.talk.done) { this.talk.confirm(); if (this.talk.done) { this.talk = null; const a = this.after; this.after = null; a && a(); } return; }
    if (this.mode === 'idle') {
      const u = this.unitAt(cx, cy);
      if (u && u.side === 'blue' && !u.moved) { this.sel = u; this.zone = this.dangerOf(u); this.mode = 'move'; this.inspect = null; return; }
      if (u && u.side === 'red') { this.inspect = this.inspect === u ? null : u; this.inspectZone = this.inspect && this.dangerOf(u); return; }
      if (!u && E.recruitSites(B, 'blue').includes(this.idx(cx, cy))) { this.openMuster(this.idx(cx, cy)); return; }
      this.openMenu('sys', [...(E.canForm(B) ? [['formation', () => { this.mode = 'form'; this.formSel = null; }]] : []), ['end turn', () => this.endTurn()], ['objective', () => this.showGoal()],
        // begin again: the battle from its first turn, as if it had been lost (the march is only kept between battles)
        ...(this.ch.restart ? [['begin again', () => this.openMenu('sys', [['begin the battle again', () => { sfx.play('ui-ok'); this.ch.restart(); }], ['no', () => { this.mode = 'idle'; }]])]] : []),
        ...(GOD.on ? [['god: win this battle', () => this.godWin()]] : []),
        ['back', () => { this.mode = 'idle'; }]]);
      return;
    }
    if (this.mode === 'form') { // formation: pick one of the company, then the place they should start from
      const i = this.idx(cx, cy), slots = E.formSlots(B);
      if (!this.formSel) { const u = this.unitAt(cx, cy); if (u && u.side === 'blue' && slots.includes(i)) { this.formSel = u; sfx.play('ui-ok'); } return; }
      if (!slots.includes(i)) return;
      const u = this.formSel; this.formSel = null;
      if (i !== this.idx(u.x, u.y)) { this.mode = 'anim'; this.play(this.command({ f: [u.id, i] }), () => { this.mode = E.canForm(B) ? 'form' : 'idle'; }); }
      return;
    }
    if (this.mode === 'move') {
      const u = this.sel, i = this.idx(cx, cy);
      if (!this.zone.move.has(i)) { if (cx === u.x && cy === u.y) this.arrive(u, i); return; }
      const occ = this.unitAt(cx, cy); if (occ && occ !== u) return;
      this.arrive(u, i);
      return;
    }
    if (['act', 'sys', 'items'].includes(this.mode)) { const m = this.menu; m.items[m.i][1](); return; }
    if (this.mode === 'target') {
      if (this.targets.kind === 'trade') { this.openTrade(this.targets.list[this.targets.i]); return; }
      const T = this.targets, t = T.list[T.i], go = () => { this.mode = 'anim'; this.act(T.kind === 'drop' ? { uid: this.sel.id, to: this.pending, kind: 'drop', at: t.id } : { uid: this.sel.id, to: this.pending, kind: T.kind, target: t.id, weapon: T.weapon }); };
      const k = T.kind === 'attack' && t.talk ? this.killChance(t) : 0; // someone who could be talked down: striking them dead is a choice, not an accident
      if (k > 0) { const nm = (t.name || 'them').split(' ')[0]; this.openMenu('act', [[`strike: ${Math.round(k * 100)}% to kill ${nm}`, go], ['hold back', () => this.openActions()]]); return; }
      go();
    }
  }
  cancel() {
    if (this.tour) { this.endTour(); return; }
    if (this.survey) { this.toggleSurvey(); return; }
    if (this.talk && !this.talk.done) { this.talk.confirm(); return; }
    if (['move', 'act', 'target', 'items', 'sys'].includes(this.mode)) sfx.play('ui-back');
    if (this.mode === 'form') { if (this.formSel) this.formSel = null; else this.mode = 'idle'; return; }
    if (this.mode === 'move') { this.mode = 'idle'; this.sel = null; return; }
    if (this.mode === 'act') { const u = this.sel, a = this.S.actor(u.id); a.x = u.x * this.T; a.y = u.y * this.T; this.mode = 'move'; return; }
    if (this.mode === 'target' || this.mode === 'items') { this.openActions(); return; }
    if (this.mode === 'sys') { this.mode = 'idle'; return; }
    if (this.mode === 'idle') { this.inspect = null; }
  }

  // ------------------------------------------------------------------ the player's turn
  arrive(u, i) {
    this.pending = i;
    const [tx, ty] = this.tileOf(i), path = i === this.zone.r.start ? [] : E.pathTo(this.B, this.zone.r, i);
    this.mode = 'walk';
    this.play([{ type: 'move', uid: u.id, path }], () => this.openActions(), true);
    this.cursor = [tx, ty];
  }
  openActions() {
    const B = this.B, u = this.sel, [x, y] = this.tileOf(this.pending), items = [];
    if (u.canto != null) { this.openMenu('act', [['wait', () => { this.mode = 'anim'; this.act({ uid: u.id, to: this.pending, kind: 'wait' }); }]]); return; } // Breach: the blow is struck
    const foes = (k) => B.units.filter((v) => !v.dead && v.side !== u.side && E.armsFor(B, u, E.manhattan(x, y, v.x, v.y)).length && E.mayStrike(B, u, x, y, v)); // beside Ysolde, only Ysolde
    const att = foes();
    if (att.length) items.push(['attack', () => this.chooseTarget('attack', att)]);
    if (E.weaponOf(u).heal) {
      const hurt = B.units.filter((v) => !v.dead && v.side === u.side && v !== u && v.hp < v.maxhp && E.canMend(u, v, x, y));
      if (hurt.length) items.push(['heal', () => this.chooseTarget('heal', hurt)]);
    }
    // the company's arts (engine.js ARTS): named for what they are, so the menu says what's new
    const rally = E.rallyTargets(B, u, x, y);
    if (rally.length) items.push(['rally', () => this.chooseTarget('rally', rally)]);
    const marks = E.markTargets(B, u, x, y);
    if (marks.length) items.push(['insight', () => this.chooseTarget('mark', marks)]);
    if (E.canHorn(B, u)) items.push(['horn', () => { this.mode = 'anim'; this.act({ uid: u.id, to: this.pending, kind: 'horn' }); }]); // the marching horn: the company's friends, called
    const talkers = E.talkTargets(B, u, x, y);
    if (talkers.length) items.push(['talk', () => this.chooseTarget('talk', talkers)]);
    const buys = E.bribeTargets(B, u, x, y).filter((t) => B.gold[u.side] >= t.price); // a sellsword beside you, if the purse holds his price
    if (buys.length) items.push(['buy', () => this.chooseTarget('bribe', buys)]);
    const keep = B.M.keeps.red;
    if (B.R.seize === 1 && x === keep[0] && y === keep[1] && E.canSeize(B, u)) items.unshift(['seize', () => { this.mode = 'anim'; this.act({ uid: u.id, to: this.pending, kind: 'wait' }); }]);
    if (E.itemSlots(u).length) items.push(['items', () => this.openItems()]);
    // rescue: carry an ally out of reach (engine.js rescueTargets); set them down, or hand them on
    const lift = E.rescueTargets(B, u, x, y), drops = E.dropTiles(B, u, x, y), gives = E.giveTargets(B, u, x, y), takes = E.takeTargets(B, u, x, y);
    if (lift.length) items.push(['rescue', () => this.chooseTarget('rescue', lift)]);
    if (drops.length) items.push(['drop', () => this.chooseTarget('drop', drops.map((i) => ({ id: i, x: i % B.M.w, y: (i / B.M.w) | 0, tile: true })))]);
    if (gives.length) items.push(['give', () => this.chooseTarget('give', gives)]);
    if (takes.length) items.push(['take', () => this.chooseTarget('take', takes)]);
    const mates = E.tradePartners(B, u, x, y); // trading costs nothing: the unit can still strike or wait after
    if (mates.length) items.push(['trade', () => this.chooseTarget('trade', mates)]);
    items.push(['wait', () => { this.mode = 'anim'; this.act({ uid: u.id, to: this.pending, kind: 'wait' }); }]);
    this.openMenu('act', items);
  }
  openItems() {
    const u = this.sel, slots = E.itemSlots(u);
    this.openMenu('items', [...slots.map((k) => [`${E.itemInfo(u.items[k].id).name} ${u.items[k].uses}`, () => { this.mode = 'anim'; this.act({ uid: u.id, to: this.pending, kind: 'item', item: k }); }]), ['back', () => this.openActions()]]);
  }
  /** Muster at a castle or fort we hold: every class we can pay for, its price beside it. */
  openMuster(at) {
    const B = this.B, gold = B.gold.blue, full = E.armySize(B, 'blue') >= B.cap.blue;
    const items = full ? [['the army is full', () => { this.mode = 'idle'; }]] : E.CLASS_IDS.filter((c) => E.CLASSES[c].cost <= gold).map((c) => [`${E.CLASSES[c].name.toLowerCase()}  ${E.CLASSES[c].cost}`, () => {
      this.mode = 'anim';
      this.play(this.command({ a: { kind: 'recruit', cls: c, to: at } }), () => this.afterAct());
    }]);
    if (!items.length) items.push([`${gold} gold: not enough`, () => { this.mode = 'idle'; }]);
    items.push(['back', () => { this.mode = 'idle'; }]);
    this.openMenu('sys', items);
  }
  /** a trade with v, line by line: give one of ours, take one of theirs; each line happens at once, then the list again */
  openTrade(v) {
    const B = this.B, u = this.sel, [x, y] = this.tileOf(this.pending), nm = (w) => (w.name || E.CLASSES[w.cls].name).split(' ').slice(-1)[0];
    const label = (it) => `${E.itemInfo(it.id).name}${it.uses != null && E.WEAPONS[it.id] ? ` ${it.uses}` : ''}`;
    const swap = (give, take) => { const ev = this.command({ t: [u.id, v.id, give, take, x, y] }); if (ev.length) sfx.play('ui-ok'); this.openTrade(v); this.menu.i = Math.min(this.menu.i, this.menu.items.length - 1); };
    const items = [];
    u.items.forEach((it, k) => { if (E.tradeable(it) && v.items.length < E.CARRY) items.push([`give ${label(it)}`, () => swap(k, null)]); });
    v.items.forEach((it, k) => { if (E.tradeable(it) && u.items.length < E.CARRY) items.push([`take ${label(it)}`, () => swap(null, k)]); });
    // both hands full: a swap, in two steps (ours, then theirs), so the list stays short
    if (u.items.length >= E.CARRY && v.items.length >= E.CARRY) u.items.forEach((it, k) => { if (E.tradeable(it)) items.push([`swap ${label(it)}...`, () => this.openMenu('items', [...v.items.map((jt, j) => [E.tradeable(jt) ? `for ${label(jt)}` : `(${label(jt)}: sworn)`, () => (E.tradeable(jt) ? swap(k, j) : null)]), ['back', () => this.openTrade(v)]])]); });
    items.push([`done with ${nm(v)}`, () => this.openActions()]);
    this.openMenu('items', items);
    this.cursor = [x, y];
  }
  openMenu(mode, items) { this.menu = { items, i: 0 }; this.mode = mode; }
  chooseTarget(kind, list) {
    const u = this.sel, [x, y] = this.tileOf(this.pending);
    let weapon = null;
    if (kind === 'attack') { const arms = E.armsFor(this.B, u, E.manhattan(x, y, list[0].x, list[0].y)); weapon = arms.includes(u.eq) ? u.eq : arms[0]; }
    this.targets = { kind, list, i: 0, weapon };
    this.cursor = [list[0].x, list[0].y];
    this.mode = 'target';
  }
  /** the weapons (item slots) the selected unit could strike t with, from where it will stand */
  armsAt(t) { const [x, y] = this.tileOf(this.pending); return E.armsFor(this.B, this.sel, E.manhattan(x, y, t.x, t.y)); }
  /** the chance this attack kills t, from where the selected unit will stand, with the chosen weapon */
  killChance(t) {
    const B = this.B, T = this.targets, u = this.sel, [x, y] = this.tileOf(this.pending);
    const eq = u.eq, ux = u.x, uy = u.y; if (T.weapon != null) u.eq = T.weapon; u.x = x; u.y = y;
    const f = E.forecast(B, u, x, y, t); u.x = ux; u.y = uy; u.eq = eq;
    return E.odds(B, f, u.hp, t.hp).kill;
  }
  /** the whole forecast with the chosen weapon, from where the selected unit will stand: numbers, odds and the reasons */
  attackForecast(t) {
    const B = this.B, T = this.targets, u = this.sel, [x, y] = this.tileOf(this.pending);
    const eq = u.eq, ux = u.x, uy = u.y; if (T.weapon != null) u.eq = T.weapon; u.x = x; u.y = y;
    try {
      const f = E.forecast(B, u, x, y, t), o = E.odds(B, f, u.hp, t.hp), w = E.weaponOf(u), tw = E.weaponOf(t), why = [];
      const tri = E.triangle(B, u, t);
      if (tri) why.push([tri > 0 ? `${w.kind} beats ${tw.kind}` : `${tw.kind} beats ${w.kind}`, tri > 0 ? 'T' : 'R']);
      if (E.effective(u, t)) why.push([`${w.name.toLowerCase()}: x3 might`, 'T']);
      if (f.D && E.effective(t, u)) why.push([`${tw.name.toLowerCase()}: x3 on you`, 'R']);
      const as = E.speedOf(u), ts = E.speedOf(t), gap = B.R.doubleAt;
      if (f.A.n > 1) why.push([`you strike twice: speed ${as} vs ${ts}`, 'T']);
      else if (f.D && f.D.n > 1) why.push([`they strike twice: speed ${ts} vs ${as}`, 'R']);
      else if (as > ts) why.push([`speed ${as} vs ${ts}: ${gap - (as - ts)} short of twice`, 'x']);
      else if (f.D && ts > as) why.push([`speed ${as} vs ${ts}: ${gap - (ts - as)} from their twice`, 'x']);
      else why.push([`speed ${as} vs ${ts}: nobody strikes twice`, 'x']);
      if (w.wt > (u.con || 0)) why.push([`heavy: -${w.wt - (u.con || 0)} speed`, 'R']);
      if (!f.D) why.push(['no counter at this range', 'T']);
      const TT = E.TERRAIN[E.tileAt(B, t.x, t.y)];
      if (TT.def || TT.avo) why.push([`${TT.name.toLowerCase()}: def +${TT.def} avo +${TT.avo}`, 'x']);
      const slot = u.items[u.eq], uses = slot && E.WEAPONS[slot.id] === w && slot.uses != null ? slot.uses : null;
      return { f, o, w, tw, tri, why, uses, choice: this.armsAt(t).length > 1 };
    } finally { u.x = ux; u.y = uy; u.eq = eq; }
  }
  endTurn() { this.mode = 'anim'; this.sel = null; this.inspect = null; this.phaseEnd(); }
  showGoal() { this.mode = 'idle'; this.talk = new Dialogue([[null, this.ch.goal || 'Rout the enemy.']]); this.after = null; }
  act(a) {
    const ev = this.command({ a });
    const u = this.B.units[a.uid];
    this.sel = null;
    // the walk already played while choosing; don't walk it twice
    this.play(ev.filter((e) => !(e.type === 'move' && e.uid === u.id && u.side === 'blue')), () => this.afterAct());
  }
  // ------------------------------------------------------------------ the record of play (suspend and resume)
  /** Every change to the battle goes through here, as a plain command, and is written down: { a: action } for the
   *  player, { ai: action } for the enemy, { end: 1 } for a phase's end, { t: [...] } for a trade. The rules are
   *  deterministic, so the battle is its seed plus this list (game.js keeps it, and resumes from it). */
  command(c) { const asked = JSON.parse(JSON.stringify(c)); this.log.push(asked); const ev = E.runCommand(this.B, c, this.policy); this.recorder.command(asked, ev, this.B); return this.rule(ev); } // a copy: what was asked, not what the rules made of it
  /** quietly bring the battle back to where a list of commands left it: no animation, no talk, the record fed as it goes */
  resume(log) {
    for (const c of log) { this.log.push(c); const asked = JSON.parse(JSON.stringify(c)); const ev = E.runCommand(this.B, c, this.policy); this.recorder.command(asked, ev, this.B); this.rule(ev); }
    this.S.actors.clear(); for (const u of this.B.units) if (u.dead) this.S.actor(u.id).fade = 1;
    this.talk = null; this.after = null; this.banner = null; this.sel = null; this.inspect = null; this.savedAt = this.log.length;
    if (this.B.over) { this.finish(); return; }
    const u = this.B.units.find((v) => !v.dead && v.side === 'blue' && !v.moved) || this.B.units.find((v) => !v.dead && v.side === 'blue');
    if (u) this.cursor = [u.x, u.y];
    this.view.centerOn(this.wx(this.cursor[0]) + this.T / 2, this.wy(this.cursor[1]) + this.T / 2, true);
    this.note = { text: `resumed: turn ${this.B.turn}`, t: 1800 };
    if (this.B.side === 'blue') this.mode = 'idle'; else this.enemyTurn();
  }
  /** pass the rules' events to whoever is keeping the record, and on to the stage */
  rule(ev) { if (this.onEvents) this.onEvents(this.B, ev); return ev; }
  afterAct() {
    if (this.B.over) return this.finish();
    const go = this.B.side === 'blue' && this.B.units.find((v) => !v.dead && v.side === 'blue' && v.canto != null);
    if (go) { this.sel = go; this.zone = this.dangerOf(go); this.cursor = [go.x, go.y]; this.mode = 'move'; return; }
    if (this.B.side === 'blue') {
      if (this.B.units.every((v) => v.dead || v.side !== 'blue' || v.moved)) return this.phaseEnd();
      this.mode = 'idle';
    }
  }
  phaseEnd() {
    const ev = this.command({ end: 1 });
    this.play(ev, () => { if (this.B.over) return this.finish(); this.phaseBanner(this.B.side); });
  }

  // ------------------------------------------------------------------ the enemy's turn
  enemyTurn() {
    this.mode = 'anim';
    const next = () => {
      if (this.B.over) return this.finish();
      const a = E.aiAction(this.B, this.policy);
      if (!a) return this.phaseEnd();
      const ev = this.command({ ai: a });
      const u = this.B.units[a.uid];
      if (u && !u.dead) this.cursor = [u.x, u.y];
      this.play(ev, next);
    };
    next();
  }

  // ------------------------------------------------------------------ the end
  /** god mode: every foe on the field falls and the battle is won as a rout, so the chapter's ending reads as a win */
  godWin() {
    const B = this.B; if (B.over) return;
    for (const u of B.units) if (u.side === 'red' && !u.dead) { u.dead = true; this.S.actor(u.id).fade = 1; }
    B.over = 'blue'; B.reason = 'rout'; this.inspect = null; this.sel = null;
    this.finish();
  }
  finish() {
    const B = this.B, won = B.over === 'blue';
    this.mode = 'over';
    this.banner = { text: won ? 'victory' : B.over === 'draw' ? 'the night ends' : 'defeat', side: won ? 'blue' : 'red', t: 0, dur: 1600, hold: true, then: () => {
      this.banner = null;
      const said = won ? this.ch.win : this.ch.lose; // a chapter may say different things depending on how it ended
      this.talk = new Dialogue((typeof said === 'function' ? said(B) : said) || []);
      this.after = () => this.onEnd && this.onEnd(B.over, B);
      if (this.talk.done) { this.talk = null; this.after(); }
    } };
  }

  // ------------------------------------------------------------------ event playback (the stage performs; see stage/choreo.js)
  play(evs, done, fast = false) { this.S.play(evs, done, { fast }); }
  /** Stop the performance for a conversation; carry on when it is read. */
  pauseFor(d) {
    if (d.done) return;
    this.talk = d; this.S.dir.held = true;
    this.after = () => { this.S.dir.release(); };
  }
  /** the player's presentation controls: animation speed, replay the last action, hurry while held */
  cycleSpeed() {
    const order = ['normal', 'fast', 'instant'], next = order[(order.indexOf(this.S.dir.speed) + 1) % order.length];
    this.S.setSpeed(next); this.note = { text: `battle animation: ${next}`, t: 1200 }; sfx.play('ui-ok');
  }
  replay() {
    if (this.mode !== 'idle' || !this.S.replay()) return;
    this.mode = 'replay'; this.note = { text: 'replaying the last action', t: 1200 };
    this.S.dir.call(() => { this.mode = 'idle'; });
  }
  // ------------------------------------------------------------------ the camera's controls (game.js routes keys, wheel and touch here)
  /** where the mouse rests, in screen px, or null for a finger (edge scrolling and re-pointing while the view moves) */
  hover(x, y) { this.hoverAt = x == null ? null : [x, y]; }
  zoomStep(dir) { const [sx, sy, z] = this.tileScreen(...this.cursor); this.view.step(dir, sx + z / 2, sy + z / 2); }
  /** 0: the whole field; on a big field, 0 again comes back to the usual view on the cursor */
  fitView() { if (this.mini && this.view.fitted) { this.view.anchor = null; this.view.tz = this.home; this.centerView(); } else this.view.fit(); }
  /** the camera onto the cursor, or the selected unit */
  centerView() { const [x, y] = this.sel ? [this.sel.x, this.sel.y] : this.cursor; this.view.centerOn(this.wx(x) + this.T / 2, this.wy(y) + this.T / 2); }
  panView(dx, dy) { this.view.panBy(-dx * 32, -dy * 32); }
  toggleEdge() { this.edgeScroll = !this.edgeScroll; saveSettings({ ...loadSettings(), edge: this.edgeScroll }); this.note = { text: `edge scrolling ${this.edgeScroll ? 'on' : 'off'}`, t: 1200 }; sfx.play('ui-ok'); }
  toggleMinimap() { if (!this.mini) return; this.miniOn = !this.miniOn; saveSettings({ ...loadSettings(), minimap: this.miniOn }); this.note = { text: `minimap ${this.miniOn ? 'on' : 'off'}`, t: 1200 }; }
  toggleHpBars() { this.hpBars = !this.hpBars; saveSettings({ ...loadSettings(), hpbars: this.hpBars }); this.note = { text: `hp bars ${this.hpBars ? 'on' : 'off'}`, t: 1200 }; }
  /** the selected unit's tile, framed in gold that breathes: where it stands (or has walked to) while its orders are given */
  drawSelected(ctx, now) {
    const a = this.S.actor(this.sel.id), T = this.T, X = this.x0 + Math.round(a.x), Y = this.y0 + Math.round(a.y), k = 0.55 + 0.35 * Math.sin(now / 220);
    ctx.globalAlpha = k; ctx.fillStyle = HM.P.F;
    ctx.fillRect(X, Y, T, 2); ctx.fillRect(X, Y + T - 2, T, 2); ctx.fillRect(X, Y + 2, 2, T - 4); ctx.fillRect(X + T - 2, Y + 2, 2, T - 4);
    ctx.globalAlpha = k * 0.35; ctx.fillRect(X + 2, Y + 2, T - 4, T - 4); ctx.globalAlpha = 1;
  }
  /** hp under each unit's feet (the setting): ink, then the side's colour for what's left */
  drawHpBars(ctx, mask) {
    const B = this.B, T = this.T, w = Math.min(14, T - 4);
    for (const u of B.units) {
      if (u.dead || (mask && u.side !== 'blue' && !E.seenBy(B, 'blue', u, mask))) continue;
      const a = this.S.actor(u.id); if (a.hidden || a.fade >= 1) continue;
      const X = Math.round(this.x0 + a.x + (T - w) / 2), Y = Math.round(this.y0 + a.y + T - 2), f = Math.max(0, Math.round((w * this.S.hpOf(u)) / u.maxhp));
      ctx.fillStyle = HM.P.K; ctx.fillRect(X - 1, Y - 1, w + 2, 4);
      ctx.fillStyle = u.side === 'blue' ? HM.P.b : HM.P.D; ctx.fillRect(X, Y, f, 2);
    }
  }
  /** a tap on the minimap: the camera goes there (the cursor stays where it was) */
  click() { if (!this.miniHit) return false; this.view.centerOn(...this.miniHit); this.miniHit = null; return true; }
  /** where the minimap sits on the screen, or null when it isn't shown. It takes the cursor's side of the screen (the
   *  unit and terrain panels take the other), at the bottom, or at the top when the cursor is in the lower half. */
  miniBox() {
    if (!this.mini || !this.miniOn || this.talk || this.banner || !['idle', 'move'].includes(this.mode)) return null; // only while choosing: not in a fight, a scene, or while a target is chosen (the forecast has that corner)
    const M = this.B.M, s = Math.max(1, Math.min(2, Math.floor(Math.min(56 / M.w, 40 / M.h) * 2) / 2)), w = Math.ceil(M.w * s), h = Math.ceil(M.h * s); // about 54x39 on the Ford
    const [cx, cy] = this.tileScreen(...this.cursor), left = cx < 160, low = cy + 8 > 90;
    return { x: left ? 8 : 312 - w, y: low ? 8 : 172 - h, w, h, s }; // the cursor's side (the panels hold the far side), the other end of the screen
  }
  /** the enemy's columns due within two turns, and where they come in (left: 0 = this enemy phase) */
  coming() {
    const B = this.B; if (B.over) return [];
    return (B.reinforce || []).filter((r) => r.side === 'red' && !r.quiet && r.at).map((r) => ({ at: r.at, left: r.turn - B.turn }))
      .filter((r) => r.left <= 2 && (B.side === 'red' ? r.left > 0 : r.left >= 0));
  }
  /** the whole field small: its ground by colour, everyone the company can see as a dot of their side, and the frame of
   *  what the camera shows now */
  drawMinimap(p, now) {
    const mb = this.miniBox(); if (!mb) return;
    const B = this.B, { x, y, w, h, s } = mb, m = this.sight();
    const G = { '.': 'g', '-': 'v', f: 'h', h: 'G', M: 'x', '^': 'k', '~': 't', s: 'T', '=': 'R', v: 'Y', F: 'R', C: 'V', '#': 'k', R: 'r', o: 'L', d: 'V', r: 'x', T: 'w', m: 'x', b: 'D', a: 'l' };
    HM.panel(p, x - 4, y - 4, w + 8, h + 8, { rule: false }); p.rect(x - 1, y - 1, w + 2, h + 2, 'K'); // the panels' parchment, a dark line round the map
    const at = (v) => Math.floor(v * s), cell = (tx, ty, c) => p.rect(x + at(tx), y + at(ty), at(tx + 1) - at(tx), at(ty + 1) - at(ty), c);
    for (let ty = 0; ty < B.M.h; ty++) for (let tx = 0; tx < B.M.w; tx++) cell(tx, ty, G[E.tileAt(B, tx, ty)] || 'g');
    // what the battle is about, in symbols (the eighth review): bridges are timber-brown above; the way out an escort
    // takes, in white; doors still waiting and anyone in chains, a gold square; the keep to take, a red pennant
    const W = B.M.w, mark = (tx, ty, c) => { const X = x + at(tx + 0.5), Y = y + at(ty + 0.5); p.rect(X - 2, Y - 2, 4, 4, 'K'); p.rect(X - 1, Y - 1, 2, 2, c); };
    for (const [tx, ty] of (B.escort && B.escort.exit) || []) cell(tx, ty, 'w');
    for (const [k, v] of Object.entries(B.visits || {})) if (v && !v.hidden) { const i = +k; mark(i % W, (i / W) | 0, v.until > 0 && Math.floor(now / 300) % 2 ? 'E' : 'Y'); } // one on a clock flickers
    for (const u of B.units) if (u.bound && !u.dead && (!m || u.side === 'blue')) mark(u.x, u.y, 'Y');
    if (B.R.seize && B.M.keeps && B.M.keeps.red && (!B.seizers || B.seizers.includes('blue'))) { const [kx, ky] = B.M.keeps.red, X = x + at(kx + 0.5), Y = y + at(ky + 0.5); p.rect(X - 1, Y - 4, 1, 6, 'K'); p.rect(X, Y - 4, 3, 3, 'K'); p.rect(X, Y - 3, 2, 1, 'D'); }
    for (const u of B.units) {
      if (u.dead || (m && u.side !== 'blue' && !E.seenBy(B, 'blue', u, m))) continue;
      if (u.bound) continue; // drawn above, as what it is
      if (u.lead && u.side === 'red') { p.rect(x + at(u.x) - 1, y + at(u.y) - 1, Math.max(2, Math.ceil(s)) + 2, Math.max(2, Math.ceil(s)) + 2, 'K'); p.rect(x + at(u.x), y + at(u.y), Math.max(2, Math.ceil(s)), Math.max(2, Math.ceil(s)), 'E'); continue; } // their commander, ringed
      p.rect(x + at(u.x), y + at(u.y), Math.max(2, Math.ceil(s)), Math.max(2, Math.ceil(s)), u.side === 'blue' ? (u.moved ? 'i' : 'b') : u.side === 'red' ? 'D' : 'Y'); // a dot at least 2 px, to be seen
    }
    for (const { at: [cx, cy], left } of this.coming()) if (Math.floor(now / (left ? 500 : 250)) % 2) p.rect(x + at(cx) - 1, y + at(cy) - 1, Math.max(2, Math.ceil(s)) + 2, Math.max(2, Math.ceil(s)) + 2, 'E'); // a column coming in
    if (Math.floor(now / 400) % 2) { const [cx, cy] = this.cursor; p.rect(x + at(cx), y + at(cy), Math.max(2, Math.ceil(s)), Math.max(2, Math.ceil(s)), 'w'); } // the cursor, blinking
    const [vx, vy, vw, vh] = this.view.visible(), fx = (v) => Math.round(((v - this.x0) / this.T) * s), fy = (v) => Math.round(((v - this.y0) / this.T) * s);
    const X0 = Math.max(0, fx(vx)), Y0 = Math.max(0, fy(vy)), X1 = Math.min(w - 1, fx(vx + vw) - 1), Y1 = Math.min(h - 1, fy(vy + vh) - 1);
    p.hline(x + X0, x + X1, y + Y0, 'w'); p.hline(x + X0, x + X1, y + Y1, 'w'); p.vline(x + X0, y + Y0, y + Y1, 'w'); p.vline(x + X1, y + Y0, y + Y1, 'w');
  }
  /** every foe's reach at once: where an enemy could strike next phase */
  toggleThreat() { this.threat = !this.threat; this.note = { text: this.threat ? 'enemy reach shown' : 'enemy reach hidden', t: 1000 }; sfx.play('ui-ok'); }
  threatSet() {
    const B = this.B, mask = this.sight(), foes = B.units.filter((u) => !u.dead && u.side === 'red' && (!mask || E.seenBy(B, 'blue', u, mask)));
    const key = B.units.map((u) => (u.dead ? '' : `${u.x},${u.y},${u.eq}`)).join(';');
    if (this.threatCache && this.threatCache.key === key) return this.threatCache.set;
    const set = new Set();
    for (const u of foes) { const z = this.dangerOf(u); z.move.forEach((i) => set.add(i)); z.hit.forEach((v, i) => { if (v) set.add(i); }); }
    this.threatCache = { key, set };
    return set;
  }
  /** the next (or previous) of the company still to act: the cursor and the camera go to them */
  nextUnit(dir = 1) {
    if (this.mode !== 'idle') return;
    const ready = this.B.units.filter((u) => !u.dead && u.side === 'blue' && !u.moved); if (!ready.length) return;
    const at = ready.findIndex((u) => u.x === this.cursor[0] && u.y === this.cursor[1]);
    const u = ready[(at + dir + ready.length) % ready.length];
    this.cursor = [u.x, u.y]; sfx.play('ui-move');
  }
  hold(on) { this.S.boost(on && !['idle', 'move', 'act', 'sys', 'items', 'target'].includes(this.mode)); }

  // ------------------------------------------------------------------ the clock
  update(dt) {
    if (this.talk) this.talk.update(dt);
    if (this.banner) { this.banner.t += dt; if (this.banner.t >= this.banner.dur) this.banner.then(); }
    if (this.tour) { this.tour.t += dt; if (this.tour.t >= 1500) this.nextStop(); }
    if (this.note && !this.tour) { this.note.t -= dt; if (this.note.t <= 0) this.note = null; }
    this.S.update(dt);
    // a quiet moment in the player's phase: the battle so far is written down, so a closed tab can come back to it
    if (this.mode === 'idle' && !this.talk && this.B.side === 'blue' && !this.B.over && this.log.length !== this.savedAt) { this.savedAt = this.log.length; this.onSuspend && this.onSuspend(this.log); }
    // the camera: a cursor moved by keys or by the battle (an enemy acting) is kept in view; one moved by the mouse is
    // already where the player is looking. Keys taking the cursor also stop a resting mouse from pointing until it moves
    const c = String(this.cursor);
    if (c !== this.seenCursor) { if (c !== this.pointedAt) { this.hoverAt = null; this.view.keepInView(this.wx(this.cursor[0]), this.wy(this.cursor[1]), this.T, this.T, 24); } this.seenCursor = c; }
    if (this.edgeScroll && this.hoverAt) this.view.edge(...this.hoverAt, dt);
    const moving = this.view.moving || (this.edgeScroll && this.hoverAt && !this.view.fitted);
    this.view.update(dt, this.S.cam.calm);
    if (moving && this.hoverAt) this.point(...this.hoverAt); // the field slid under a still mouse: what it points at changed
  }

  // ------------------------------------------------------------------ drawing
  draw(ctx, now) {
    const B = this.B, y0 = this.y0, S = this.S;
    ctx.fillStyle = HM.P.K; ctx.fillRect(0, 0, 320, 180); // behind the field, where a shake shows the edge
    ctx.save();
    ctx.translate(S.cam.x, S.cam.y);
    this.view.apply(ctx); // the player's camera: everything until restore() is in the field's own pixels
    { const [, , z] = S.zoomed(0, 0), Z = S.zoom; if (z > 1) { ctx.translate(Z.x, Z.y); ctx.scale(z, z); ctx.translate(-Z.x, -Z.y); } } // a punch-in on a crit or a killing blow
    this.field.draw(ctx, now, B);
    const mask = this.sight();
    if (mask) { // the dark: ground no light of the company's reaches is shaded, and whoever stands in it isn't drawn
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.45;
      for (let i = 0; i < mask.length; i++) if (!mask[i]) { const [x, y] = this.tileOf(i); ctx.fillRect(this.wx(x), this.wy(y), this.T, this.T); }
      ctx.globalAlpha = 1;
    }
    // the Star's light coming down the shaft (engine.js starBand): a pale wash where it lies this turn, and a thin edge
    // where it will lie next, so the player can see it coming
    if (B.star) {
      const band = E.starBand(B), next = E.starBand({ ...B, turn: B.turn + 1 }), pulse = 0.22 + 0.06 * Math.sin(now / 400);
      for (let y = 0; y < B.M.h; y++) for (let x = 0; x < B.M.w; x++) {
        const v = band[0] === 'y' ? y : x, X = this.wx(x), Y = this.wy(y), T = this.T, h = T / 2 - 1;
        if (v >= band[1] && v <= band[2]) { ctx.fillStyle = HM.P.w; ctx.globalAlpha = pulse; ctx.fillRect(X, Y, T, T); }
        else if (next && v >= next[1] && v <= next[2]) { ctx.fillStyle = HM.P.F; ctx.globalAlpha = 0.5; ctx.fillRect(band[0] === 'y' ? X : X + h, band[0] === 'y' ? Y + h : Y, band[0] === 'y' ? T : 1, band[0] === 'y' ? 1 : T); }
      }
      ctx.globalAlpha = 1;
    }
    // every foe's reach at once (toggled): ember red, hatched, so it reads without the colour
    if (this.threat && ['idle', 'move'].includes(this.mode)) {
      const set = this.threatSet();
      this.wash(ctx, set, HM.P.A, HM.P.a, now, 0.3); // violet, the foe's colour on the map: not the red of the unit's own attack range
      ctx.fillStyle = HM.P.Z; ctx.globalAlpha = 0.5;
      for (const i of set) { const [x, y] = this.tileOf(i), X = this.wx(x), Y = this.wy(y); for (let d = 0; d < this.T; d += 4) ctx.fillRect(X + d, Y + this.T - 1 - d, 2, 1); }
      ctx.globalAlpha = 1;
    }
    // reach: Mist where the unit can go, Clay where it can strike; the grid shows only here
    const zone = this.mode === 'move' ? this.zone : this.mode === 'idle' && this.inspect ? this.inspectZone : null;
    if (zone) {
      const enemy = this.mode === 'idle';
      const moveSet = zone.move, hit = new Set(); zone.hit.forEach((v, i) => { if (v && !moveSet.has(i)) hit.add(i); });
      this.wash(ctx, moveSet, enemy ? HM.P.A : HM.P.b, enemy ? HM.P.a : HM.P.U, now);
      this.wash(ctx, hit, HM.P.R, HM.P.S, now);
      if (this.mode === 'move') this.drawPath(ctx);
    }
    if (this.sel && ['move', 'act', 'items', 'target'].includes(this.mode)) this.drawSelected(ctx, now);
    // a paymaster inspected: the ring of tiles where his soldiers fight for his coin (engine.js isPaid)
    if (this.mode === 'idle' && this.inspect && this.inspect.pays && !this.inspect.dead) {
      const v = this.inspect, ring = new Set();
      for (let y = 0; y < B.M.h; y++) for (let x = 0; x < B.M.w; x++) if (E.manhattan(x, y, v.x, v.y) <= v.pays) ring.add(this.idx(x, y));
      this.wash(ctx, ring, HM.P.Y, HM.P.F, now);
    }
    if (this.mode === 'form') { // the places the company can start from; the one being moved, brighter
      this.wash(ctx, new Set(E.formSlots(B)), HM.P.b, HM.P.w, now);
      if (this.formSel) this.wash(ctx, new Set([this.idx(this.formSel.x, this.formSel.y)]), HM.P.T, HM.P.w, now);
    }
    if (this.mode === 'target') {
      const t = this.targets.list[this.targets.i];
      this.wash(ctx, new Set([this.idx(t.x, t.y)]), this.targets.kind === 'attack' ? HM.P.R : HM.P.b, HM.P.w, now);
    }
    if (B.R.economy) for (const [k, side] of Object.entries(B.own)) { // who holds what: a pennant on each village, castle and fort
      const i = +k, [x, y] = this.tileOf(i), [X0, Y0] = this.o16(x, y), X = X0 + 12, Y = Y0 + 1, c = side === 'blue' ? HM.P.U : HM.P.a;
      ctx.fillStyle = HM.P.K; ctx.fillRect(X - 1, Y - 1, 1, 9); ctx.fillRect(X, Y - 1, 5, 5);
      ctx.fillStyle = c; ctx.fillRect(X, Y, 4, 3);
    }
    // what the lantern found and nobody has taken yet: a glint of gold on the ground, breathing
    for (const [k, v] of Object.entries(B.visits || {})) {
      if (!v.found || v.hidden) continue;
      const [x, y] = this.tileOf(+k), [X0, Y0] = this.o16(x, y), X = X0 + 8, Y = Y0 + 9, on = Math.floor(now / 260 + x) % 3;
      ctx.fillStyle = HM.P.y; ctx.fillRect(X - 3, Y + 1, 7, 2);
      ctx.fillStyle = on ? HM.P.Y : HM.P.F; ctx.fillRect(X - 2, Y, 5, 1);
      ctx.fillStyle = HM.P.W; if (on !== 1) { ctx.fillRect(X, Y - 3, 1, 3); ctx.fillRect(X - 1, Y - 2, 3, 1); }
    }
    // people still inside a cottage the raiders mean to fire: a cloth waved from the window, so the player sees who is waiting
    for (const [k, v] of [...Object.entries(B.visits || {}), ...Object.entries(B.homes || {})]) {
      if (!v.cry) continue;
      const [x, y] = this.tileOf(+k), [X, Y] = this.o16(x, y), up = Math.floor(now / 300 + x) % 2;
      if (v.until) { // on a clock: a pip for each turn left, the last one burning
        const left = Math.max(0, v.until - B.turn);
        for (let p = 0; p < Math.min(left + 1, 6); p++) { ctx.fillStyle = HM.P.K; ctx.fillRect(X + 2 + p * 3, Y - 3, 3, 3); ctx.fillStyle = left === 0 || p === left ? HM.P.E : HM.P.F; ctx.fillRect(X + 3 + p * 3, Y - 2, 1, 1); }
      }
      ctx.fillStyle = HM.P.P; ctx.fillRect(X + 3, Y + 10, 2, 1); ctx.fillRect(X + 2, Y + 9, 1, 1); // an arm out of the window
      ctx.fillStyle = HM.P.K; ctx.fillRect(X - 2, Y + (up ? 6 : 8), 5, 4);
      ctx.fillStyle = HM.P.b; ctx.fillRect(X - 1, Y + (up ? 7 : 9), 3, 2); // a blue kerchief, flapping
    }
    // what the raiders burned: the roof gone, the walls black, embers still going up
    for (const k of B.razedAt || []) {
      const [x, y] = this.tileOf(k), [X, Y] = this.o16(x, y);
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.7; ctx.fillRect(X + 1, Y + 1, 14, 14); ctx.globalAlpha = 1;
      ctx.fillStyle = HM.P.k; ctx.fillRect(X + 3, Y + 7, 2, 8); ctx.fillRect(X + 11, Y + 8, 2, 7); ctx.fillRect(X + 3, Y + 13, 10, 2);
      for (let e = 0; e < 3; e++) { const a = ((now / 1400 + e / 3 + x * 0.17) % 1); ctx.fillStyle = a < 0.4 ? HM.P.F : a < 0.75 ? HM.P.E : HM.P.D; ctx.fillRect(X + 5 + e * 3 + Math.round(Math.sin(a * 6 + e) * 1.5), Y + 10 - Math.round(a * 14), 1, 1); }
    }
    // a column on its way (the sixth review: threats discoverable before they are irreversible): dust on the road where it
    // will come in, from two turns out, thicker the nearer it is
    for (const { at: [x, y], left } of this.coming()) {
      const [X, Y] = this.o16(x, y), n = 3 - left;
      const puffs = 4 + n * 3; // a road-coloured cloud rolling up, bigger and busier as it nears
      for (let e = 0; e < puffs; e++) { const a = ((now / 1500 + e / puffs + x * 0.13) % 1), r = 3 + Math.round(a * (4 + n * 2)), px = X + 8 + Math.round(Math.sin(e * 2.3 + now / 2000) * (5 + n * 2)) - r, py = Y + 14 - Math.round(a * (14 + n * 4)) - r;
        ctx.globalAlpha = 0.85 * (1 - a * a); ctx.fillStyle = '#8f7c5a'; ctx.fillRect(px, py + 1, r * 2, r * 2); ctx.fillStyle = '#d9c79c'; ctx.fillRect(px, py, r * 2, r * 2 - 1); ctx.fillStyle = '#f1e6c4'; ctx.fillRect(px + 1, py, r, Math.max(1, r - 1)); }
      ctx.globalAlpha = 1; ctx.fillStyle = HM.P.K; ctx.fillRect(X + 1, Y + 1, 5, 7); ctx.fillStyle = left === 0 ? HM.P.E : HM.P.D; ctx.fillRect(X + 2, Y + 2, 3, 5); // a red mark: soon, or now
      ctx.fillStyle = HM.P.w; ctx.fillRect(X + 3, Y + 3, 1, 2); ctx.fillRect(X + 3, Y + 6, 1, 1);
    }
    // units, back to front, with the ground's say over their feet
    S.drawUnits(ctx, now, {
      skip: mask ? (u) => !u.dead && !E.seenBy(B, 'blue', u, mask) : null,
      mapFor: (u) => (u.moved && u.side === B.side && B.side === 'blue' && this.mode !== 'banner' ? SPENT : null),
      decorate: (c, u, X, Y, w) => {
        if (!u.dead && E.isPaid(B, u)) { const cX = X + w - 7, cY = Y + 2; c.fillStyle = HM.P.K; c.fillRect(cX - 1, cY - 1, 5, 5); c.fillStyle = HM.P.Y; c.fillRect(cX, cY, 3, 3); c.fillStyle = HM.P.F; c.fillRect(cX + 1, cY + 1, 1, 1); } // paid: a coin over the head
        if (!u.dead && u.carrying != null) { const cX = X + 2, cY = Y + 2; c.fillStyle = HM.P.K; c.fillRect(cX - 1, cY - 1, 6, 6); c.fillStyle = HM.P.T; c.fillRect(cX, cY, 4, 4); c.fillStyle = HM.P.w; c.fillRect(cX + 1, cY + 1, 2, 2); } // carrying someone (rescue)
        if (!u.lead) return; const cX = X + 3 + (w - 24) / 2, cY = Y + 3; c.fillStyle = HM.P.Y; c.fillRect(cX, cY, 3, 1); c.fillRect(cX, cY - 1, 1, 1); c.fillRect(cX + 2, cY - 1, 1, 1); }, // a small crown over each commander
    });
    if (this.hpBars) this.drawHpBars(ctx, mask);
    this.field.front(ctx);
    S.drawOver(ctx, now);
    ctx.restore();
    // the interface does not shake: numbers, cursor, panels
    const p = new HM.Pix(320, 180);
    S.drawPopups(p, (x, y) => this.view.toScreen(x, y));
    if (['idle', 'move', 'target', 'sys', 'act', 'items', 'walk'].includes(this.mode)) this.drawCursor(p, now);
    if (['idle', 'move'].includes(this.mode)) this.drawInfo(p);
    if (this.mode === 'target') this.drawForecast(p);
    if (['act', 'sys', 'items'].includes(this.mode)) this.drawMenu(p, now);
    if (this.note) { const w = HM.textWidth(this.note.text) + 16, ny = this.note.low ? 152 : 4; HM.panel(p, 160 - w / 2, ny, w, 20); HM.text(p, this.note.text, 160 - w / 2 + 8, ny + 6, 'k'); }
    this.drawMinimap(p, now);
    this.drawTurn(p);
    p.draw(ctx, 0, 0);
    if (this.banner) this.drawBanner(ctx, now);
    if (this.talk) this.talk.draw(ctx, now);
  }
  wash(ctx, set, fill, edge, now, base = 0.42) {
    const y0 = this.y0, a = base + 0.06 * Math.sin(now / 300);
    ctx.fillStyle = fill; ctx.globalAlpha = a;
    for (const i of set) { const [x, y] = this.tileOf(i); ctx.fillRect(this.wx(x), this.wy(y), this.T, this.T); }
    ctx.globalAlpha = 0.9; ctx.fillStyle = edge;
    for (const i of set) {
      const [x, y] = this.tileOf(i), X = this.wx(x), Y = this.wy(y), T = this.T, has = (xx, yy) => set.has(this.idx(xx, yy)) && xx >= 0 && xx < this.B.M.w;
      if (!has(x, y - 1)) ctx.fillRect(X, Y, T, 1); if (!has(x, y + 1)) ctx.fillRect(X, Y + T - 1, T, 1);
      if (!has(x - 1, y)) ctx.fillRect(X, Y, 1, T); if (!has(x + 1, y)) ctx.fillRect(X + T - 1, Y, 1, T);
    }
    ctx.globalAlpha = 1;
  }
  drawPath(ctx) {
    const i = this.idx(...this.cursor); if (!this.zone.move.has(i)) return;
    const path = [[this.sel.x, this.sel.y], ...E.pathTo(this.B, this.zone.r, i)];
    for (const [col, pad] of [[HM.P.k, 1], [HM.P.w, 0]]) {
      ctx.fillStyle = col;
      for (let k = 0; k + 1 < path.length; k++) {
        const [ax, ay] = path[k], [bx, by] = path[k + 1];
        const T = this.T; ctx.fillRect(this.wx(Math.min(ax, bx)) + T / 2 - 2 - pad, this.wy(Math.min(ay, by)) + T / 2 - 1 - pad, Math.abs(bx - ax) * T + 3 + 2 * pad, Math.abs(by - ay) * T + 3 + 2 * pad);
      }
    }
  }
  drawCursor(p, now) {
    const [sx, sy, z] = this.tileScreen(...this.cursor), b = Math.floor(now / 400) % 2, X = Math.round(sx) - b, Y = Math.round(sy) - b, Z = Math.round(z) - 1 + 2 * b;
    for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const ox = X + sx * Z, oy = Y + sy * Z, hx = sx ? -1 : 1, hy = sy ? -1 : 1;
      for (let i = 0; i < 5; i++) { p.set(ox + hx * i, oy, 'w'); p.set(ox, oy + hy * i, 'w'); p.set(ox + hx * i, oy - hy, 'K'); p.set(ox - hx, oy + hy * i, 'K'); }
    }
  }
  drawInfo(p) {
    const B = this.B, [cx, cy] = this.cursor, right = this.tileScreen(cx, cy)[0] < 160;
    const u = this.unitAt(cx, cy);
    if (u) {
      const carried = u.carrying != null ? B.units[u.carrying] : null, nm1 = (v) => (v.name || E.CLASSES[v.cls].name).split(' ').slice(-1)[0];
      const tag = carried ? `carrying ${nm1(carried)}` : E.artInfo(u) ? E.artInfo(u).name.toLowerCase() : u.pays ? 'pays his men' : E.isPaid(B, u) ? 'paid' : E.CLASSES[u.cls].move === 'fly' ? 'flies' : ''; // who it carries, the art, Vantry's ring, or wings
      const cl = `${E.CLASSES[u.cls].name.toLowerCase()}  lv ${u.level}`, name = u.name || (u.side === 'red' ? FOE[u.look] || 'Grey Pennant' : E.CLASSES[u.cls].name);
      // the eighth review: the panels about a fifth smaller (8px lines, tighter margins), so the field shows more
      const nm = name.length > 18 ? name.slice(0, 18) : name, W = Math.max(72, HM.textWidth(nm) + 12, tag ? HM.textWidth(cl) + HM.textWidth(tag) + 16 : 0), x = right ? 315 - W : 5;
      HM.panel(p, x, 4, W, 28, { rule: false });
      HM.text(p, nm, x + 5, 7, 'k');
      HM.text(p, cl, x + 5, 15, 'x'); if (tag) HM.text(p, tag, x + W - 5 - HM.textWidth(tag), 15, carried || E.artInfo(u) ? 'T' : 'a');
      HM.text(p, 'hp', x + 5, 23, 'k'); HM.hpBar(p, x + 17, 25, this.S.hpOf(u), u.maxhp, 34, u.side === 'blue' ? 'T' : 'R');
      HM.text(p, `${this.S.hpOf(u)}`, x + 56, 23, 'k');
    }
    const key = `${cx},${cy}`, T = E.TERRAIN[E.tileAt(B, cx, cy)];
    const due = this.coming().find((r) => r.at[0] === cx && r.at[1] === cy);
    const label = due ? (due.left === 0 ? 'enemies coming this turn' : `enemies coming in ${due.left} turn${due.left > 1 ? 's' : ''}`) : (this.field.places && this.field.places[key]) || T.name.toLowerCase();
    const w = Math.max(50, HM.textWidth(label) + 10, HM.textWidth(`def ${T.def}  avo ${T.avo}`) + 10), x = right ? 315 - w : 5;
    HM.panel(p, x, 154, w, 22, { rule: false }); this.terrainW = w;
    HM.text(p, label, x + 5, 157, 'k');
    HM.text(p, `def ${T.def}  avo ${T.avo}`, x + 5, 165, 'x');
  }
  /** The attack forecast (the interface's second pass, Dec 16): the two sides as two columns, each headed by a plate in
   *  its colour, its weapon under it with its own triangle mark, its numbers centred on the column; the labels on the
   *  spine between. No damage at all is the words "no harm", white on red. Why, in a second panel on the same edge: ink
   *  words, each led by a mark whose shape (not only its colour) says whose favour it is. */
  drawAttackForecast(p, F, u, t, mx, my, [fx0, fx1]) {
    const f = F.f, Wd = HM.textWidth;
    const lines = [[`kill ${Math.round(F.o.kill * 100)}%${F.o.die > 0 ? `   die ${Math.round(F.o.die * 100)}%` : ''}`, F.o.die > 0 ? 'R' : null], ...F.why.slice(0, 5)];
    // each column as wide as its own weapon (66 at the least), so one long name doesn't widen both
    const nil2 = (d) => d && d.dmg === 0 && d.n > 1, half = (w, tri, d) => Math.max(nil2(d) ? 78 : 66, (w.kind !== 'bare' ? 11 : 0) + Wd(w.name) + (tri ? 8 : 0) + 6), hL = half(F.w, F.tri, f.A), hR = half(F.tw, F.tri, f.D);
    const PW = Math.min(312, hL + hR + 10);
    const P2 = Math.min(312, Math.max(PW, ...lines.map(([l]) => Wd(l) + 22))), H1 = 96, H2 = 8 + lines.length * 10, H = H1 + 2 + H2;
    // the side that leaves both fighters in view; failing that, the side that covers less of them
    const over = (a0, a1) => Math.max(0, Math.min(a1, fx1) - Math.max(a0, fx0)), WW = Math.max(PW, P2);
    const key = `${t.id}:${this.pending}:${this.targets.weapon}`;
    if (!this.fcSide || this.fcSide.key !== key) { const oL = over(4, 4 + WW + 2), oR = over(316 - WW - 2, 316); this.fcSide = { key, left: oL === oR ? mx >= 160 : oL < oR }; }
    const left = this.fcSide.left, still = left ? over(4, 4 + WW + 2) : over(316 - WW - 2, 316);
    // a fighter still under it: the camera glides just far enough to bring both out (where the field is wider than the
    // screen; on a field that fits it, the side covering less of them is the best there is)
    if (still > 0) { const dsx = left ? 4 + WW + 6 - fx0 : 316 - WW - 6 - fx1, V = this.view; [V.tx, V.ty] = V.bound(V.tx - dsx / V.tz, V.ty, V.tz); V.anchor = null; }
    const X = left ? 4 : 316 - PW, X2 = left ? 4 : 316 - P2, Y = my < 90 ? 176 - H : 4;
    const cL = X + 5 + (hL >> 1), cR = X + PW - 5 - (hR >> 1), cM = (cL + cR) >> 1;
    HM.panel(p, X, Y, PW, H1, { rule: false });
    const nm = (v) => (v.name || (v.side === 'red' ? 'Pennant' : E.CLASSES[v.cls].name)).split(' ').slice(-1)[0];
    const plate = (x0, x1, c, s) => {
      p.rect(x0, Y + 4, x1 - x0 + 1, 12, 'K'); p.rect(x0 + 1, Y + 5, x1 - x0 - 1, 10, c); p.hline(x0 + 1, x1 - 1, Y + 5, HM.LIGHT[c]);
      HM.text(p, s, ((x0 + x1) >> 1) - (Wd(s) >> 1), Y + 7, 'w', HM.SHADE[HM.SHADE[c]]);
    };
    plate(X + 4, X + 4 + hL, 'T', nm(u)); plate(X + 8 + hL, X + PW - 5, 'R', nm(t));
    const idOf = (w) => Object.keys(E.WEAPONS).find((k) => E.WEAPONS[k] === w);
    const weapon = (w, c, tri, choice, sub) => {
      const tw = (w.kind !== 'bare' ? 11 : 0) + Wd(w.name) + (tri ? 8 : 0), x0 = c - (tw >> 1);
      const id = idOf(w), ic = id && w.kind !== 'bare' ? 11 : 0; if (ic) HM.icon(p, iconOf(id), x0, Y + 19);
      HM.text(p, w.name, x0 + ic, Y + 20, 'k'); let xe = x0 + ic + Wd(w.name);
      if (tri) { HM.text(p, tri > 0 ? '▲' : '▼', xe + 2, Y + 20, tri > 0 ? 'u' : 'D'); xe += 8; }
      if (sub) HM.text(p, sub, c - (Wd(sub) >> 1), Y + 30, 'I');
      if (choice) { const sw = Wd(sub || ''); HM.text(p, '<', c - (sw >> 1) - 8, Y + 30, 's'); HM.text(p, '>', c + (sw >> 1) + 4, Y + 30, 's'); } // left/right: another weapon
    };
    weapon(F.w, cL, F.tri, F.choice, [F.uses != null ? `${F.uses} uses` : '', F.w.pull ? 'drags' : ''].filter(Boolean).join(', '));
    weapon(F.tw, cR, -F.tri, false, f.D ? '' : 'no counter');
    p.hline(X + 6, X + PW - 7, Y + 40, 'v');
    const num = (s, c, y, col = 'K') => HM.text(p, s, c - (Wd(s) >> 1), y, col);
    const lab = (s, y) => HM.text(p, s, cM - (Wd(s) >> 1), y, 'I');
    const R0 = Y + 44, hpA = this.S.hpOf(u), hpT = this.S.hpOf(t);
    num(`${hpA}`, cL, R0); num(`${hpT}`, cR, R0); lab('hp', R0);
    HM.statBar(p, cL - 16, R0 + 9, 32, hpA, u.maxhp, 'T', false); HM.statBar(p, cR - 16, R0 + 9, 32, hpT, t.maxhp, 'R', false);
    const dmg = (side, c, y) => {
      if (!side) { num('-', c, y, 'I'); return; }
      if (side.dmg === 0) { // twice, it is still nothing, but it is still twice
        const s = side.n > 1 ? 'no harm x2' : 'no harm', w = Wd(s) + 6, x0 = c - (w >> 1);
        p.rect(x0, y - 2, w, 11, 'D'); HM.text(p, s, x0 + 3, y, 'w'); return;
      }
      const s = `${side.dmg}`; num(s, c - (side.n > 1 ? 6 : 0), y);
      if (side.n > 1) HM.text(p, 'x2', c - 6 + (Wd(s) >> 1) + 3, y, 'u');
    };
    dmg(f.A, cL, R0 + 16); dmg(f.D, cR, R0 + 16); lab('dmg', R0 + 16);
    num(`${f.A.hit}`, cL, R0 + 28); num(f.D ? `${f.D.hit}` : '-', cR, R0 + 28, f.D ? 'K' : 'I'); lab('hit', R0 + 28);
    num(`${f.A.crit}`, cL, R0 + 40); num(f.D ? `${f.D.crit}` : '-', cR, R0 + 40, f.D ? 'K' : 'I'); lab('crit', R0 + 40);
    HM.panel(p, X2, Y + H1 + 2, P2, H2, { rule: false });
    lines.forEach(([l, c], k) => {
      const yy = Y + H1 + 6 + k * 10;
      if (c === 'T') p.stamp(['..u..', '.uuu.', 'uuuuu'], X2 + 7, yy + 2); else if (c === 'R') p.stamp(['DDDDD', '.DDD.', '..D..'], X2 + 7, yy + 2); else if (k) p.hline(X2 + 8, X2 + 10, yy + 3, 'I');
      HM.text(p, l, X2 + 15, yy, k === 0 ? 'K' : c === 'T' ? 'u' : c === 'R' ? 's' : 'I');
    });
  }
  drawForecast(p) {
    const B = this.B, T = this.targets, t = T.list[T.i], u = this.sel, [x, y] = this.tileOf(this.pending);
    // kept off the engagement: the side of the screen away from both fighters, and the bottom when they're up top
    const [ax, ay, z] = this.tileScreen(x, y), [tx, ty] = this.tileScreen(t.x, t.y), mx = (ax + tx) / 2 + z / 2, my = (ay + ty) / 2 + z / 2;
    const F0 = T.kind === 'attack' ? this.attackForecast(t) : null;
    if (F0) return this.drawAttackForecast(p, F0, u, t, mx, my, [Math.min(ax, tx), Math.max(ax, tx) + z]);
    // the interface pass (Dec 16): both weapons shown, each with its own triangle mark beside it, so it is plain whose
    // advantage it is. The main panel stays compact (100 px, or the weapon's name); the reasons under it take the width
    // they need, on the same outer edge
    const lines = F0 ? [[`kill ${Math.round(F0.o.kill * 100)}%${F0.o.die > 0 ? `   die ${Math.round(F0.o.die * 100)}%` : ''}`, F0.o.die > 0 ? 'R' : 'k'], ...F0.why.slice(0, 5)] : [];
    const wl = F0 ? `${F0.w.name}${F0.uses != null ? ` ${F0.uses}` : ''}${F0.w.pull ? ': drags' : ''}` : '', wlc = F0 && F0.choice ? `< ${wl} >` : wl;
    const W = Math.max(100, F0 ? HM.textWidth(wlc) + 24 : 0, F0 ? HM.textWidth(F0.tw.name) + 26 : 0), W2 = Math.max(W, ...lines.map(([l]) => HM.textWidth(l) + 16));
    const left = mx >= 160, X = left ? 6 : 314 - W, X2 = left ? 6 : 314 - W2, R = X + W - 30, H1 = F0 ? 94 : 84;
    const notes = F0 ? lines.length : 0, tall = H1 + (notes ? 12 + notes * 11 : 0), Y0 = my < 90 ? 174 - tall - 6 : 0;
    HM.panel(p, X, Y0 + 6, W, H1);
    const nm = (v) => (v.name || (v.side === 'red' ? 'Pennant' : E.CLASSES[v.cls].name)).split(' ').slice(-1)[0];
    const mark = (tri, x, y) => { if (tri) HM.text(p, tri > 0 ? '▲' : '▼', x, y, tri > 0 ? 'T' : 'R'); };
    if (T.kind === 'attack') {
      const F = F0, f = F.f;
      HM.text(p, nm(u), X + 8, Y0 + 11, 'u'); HM.text(p, nm(t), R - 12, Y0 + 11, 's');
      const row = (label, a, b, k) => { HM.text(p, a, X + 8, Y0 + 24 + k * 11, 'k'); HM.text(p, label, X + 38, Y0 + 24 + k * 11, 'x'); HM.text(p, b, R, Y0 + 24 + k * 11, 'k'); };
      row('hp', `${this.S.hpOf(u)}`, `${this.S.hpOf(t)}`, 0);
      row('dmg', `${f.A.dmg}${f.A.n > 1 ? ' x2' : ''}`, f.D ? `${f.D.dmg}${f.D.n > 1 ? ' x2' : ''}` : '-', 1);
      row('hit', `${f.A.hit}`, f.D ? `${f.D.hit}` : '-', 2);
      row('crit', `${f.A.crit}`, f.D ? `${f.D.crit}` : '-', 3);
      // the weapons: yours, then theirs under it, set to the right in their side's colour
      const ww = HM.text(p, wlc, X + 8, Y0 + 70, F.w.pull ? 'T' : F.choice ? 'k' : 'x'); mark(F.tri, X + 11 + ww, Y0 + 70);
      const tn = F.tw.name, tx = X + W - 16 - HM.textWidth(tn); HM.text(p, tn, tx, Y0 + 81, f.D ? 's' : 'x'); mark(-F.tri, tx - 9, Y0 + 81);
      // the odds, then why: a second panel under the first
      HM.panel(p, X2, Y0 + H1 + 8, W2, 10 + lines.length * 11);
      lines.forEach(([l, c], k) => HM.text(p, l, X2 + 8, Y0 + H1 + 13 + k * 11, c));
    } else if (T.kind === 'heal') {
      HM.text(p, `heal ${nm(t)}`, X + 8, Y0 + 11, 'k'); HM.text(p, `+${E.healAmount(B, u, t)} hp`, X + 8, Y0 + 24, 'T');
    } else if (T.kind === 'rally') {
      HM.text(p, `rally ${nm(t)}`, X + 8, Y0 + 11, 'k'); HM.text(p, 'acts again', X + 8, Y0 + 24, 'T');
    } else if (T.kind === 'mark') {
      HM.text(p, `mark ${nm(t)}`, X + 8, Y0 + 11, 'k');
      HM.text(p, `+${E.ARTS.tamsin.dmg} dmg  +${E.ARTS.tamsin.hit} hit`, X + 8, Y0 + 24, 'T'); HM.text(p, 'on every blow,', X + 8, Y0 + 35, 'x'); HM.text(p, 'until its phase ends', X + 8, Y0 + 46, 'x');
    } else if (T.kind === 'bribe') {
      HM.text(p, `buy ${nm(t)}`, X + 8, Y0 + 11, 'k'); HM.text(p, `${t.price} gold`, X + 8, Y0 + 24, 'Y'); HM.text(p, `you have ${B.gold[u.side]}`, X + 8, Y0 + 35, 'x'); HM.text(p, 'fights for you', X + 8, Y0 + 46, 'T');
    } else if (T.kind === 'trade') {
      HM.text(p, `trade with ${nm(t)}`, X + 8, Y0 + 11, 'k');
      t.items.slice(0, 5).forEach((it, k) => HM.text(p, `${E.itemInfo(it.id).name}${E.WEAPONS[it.id] && it.uses != null ? ` ${it.uses}` : ''}`, X + 8, Y0 + 24 + k * 11, E.tradeable(it) ? 'x' : 'R'));
    } else if (T.kind === 'rescue') {
      HM.text(p, `rescue ${nm(t)}`, X + 8, Y0 + 11, 'k'); HM.text(p, `build ${t.con} / aid ${E.aidOf(u)}`, X + 8, Y0 + 24, 'x'); HM.text(p, 'while carried:', X + 8, Y0 + 35, 'x'); HM.text(p, 'spd, skl halved', X + 8, Y0 + 46, 'R');
    } else if (T.kind === 'drop') {
      HM.text(p, `set down ${nm(B.units[u.carrying])}`, X + 8, Y0 + 11, 'k'); HM.text(p, 'here', X + 8, Y0 + 24, 'T');
    } else if (T.kind === 'give' || T.kind === 'take') {
      const who = T.kind === 'give' ? B.units[u.carrying] : B.units[t.carrying];
      HM.text(p, `${T.kind} ${nm(who)}`, X + 8, Y0 + 11, 'k'); HM.text(p, `${T.kind === 'give' ? 'to' : 'from'} ${nm(t)}`, X + 8, Y0 + 24, 'x');
    } else { HM.text(p, `talk to ${nm(t)}`, X + 8, Y0 + 11, 'k'); }
  }
  drawMenu(p, now) {
    const m = this.menu, [cx, cy] = this.cursor, w = Math.max(54, ...m.items.map(([s]) => HM.textWidth(s) + 26)), h = m.items.length * 11 + 10;
    const [sx, sy, z] = this.tileScreen(cx, cy), x = sx < 192 ? Math.min(314 - w, sx + z + 6) : Math.max(6, sx - w - 6), y = Math.max(6, Math.min(174 - h, sy - 8 - this.y0));
    m.box = [x, y, w];
    HM.panel(p, x, y, w, h);
    m.items.forEach(([s], i) => HM.text(p, s, x + 16, y + 6 + i * 11, i === m.i ? 'k' : 'x'));
    p.stamp(['.KKK.....', 'KwwwKKKK.', 'KwVwwwwwK', 'KwVVKKKK.', 'KvVVwK...', '.KvvVK...', '..KKK....'], x + 3 + (Math.floor(now / 300) % 2), y + 6 + m.i * 11);
  }
  drawTurn(p) {
    const B = this.B, s = `turn ${B.turn}${B.timeWin === 'blue' ? ` of ${B.R.turnLimit}` : ''}${B.R.economy ? `   gold ${B.gold.blue}` : ''}`, w = Math.max(HM.textWidth(s) + 12, (this.terrainW || 0) + 2); // as wide as the terrain panel under it: one column
    // in the corner the terrain panel already holds (just above it), not over the middle of the field where the fighting is
    if (!['idle', 'move'].includes(this.mode) || this.note) return;
    const right = this.tileScreen(...this.cursor)[0] < 160, x = right ? 315 - (w - 2) : 5;
    HM.panel(p, x, 139, w - 2, 13, { rule: false }); HM.text(p, s, x + 5, 142, 'x');
  }
  drawBanner(ctx, now) {
    const b = this.banner, k = b.t / b.dur, p = new HM.Pix(320, 180);
    const slide = b.hold ? Math.min(1, k * 4) : k < 0.2 ? k / 0.2 : k > 0.8 ? (1 - k) / 0.2 : 1;
    const w = 320, h = 24, y = 78;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j) % 2 === 0 || slide > 0.5) p.set(i, y + j, j === 0 || j === h - 1 ? 'K' : b.side === 'blue' ? 'u' : 's');
    p.hline(0, 319, y + 1, b.side === 'blue' ? 'T' : 'R');
    const tw = HM.textWidth(b.text);
    HM.text(p, b.text, Math.round(160 - tw / 2 + (1 - slide) * 140), y + 8, 'w', 'K');
    ctx.globalAlpha = Math.min(1, slide * 1.2); p.draw(ctx, 0, 0); ctx.globalAlpha = 1;
  }
}
