// Choreography: how each engine event is performed. The sprites are the actors; this is the director's script.
//
// Every performance follows the same grammar so the battle has one voice:
//   anticipation (a draw-back, a gathering) -> action (lunge, release, cast) -> impact (hitstop, recoil, sparks,
//   shake, light, sound, number) -> recovery (settle back, ease out).
// Each step's end() leaves the actors exactly where the event leaves them, so any part can be hurried or skipped.
import { ease, lerp } from './util.js';
import * as E from '../rules/engine.js';

const MOUNTED = new Set(['rider', 'paladin']);
const HEAVY = new Set(['warden', 'bastion']);

/** -> the steps that perform event e */
export function choreograph(S, e, opts = {}) {
  const B = S.B;
  switch (e.type) {
    case 'move': return walk(S, S.actor(e.uid), e.path || [], opts.fast);
    case 'strike': return strike(S, e);
    case 'die': return [...(B.units[e.uid] && B.units[e.uid].boss ? bossFalls(S, S.actor(e.uid), B.units[e.uid]) : die(S, S.actor(e.uid))), ...(opts.replay ? [] : [{ dur: 0, start: () => S.hooks.die && S.hooks.die(B.units.find((u) => u.id === e.uid)) }])];
    case 'heal': return heal(S, e);
    case 'item': return item(S, e);
    // experience after an exchange: a short gold bar fills over the figure (GBA style), ticking as it goes. A level-up
    // follows at once if the bar runs over. Kept brief: it comes after nearly every blow the company strikes
    case 'xp': {
      const a = S.actor(e.uid), u = B.units[e.uid], end = u.xp, over = end - e.amt < 0; // it ran over: it fills to the top
      if (opts.replay) return [];
      const from = over ? Math.max(0, E.LEVEL.per + end - e.amt) : end - e.amt, to = over ? E.LEVEL.per : end;
      let ticks = 0;
      return [{ dur: 520, start: () => { S.xpbar = { a, from, to, k: 0 }; },
        tick: (k) => { const q = ease.outCubic(Math.min(1, k / 0.75)); S.xpbar.k = q; const n = Math.floor(q * 8); while (ticks < n) { ticks++; S.sfx.play('xp', { pan: S.pan(a), pitch: 1 + ticks * 0.06 }); } },
        end: () => { S.xpbar = null; } }];
    }
    case 'level': {
      const a = S.actor(e.uid), u = B.units[e.uid], g = Object.entries(e.gains).map(([k, v]) => `${k} +${v}`).join('  ');
      return [{ dur: S.hooks.level ? 360 : 1300, start: () => { // with the panel, the panel is the moment: the map doesn't hold after it
        const [x, y] = S.chest(a), r = S.rand(1);
        S.fx.burst(x, y + 4, 'gold', r, { n: 18, dir: [0, -1], spread: 1.4, power: 1.2 });
        S.fx.ring(x, y + 8, { r0: 3, r1: 14, dur: 420, c: ['F', 'Y', 'y'] });
        S.lights.flash(x, y, 22, 'F', 700);
        S.popup(a, `level ${e.level}`, 'Y', 1300, true);
        if (S.hooks.level) S.hooks.level(e, u); // the level-up panel (levelpanel.js) plays its own fanfare
        else { S.sfx.play('level', { pan: S.pan(a) }); S.hooks.note && S.hooks.note(`${u.name || E.CLASSES[u.cls].name}: ${g}`, 1600); }
      }, tick: (k) => { a.lift = 2 * ease.arc(Math.min(1, k * 2.5)); }, end: () => { a.lift = 0; } }];
    }
    case 'promote': return promote(S, e, B.units[e.uid]);
    case 'arrive': case 'recruit': return arrive(S, e);
    case 'capture': {
      const a = S.actor(e.uid);
      return [{ dur: 500, start: () => { S.popup(a, e.from ? 'taken' : 'held', a.u.side === 'blue' ? 'U' : 'S', 800); S.sfx.play('coin', { pan: S.pan(a) }); } }];
    }
    case 'seize': {
      const a = S.actor(e.uid);
      return [{ dur: 900, start: () => {
        const [x, y] = S.chest(a), r = S.rand(3);
        S.fx.burst(x, y, 'gold', r, { n: 26, power: 1.5 }); S.lights.flash(x, y, 40, 'F', 900); S.cam.shake(0.4);
        S.sfx.play('seize'); S.popup(a, 'seize', 'Y', 900, true);
      } }];
    }
    case 'scorch': {
      const a = S.actor(e.uid);
      return [{ dur: 500, start: () => {
        const [x, y] = S.chest(a); S.fx.burst(x, y + 6, 'ember', S.rand(4), { n: 12, w: 4 }); S.lights.flash(x, y, 14, 'E', 400);
        a.hp = e.hp; a.flash = 80; S.popup(a, `${e.amt}`, 'E'); S.sfx.play('hit-ember', { pan: S.pan(a) });
      } }];
    }
    case 'ambush': {
      const a = S.actor(e.by);
      return [{ dur: 700, start: () => { S.popup(a, '!', 'F', 800, true); S.sfx.play('alarm', { pan: S.pan(a) }); S.cam.shake(0.25); a.flash = 100; },
        tick: (k) => { a.lift = 3 * ease.arc(Math.min(1, k * 3)); }, end: () => { a.lift = 0; } }];
    }
    case 'raze': {
      const a = S.actor(e.uid), [x, y] = S.feet(a);
      return [{ dur: 800, start: () => { S.fx.burst(x, y - 6, 'ember', S.rand(5), { n: 20, w: 7 }); S.lights.flash(x, y - 8, 26, 'E', 900); S.sfx.play('hit-ember'); S.popup(a, 'razed', 'E', 900); } }];
    }
    case 'horn': { const a = S.actor(e.uid); return [{ dur: 700, start: () => { S.popup(a, 'the horn', 'Y', 1100); S.sfx.play('level', { pan: S.pan(a) }); S.cam.shake(0.15); if (e.note) S.hooks.note && S.hooks.note(e.note, 2600); }, tick: (k) => { a.lift = 2 * ease.arc(Math.min(1, k * 2)); }, end: () => { a.lift = 0; } }]; }
    // rescue (engine.js): the carried are lifted onto the carrier's back and leave the field; set down, they reappear beside it
    case 'rescue': { const a = S.actor(e.dst), c = S.actor(e.src), x0 = a.x, y0 = a.y; return [{ dur: 420, start: () => { S.sfx.play('ui-ok', { pan: S.pan(a) }); S.popup(c, 'rescue', 'T', 900); },
      tick: (k) => { a.x = x0 + (c.x - x0) * k; a.y = y0 + (c.y - y0) * k; a.lift = 6 * ease.arc(k); a.fade = Math.max(0, k * 1.4 - 0.4); }, end: () => { a.fade = 1; a.lift = 0; } }]; }
    case 'drop': { const a = S.actor(e.dst), c = S.actor(e.src), [tx, ty] = e.at; return [{ dur: 380, start: () => { a.x = c.x; a.y = c.y; a.hidden = false; if (!e.fell) S.sfx.play('arrive', { pan: S.pan(c) }); },
      tick: (k) => { a.x = c.x + (tx * S.T - c.x) * k; a.y = c.y + (ty * S.T - c.y) * k; a.lift = 6 * ease.arc(k); a.fade = 1 - k; a.hp = S.B.units[e.dst].hp; }, end: () => { a.x = tx * S.T; a.y = ty * S.T; a.fade = 0; a.lift = 0; } }]; }
    case 'form': { // formation: the company steps into its places before the battle
      const a = S.actor(e.uid), u = S.B.units[e.uid], b = e.swap != null ? S.actor(e.swap) : null, v = e.swap != null ? S.B.units[e.swap] : null;
      return [{ dur: 160, start: () => { S.sfx.play('ui-move'); }, end: () => { a.x = u.x * S.T; a.y = u.y * S.T; if (b) { b.x = v.x * S.T; b.y = v.y * S.T; } } }];
    }
    case 'give': case 'take': { const a = S.actor(e.type === 'give' ? e.dst : e.src); return [{ dur: 300, start: () => { S.popup(a, 'carrying', 'T', 800); S.sfx.play('ui-ok', { pan: S.pan(a) }); } }]; }
    case 'bribe': { const a = S.actor(e.dst); return [{ dur: 600, start: () => { S.popup(a, `bought`, 'Y', 900); S.sfx.play('coin', { pan: S.pan(a) }); }, tick: () => {}, end: () => {} }]; } // a sellsword changes his coat (engine.js canBribe)
    case 'winch': { const a = S.actor(e.uid); return [{ dur: 500, start: () => { S.popup(a, `chain ${e.n}/${e.of}`, 'U', 1000); S.sfx.play('coin', { pan: S.pan(a) }); if (e.note) S.hooks.note && S.hooks.note(e.note, 2400); }, tick: () => {}, end: () => {} }]; } // a turn of the harbour winch
    case 'escape': { const a = S.actor(e.uid); return [{ dur: 650, start: () => { S.popup(a, 'out', 'U', 900); S.sfx.play('coin', { pan: S.pan(a) }); if (e.note) S.hooks.note && S.hooks.note(e.note, 2000); }, tick: (k) => { a.fade = ease.inCubic(k); a.ox = -Math.round(k * 6); }, end: () => { a.fade = 1; a.ox = 0; } }]; } // the Folk, off the map (engine.js scenario.escort)
    case 'lost': return [{ dur: 900, start: () => { S.cam.shake(0.4); S.sfx.play('hit-ember'); if (e.note) S.hooks.note && S.hooks.note(e.note, 2600); } }]; // a place on a clock, gone (engine.js until)
    case 'free': return [{ dur: 500, start: () => S.popup(S.actor(e.dst), 'freed', 'U', 800) }];
    // a king in stone opens its eyes (engine.js wake; processional.js): two small lights, and the stone grinds
    case 'wake': { const a = S.actor(e.uid); return [{ dur: 560, start: () => { const [x, y] = S.chest(a); S.lights.flash(x, y - 10, 18, 'F', 900); S.cam.shake(0.2); S.sfx.play('hit-blunt', { pan: S.pan(a) }); S.popup(a, 'wakes', 'F', 1000); a.flash = 80; } }]; }
    // the company's arts (engine.js ARTS): each says its name as it happens, so the player learns what changed
    case 'rally': {
      const a = S.actor(e.src), d = S.actor(e.dst);
      return [{ dur: 320, start: () => { S.sfx.play('horn-blue', { pan: S.pan(a) }); S.popup(a, 'rally!', 'U', 900); }, tick: (k) => { a.lift = 3 * ease.arc(k); }, end: () => { a.lift = 0; } },
        { dur: 520, start: () => { const [x, y] = S.feet(d); S.fx.burst(x, y - 4, 'gold', S.rand(60), { n: 10, dir: [0, -1], spread: 0.7 }); S.lights.flash(x, y - 8, 20, 'F', 600); S.popup(d, 'acts again', 'Y', 1000); } }];
    }
    case 'mark': {
      const a = S.actor(e.src), d = S.actor(e.dst);
      return [{ dur: 300, start: () => { S.sfx.play('cast', { pan: S.pan(a), pitch: 0.8 }); const [x, y] = S.chest(a); S.lights.flash(x, y - 6, 14, 'U', 500); }, tick: (k) => { a.lift = 2 * ease.arc(k); }, end: () => { a.lift = 0; } },
        { dur: 560, start: () => { const [x, y] = S.feet(d); S.lights.flash(x, y - 8, 22, 'U', 900); S.fx.burst(x, y - 10, 'gold', S.rand(61), { n: 8 }); S.popup(d, 'marked', 'U', 1100); } }];
    }
    // a weapon gives out (engine.js wear)
    case 'rank': return [{ dur: 600, start: () => { const a = S.actor(e.uid), u = B.units[e.uid]; S.popup(a, `${e.kind} ${e.rank}`, 'Y', 1200); S.sfx.play('stat-up', { pan: S.pan(a) }); S.hooks.note && S.hooks.note(`${u.name || E.CLASSES[u.cls].name}: ${e.kind} rank ${e.rank}`, 1600); } }]; // a new weapon rank
    case 'break': return [{ dur: 420, start: () => { const a = S.actor(e.uid); S.sfx.play('hit-blunt', { pan: S.pan(a), pitch: 1.5 }); S.popup(a, e.next ? 'broke!' : 'unarmed!', 'R', 1200); } }];
    // the Boathook: the bearer steps back and the hook drags the foe after it
    case 'pull': return [{ dur: 160, start: () => { S.sfx.play('hit-blunt', { pan: S.pan(S.actor(e.dst)) }); S.popup(S.actor(e.dst), 'hooked!', 'Y', 800); } },
      ...walk(S, S.actor(e.src), [e.step], true), ...walk(S, S.actor(e.dst), [e.to], true)];
    // the Lamplighter's Lantern shows something hidden (engine.js lampReveal)
    case 'lamp': return opts.replay ? [] : [{ dur: 420, start: () => { const a = S.actor(e.uid); const [x, y] = S.chest(a); S.lights.flash(x, y - 6, 26, 'F', 900); S.popup(a, 'the lantern shows', 'F', 1100); S.sfx.play('coin'); S.hooks.note && S.hooks.note(`The lantern shows something: ${(e.title || 'something').toLowerCase()}.`, 2000); } }];
    case 'breach': return [{ dur: 260, start: () => S.popup(S.actor(e.uid), `breach: ${e.left} more`, 'Y', 900) }];
    case 'fire': return opts.replay ? [] : [{ dur: e.note ? 900 : 350, start: () => { S.sfx.play('hit-ember'); if (e.note) { S.cam.shake(0.3); S.hooks.note && S.hooks.note(e.note, 2400); } } }]; // the Hollowwood burning (engine.js burn)
    case 'shift': return [{ dur: 600, start: () => { S.cam.shake(0.5); S.sfx.play('hit-blunt', { big: true }); if (e.note) S.hooks.note && S.hooks.note(e.note, 2200); } }];
    case 'equip': return [{ dur: 120, start: () => S.sfx.play('draw', { pan: S.pan(S.actor(e.uid)) }) }];
    case 'visit': return opts.replay ? [] : [{ dur: 0, start: () => S.hooks.visit && S.hooks.visit(e) }];
    case 'talk': return opts.replay ? [] : [{ dur: 0, start: () => S.hooks.talk && S.hooks.talk(e) }];
    case 'income': return e.side === 'blue' && e.amt ? [{ dur: 0, start: () => { S.hooks.note && S.hooks.note(`+${e.amt} gold  (${e.villages} villages)`, 1400); S.sfx.play('coin'); } }] : [];
    default: return [];
  }
}

// ------------------------------------------------------------------ walking
function walk(S, a, path, fast) {
  if (!path.length) return [];
  const per = fast ? 70 : 100, mounted = MOUNTED.has(a.u.cls), heavy = HEAVY.has(a.u.cls);
  const steps = [];
  let from = [a.x, a.y];
  path.forEach(([tx, ty], i) => {
    const p0 = from, p1 = [tx * S.T, ty * S.T]; from = p1;
    steps.push({ dur: per, start: () => {
      a.walk = 1;
      if (p1[0] !== p0[0]) a.face = Math.sign(p1[0] - p0[0]);
      const ground = S.terrainUnder(a), [x, y] = S.feet(a), r = S.rand(10 + i);
      const water = ground === '~' || ground === 's';
      S.sfx.play(water ? 'step-water' : mounted ? 'step-hoof' : ground === '=' ? 'step-wood' : 'step', { pan: S.pan(a), pitch: i % 2 ? 1.1 : 0.92 });
      if (water) S.fx.burst(x, y - 1, 'splash', r, { n: 3, power: 0.6 });
      else if (i % 2 === 0 || heavy || mounted) S.fx.burst(x - Math.sign(p1[0] - p0[0]) * 3, y - 1, 'dust', r, { n: heavy || mounted ? 3 : 1, power: 0.5 });
    }, tick: (k) => {
      const m = ease.inOutSine(k) * 0.35 + k * 0.65; // a step, not a slide: a little ease into and out of each tile
      a.x = lerp(p0[0], p1[0], m); a.y = lerp(p0[1], p1[1], m);
      a.lift = (heavy ? 0.6 : mounted ? 1.4 : 1.2) * ease.arc(k); // a hop on each step
      a.sy = 1 + 0.03 * ease.arc(k); a.sx = 1 - 0.03 * ease.arc(k);
    }, end: () => { a.x = p1[0]; a.y = p1[1]; a.lift = 0; a.sx = a.sy = 1; } });
  });
  // the stop: weight settles on to the feet
  steps.push({ dur: fast ? 60 : 110, tick: (k) => { a.sy = 1 - 0.07 * ease.arc(k); a.sx = 1 + 0.06 * ease.arc(k); }, end: () => { a.walk = 0; a.sx = a.sy = 1; } });
  return steps;
}

// ------------------------------------------------------------------ the blow
const FAMILY = { sword: 'blade', lance: 'pierce', axe: 'blunt', bow: 'pierce' };
function strike(S, e) {
  const a = S.actor(e.src), d = S.actor(e.dst), r = S.rand(20);
  const from = e.from || [Math.round(a.x / S.T), Math.round(a.y / S.T)], to = e.to || [Math.round(d.x / S.T), Math.round(d.y / S.T)];
  const dist = Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1]);
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1, v = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  const turn = () => { if (v[0]) { a.face = Math.sign(v[0]); d.face = -Math.sign(v[0]); } };
  const steps = e.magic || e.kind === 'tome' ? spell(S, e, a, d, v, r, turn) : e.kind === 'bow' || dist > 1 ? volley(S, e, a, d, v, r, turn, dist) : melee(S, e, a, d, v, r, turn);
  // the exchange in the light: the field dims round the two of them from the wind-up, and comes back after
  const first = steps[0], s0 = first.start;
  first.start = () => { S.spotlight([a.id, d.id]); if (s0) s0(); };
  // a crit's punch-in eases back out before the counter; a killing blow's holds through the fall (Stage.play ends it)
  return [...steps, { dur: 0, start: () => { if (!(e.hit && e.hp <= 0)) S.punch(0, 0, 1); } }];
}

// Each weapon family has its own rhythm (the director's combat targets, Dec 16): the sword is quick and precise, the lance
// draws back and reaches, the axe rises, hangs and comes down. They differ in timing and weight more than in distance: no
// lunge goes more than halfway into the other's tile, so the two figures never overlap.
const MELEE = {
  sword: { wind: 150, back: 2, blow: 70, reach: 6, rec: 190, lift: 0, pitch: 1.1 },
  lance: { wind: 230, back: 4.5, blow: 95, reach: 8, rec: 230, lift: 0, pitch: 1.25 },
  axe: { wind: 340, back: 2, blow: 110, reach: 6, rec: 270, lift: 4, pitch: 0.7 },
};
function melee(S, e, a, d, v, r, turn) {
  const F = MELEE[e.kind] || MELEE.sword, heavy = e.kind === 'axe', lance = e.kind === 'lance', blow = e.crit ? Math.round(F.blow * 0.75) : F.blow;
  // a miss is drawn grey: the stroke goes through air (the targets: "a clear absence of impact")
  const trail = !e.hit ? ['l', 'L', 'I'] : e.crit ? ['W', 'F', 'Y'] : ['W', 'w', 'V'];
  return [
    ...(e.crit ? [critTell(S, a, v)] : []),
    // anticipation: the weight goes back (the axe also rises, and hangs at the top)
    { dur: F.wind, start: () => { turn(); S.cam.focus(...S.chest(d)); if (heavy || lance) S.sfx.play('draw', { pan: S.pan(a), pitch: heavy ? 0.75 : 1.2 }); },
      tick: (k) => { const q = ease.outCubic(Math.min(1, k * (heavy ? 1.5 : 1))); a.ox = -v[0] * F.back * q; a.oy = -v[1] * F.back * q; a.sy = 1 - 0.08 * q; a.sx = 1 + 0.07 * q; a.lift = F.lift * q; } },
    // the blow: fast, stretched along the line of it
    { dur: blow, start: () => {
      S.sfx.play('swing-' + (MELEE[e.kind] ? e.kind : 'sword'), { pan: S.pan(a), pitch: e.crit ? 1.08 : 1, big: e.crit });
      const [cx, cy] = S.chest(d), ang = Math.atan2(v[1], v[0]);
      if (lance) { // the point, and the reach behind it
        S.fx.streak(cx - v[0] * 22, cy - v[1] * 22, cx + v[0] * 5, cy + v[1] * 5, { dur: 170, c: e.hit ? ['W', 'w', 'U'] : trail });
        S.fx.streak(cx - v[0] * 14 + v[1], cy - v[1] * 14 - Math.abs(v[0]), cx + v[0] * 2 + v[1], cy + v[1] * 2 - Math.abs(v[0]), { dur: 120, c: e.hit ? ['U', 'T'] : trail.slice(1) });
      } else if (heavy) S.fx.swing(cx - v[0] * 4, cy - v[1] * 4 - 4, -Math.PI / 2 - (v[0] || 1) * 0.6, ang + (v[0] || 1) * 0.5, 11, { dur: e.crit ? 300 : 250, c: trail }); // overhead, down through
      else S.fx.swing(cx - v[0] * 6, cy - v[1] * 6 - 2, ang - 1.4, ang + 1.1, 8, { dur: e.crit ? 260 : 190, c: trail });
    }, tick: (k) => { const q = ease.outCubic(k); a.ox = lerp(-v[0] * F.back, v[0] * F.reach, q); a.oy = lerp(-v[1] * F.back, v[1] * F.reach, q); a.sx = 1 + 0.1 * q * Math.abs(v[0]); a.sy = 1 - 0.06 * q; a.lift = F.lift * (1 - ease.inCubic(k)); } },
    impact(S, e, a, d, v, r, FAMILY[e.kind] || 'blunt'),
    // recovery: back to the tile, unhurried
    { dur: e.hit ? F.rec : F.rec - 30, tick: (k) => { const q = ease.inOutSine(k); a.ox = v[0] * F.reach * (1 - q); a.oy = v[1] * F.reach * (1 - q); a.sx = 1 + 0.1 * Math.abs(v[0]) * (1 - q); a.sy = 1 - 0.06 * (1 - q); },
      end: () => { a.rest(); } },
  ];
}

/** a critical's tell: before the blow, the attacker gathers. A glint, a breath held, then the strike comes faster */
function critTell(S, a, v) {
  return { dur: 300, start: () => {
    const [x, y] = S.chest(a); S.sfx.play('crit-tell', { pan: S.pan(a) });
    S.fx.ring(x, y, { r0: 13, r1: 2, dur: 280, c: ['F', 'W'] }); S.lights.flash(x, y - 4, 16, 'F', 320);
  }, tick: (k) => { const q = ease.outCubic(k); a.ox = -v[0] * 1.5 * q; a.oy = -v[1] * 1.5 * q; a.sy = 1 - 0.1 * q; a.sx = 1 + 0.08 * q; a.flash = k > 0.55 && k < 0.75 ? 40 : 0; } };
}

function volley(S, e, a, d, v, r, turn, dist) {
  const bow = e.kind === 'bow', shot = bow ? 'arrow' : e.kind === 'axe' ? 'axe' : 'javelin';
  const flight = 90 + dist * (bow ? 55 : 80);
  return [
    ...(e.crit ? [critTell(S, a, v)] : []),
    { dur: bow ? 320 : 240, start: () => { turn(); S.cam.focus(...S.chest(d)); S.sfx.play(bow ? 'draw' : 'swing', { pan: S.pan(a), pitch: 0.8 }); },
      tick: (k) => { const q = ease.outCubic(k); a.ox = -v[0] * 1.5 * q; a.oy = -v[1] * 1.5 * q; a.sx = 1 - 0.04 * q; } },
    { dur: flight, start: () => {
      S.sfx.play(bow ? 'twang' : 'throw', { pan: S.pan(a) }); if (bow) S.sfx.play('fly-arrow', { pan: (S.pan(a) + S.pan(d)) / 2 });
      const [ax, ay] = S.chest(a), [bx, by] = S.chest(d);
      S.fx.shoot({ kind: shot, ax: ax + v[0] * 5, ay, bx, by, dur: flight * (e.hit ? 1 : 1.5), arc: bow ? 4 + dist * 2 : 8 + dist * 3, r, past: e.hit ? 0 : 0.5 });
    }, tick: (k) => { const q = ease.outCubic(Math.min(1, k * 3)); a.ox = lerp(-v[0] * 1.5, v[0] * 1, q); a.oy = lerp(-v[1] * 1.5, 0, q); a.sx = 1; } },
    impact(S, e, a, d, v, r, bow ? 'arrow' : 'pierce'),
    { dur: 200, tick: (k) => { a.ox = v[0] * (1 - k); }, end: () => a.rest() },
  ];
}

const ELEM = {
  ember: { shot: 'ember', emit: 'ember', light: 'E', burst: 'ember', sound: 'hit-ember' },
  gale: { shot: 'gale', emit: 'gale', light: 'U', burst: 'gale', sound: 'hit-gale' },
  thunder: { shot: null, emit: null, light: 'b', burst: 'bolt', sound: 'hit-thunder' },
};
function spell(S, e, a, d, v, r, turn) {
  const el = ELEM[e.elem] || { shot: 'violet', emit: 'violet', light: 'a', burst: 'violet', sound: 'hit-gale' };
  const [ax, ay] = S.chest(a), [bx, by] = S.chest(d), flight = 200 + Math.hypot(bx - ax, by - ay) * 2.2;
  const cast = { dur: 420, start: () => {
    turn(); S.cam.focus(bx, by); S.sfx.play(e.elem === 'ember' ? 'ignite' : 'cast', { pan: S.pan(a), pitch: e.elem === 'thunder' ? 0.8 : 1 });
    S.lights.flash(ax, ay - 2, 14, el.light, 520, () => S.chest(a));
    S.fx.ring(ax, ay + 8, { r0: 10, r1: 3, dur: 400, c: [el.light === 'b' ? 'b' : el.light, 'w'] }); // power drawn in
  }, tick: (k) => { a.lift = 2.5 * ease.outCubic(k); if (Math.floor(k * 8) % 2 && k > 0.4) S.fx.burst(ax + r.range(-6, 6), ay + 6, el.burst, r, { n: 1, dir: [0, -1], spread: 0.4, power: 0.4 }); } };
  const travel = el.shot ? { dur: flight, start: () => {
    S.sfx.play('fly-ember', { pan: S.pan(a) });
    const s = S.fx.shoot({ kind: el.shot, ax: ax + v[0] * 4, ay: ay - 2, bx, by: by - 1, dur: flight * (e.hit ? 1 : 1.4), arc: 3, r, emit: el.emit, past: e.hit ? 0 : 0.4 });
    S.lights.flash(ax, ay, 12, el.light, flight * (e.hit ? 1 : 1.4), () => [s.x, s.y]);
  } } : { dur: 140, start: () => { S.fx.thunder(bx, by, r); S.lights.flash(bx, by - 30, 70, 'w', 160); S.cam.shake(0.3, [0, 1]); } };
  return [...(e.crit ? [critTell(S, a, v)] : []), cast, travel, impact(S, e, a, d, v, r, e.elem || 'violet', el), { dur: 260, tick: (k) => { a.lift = 2.5 * (1 - ease.inOutSine(k)); }, end: () => a.rest() }];
}

/** The moment of contact, as one step: everything lands at once, then holds. */
function impact(S, e, a, d, v, r, family, el = null) {
  return { dur: e.hit ? (e.crit ? 260 : 170) : 150, start: () => {
    const [x, y] = S.chest(d), pan = S.pan(d);
    if (e.hit) {
      const was = d.hp, lethal = e.hp <= 0;
      d.hp = Math.max(0, e.hp); d.flash = e.crit || lethal ? 170 : 100;
      S.drain(d, was, d.hp);
      // the freeze on contact: longer the harder it lands, longest for a crit or the last blow
      S.dir.hitstop(e.crit ? 190 : lethal ? 160 : e.dmg >= 8 ? 110 : 75);
      S.cam.shake(Math.min(0.9, ((e.crit ? 0.6 : lethal ? 0.4 : 0.22) + e.dmg * 0.03) * (family === 'blunt' ? 1.25 : 1)), v);
      if (e.crit || lethal) S.punch((S.chest(a)[0] + x) / 2, (S.chest(a)[1] + y) / 2, e.crit ? 1.45 : 1.25); // the camera leans in, a little (no more: the director, Dec 16)
      if (el || e.crit) S.lights.flash(x, y, e.crit ? 20 : 14, el ? el.light : 'F', e.crit ? 220 : 150); // light only where something gives it off
      const spray = [v[0] * 0.8, v[1] * 0.8 - 0.4];
      if (family === 'blade') { S.fx.burst(x, y, 'spark', r, { dir: spray, spread: 1.6, n: e.crit ? 14 : 7 }); }
      else if (family === 'pierce' || family === 'arrow') { S.fx.burst(x, y, 'spark', r, { dir: spray, spread: 0.9, n: e.crit ? 9 : 4 }); S.fx.burst(x, y + 2, 'chip', r, { dir: spray, spread: 1.2, n: 3 }); }
      else if (family === 'blunt') { S.fx.burst(x, y, 'chip', r, { dir: spray, spread: 1.8, n: e.crit ? 10 : 6 }); S.fx.burst(x, y + 9, 'dust', r, { n: 5, w: 4 }); S.fx.ring(x, y + 9, { r0: 2, r1: 10 }); }
      else if (el) { S.fx.burst(x, y, el.burst, r, { n: e.crit ? 24 : 14, power: 1.2 }); S.fx.ring(x, y, { r0: 2, r1: e.crit ? 16 : 11, c: [el.light, 'w'] }); }
      if (e.crit) S.fx.ring(x, y, { r0: 3, r1: 18, dur: 300, c: ['W', 'F', 'Y'] });
      S.sfx.play(el ? el.sound : 'hit-' + family, { pan, big: e.crit, pitch: 0.9 + r() * 0.2 }); // a little different every time: the thousandth blow is not the first one's copy
      if (e.crit) S.sfx.play('crit', { pan });
      S.popup(d, e.crit ? `${e.dmg}!` : `${e.dmg}`, e.crit ? 'F' : 'w', e.crit ? 1100 : 900, e.crit, 2); // the number, big
      // recoil, beside the sequence: pushed back along the blow, then home
      const kick = e.crit ? 5 : 3;
      S.dir.tween(e.crit ? 380 : 280, (k) => { const q = 1 - ease.outCubic(k); d.ox = v[0] * kick * q * (k < 0.15 ? k / 0.15 : 1); d.oy = v[1] * kick * q * (k < 0.15 ? k / 0.15 : 1); d.sx = 1 - 0.08 * q; d.sy = 1 + 0.04 * q; }, () => { d.ox = d.oy = 0; d.sx = d.sy = 1; });
    } else {
      // a dodge: a hop to the side of the blow
      const side = [-v[1] || 0, v[0] || 0], s = r.sign();
      S.sfx.play('miss', { pan });
      S.popup(d, 'miss', 'm', 700);
      S.dir.tween(300, (k) => { const q = ease.arc(k); d.ox = side[0] * s * 4 * q - v[0] * 2 * q; d.oy = side[1] * s * 3 * q; d.lift = 2.5 * q; }, () => { d.ox = d.oy = 0; d.lift = 0; });
    }
  } };
}

// ------------------------------------------------------------------ falling, mending, arriving
function die(S, a) {
  return [{ dur: 720, start: () => { a.flash = 120; S.sfx.play('die', { pan: S.pan(a) }); S.dir.hitstop(90); },
    tick: (k) => {
      const q = ease.inCubic(Math.max(0, (k - 0.25) / 0.75));
      a.sy = 1 - 0.55 * q; a.sx = 1 + 0.2 * q; a.fade = q; a.ox = Math.round(Math.sin(k * 40) * (1 - k) * 1.2) * (k < 0.25 ? 1 : 0);
    },
    end: () => { a.fade = 1; a.rest(); const [x, y] = S.feet(a); S.fx.burst(x, y - 2, 'dust', S.rand(30), { n: 8, w: 5 }); } }];
}

/** a boss falls with ceremony: the world stops, the light breaks, the name is said (the tenth pass: a fall worth celebrating) */
function bossFalls(S, a, u) {
  return [{ dur: 1500, start: () => {
    a.flash = 200; S.dir.hitstop(320); S.cam.shake(0.8);
    const [x, y] = S.feet(a);
    S.lights.flash(x, y - 10, 60, 'F', 1400);
    for (let i = 0; i < 3; i++) S.fx.burst(x, y - 4 - i * 6, 'gold', S.rand(70 + i), { n: 14, power: 1.6 });
    S.sfx.play('die', { pan: S.pan(a) }); S.sfx.play('seize', { pan: S.pan(a) });
    S.hooks.note && S.hooks.note(`${(u.name || 'Their captain')} falls!`, 2200);
  }, tick: (k) => {
    const q = ease.inCubic(Math.max(0, (k - 0.35) / 0.65));
    a.sy = 1 - 0.55 * q; a.sx = 1 + 0.2 * q; a.fade = q; a.ox = k < 0.35 ? Math.round(Math.sin(k * 60) * 2) : 0;
  }, end: () => { a.fade = 1; a.rest(); const [x, y] = S.feet(a); S.fx.burst(x, y - 2, 'dust', S.rand(31), { n: 14, w: 6 }); } }];
}

/** Promotion: a transformation in three beats. The old figure gathers the light (it rises off the ground, gold drawn in
 *  round it); at the top it goes white and becomes the new one; the new figure comes down, the light breaks outward, and
 *  the class is named. About two and a half seconds: rare enough to be an occasion. */
function promote(S, e, u) {
  const a = S.actor(e.uid), r = S.rand(2), name = E.CLASSES[u.cls].name;
  return [
    { dur: 900, start: () => { a.as = e.from || null; S.spotlight([a.id]); const [x, y] = S.feet(a); S.sfx.play('cast', { pan: S.pan(a), pitch: 0.7 }); S.lights.flash(x, y - 10, 34, 'F', 1000, () => { const [fx, fy] = S.feet(a); return [fx, fy - 10]; }); },
      tick: (k) => { const [x, y] = S.feet(a); a.lift = 5 * ease.inOutSine(k);
        if (Math.floor(k * 18) !== Math.floor((k - 0.02) * 18)) { S.fx.ring(x, y - 10, { r0: 16 - k * 6, r1: 3, dur: 260, c: ['F', 'Y'] }); S.fx.burst(x + r.range(-9, 9), y + 2, 'gold', r, { n: 1, dir: [0, -1], spread: 0.3, power: 1.2 }); }
        a.flash = k > 0.7 && Math.floor(k * 20) % 2 ? 60 : 0; } },
    { dur: 260, start: () => { a.flash = 260; a.as = null; const [x, y] = S.feet(a); S.lights.flash(x, y - 12, 60, 'W', 500); S.fx.ring(x, y - 10, { r0: 3, r1: 24, dur: 420, c: ['W', 'F', 'Y'] }); S.sfx.play('promote', { pan: S.pan(a) }); S.dir.hitstop(120); } },
    { dur: 900, start: () => { const [x, y] = S.feet(a); for (let i = 0; i < 4; i++) S.fx.burst(x, y - 4 - i * 7, 'gold', r, { n: 8, power: 1.5 }); S.popup(a, name.toLowerCase(), 'Y', 1600, true); S.hooks.note && S.hooks.note(`${u.name || ''} becomes a ${name}`, 1800); },
      tick: (k) => { a.lift = 5 * (1 - ease.outBounce(Math.min(1, k * 1.6))); a.sy = k > 0.3 && k < 0.42 ? 0.9 : 1; a.sx = k > 0.3 && k < 0.42 ? 1.08 : 1; },
      end: () => { a.lift = 0; a.sx = a.sy = 1; const [x, y] = S.feet(a); S.fx.burst(x, y - 1, 'dust', S.rand(3), { n: 8, w: 6 }); } },
    { dur: 0, start: () => { a.as = null; } },
  ];
}

function heal(S, e) {
  const d = S.actor(e.dst), a = e.src != null ? S.actor(e.src) : null;
  const steps = [];
  if (a) steps.push({ dur: 300, start: () => { S.sfx.play('cast', { pan: S.pan(a), pitch: 1.5 }); const [x, y] = S.chest(a); S.lights.flash(x, y - 6, 12, 'H', 500); }, tick: (k) => { a.lift = 2 * ease.arc(k); }, end: () => { a.lift = 0; } });
  steps.push({ dur: 560, start: () => {
    const [x, y] = S.feet(d), r = S.rand(40);
    S.fx.burst(x, y - 2, 'heal', r, { n: 14, dir: [0, -1], spread: 0.8, w: 5 });
    S.lights.flash(x, y - 8, 18, 'H', 700);
    S.sfx.play('heal', { pan: S.pan(d) });
    d.hp = e.hp; S.popup(d, `+${e.amt}`, 'H');
  } });
  return steps;
}

function item(S, e) {
  const u = S.actor(e.uid);
  return [{ dur: 520, start: () => {
    const [x, y] = S.feet(u), r = S.rand(50);
    u.hp = e.hp;
    if (e.amt) { S.fx.burst(x, y - 2, 'heal', r, { n: 10, dir: [0, -1], spread: 0.8, w: 4 }); S.sfx.play('heal', { pan: S.pan(u) }); }
    else { S.fx.burst(x, y - 10, 'gold', r, { n: 8 }); S.sfx.play('coin', { pan: S.pan(u) }); }
    if (e.torch || e.flare) S.lights.flash(x, y - 8, e.flare ? 48 : 30, 'F', 1600);
    S.popup(u, e.amt ? `+${e.amt}` : E.itemInfo(e.item).name, 'H');
  } }];
}

function arrive(S, e) {
  const fresh = !S.actors.has(e.uid), u = S.B.units[e.uid], a = S.actor(e.uid);
  if (fresh) a.hidden = true; // not on the screen until its entrance
  return [{ dur: 460, start: () => {
    a.x = u.x * S.T; a.y = u.y * S.T; a.hp = u.hp; a.fade = 1; a.lift = 16; a.hidden = false;
    if (e.note) S.hooks.note && S.hooks.note(e.note, 2200);
    if (e.type === 'recruit' && u.side === 'blue') S.popup(a, `-${e.cost}`, 'Y', 900);
    if (e.note || u.side === 'blue') S.hooks.cursor && S.hooks.cursor(u);
  }, tick: (k) => { a.fade = 1 - Math.min(1, k * 2.5); a.lift = 16 * (1 - ease.outBounce(k)); a.sy = k > 0.35 && k < 0.6 ? 0.9 : 1; },
  end: () => { a.fade = 0; a.lift = 0; a.sy = 1; const [x, y] = S.feet(a); S.fx.burst(x, y - 1, 'dust', S.rand(60), { n: 6, w: 4 }); S.sfx.play('arrive', { pan: S.pan(a) }); S.cam.shake(0.12); } },
  ...(e.note ? [{ dur: 900 }] : [])];
}
