// Milestone 1, the RPG foundations (docs/DESIGN_BIBLE.md, 3, 4 and 9; docs/DIRECTION.md): luck, build and weapon weight;
// weapon ranks earned by use; iron, steel, silver, keen and quick weapons; two promotions for every base class; two level
// tracks of 20; growth rates of the person as well as the class; stat caps; and all of it kept in the save.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const P = await import('../progress.js');

const duel = (blue, red = { cls: 'warden' }, scenario = {}) => {
  const B = E.newBattle({ map: 'ford', seed: 3, rules: { hitRoll: 'fixed', triangle: false }, blue: [blue], red: [red], scenario });
  const a = B.units.find((u) => u.side === 'blue'), d = B.units.find((u) => u.side === 'red');
  [d.x, d.y] = [a.x + 1, a.y];
  return { B, a, d };
};

test('luck: half to hit, all of it to avoid, and it turns aside criticals', () => {
  const { B, a, d } = duel({ cls: 'duelist', items: ['sword'] }, { cls: 'duelist', items: ['sword'] });
  const s0 = E.strikeStats(B, a, d, '.');
  a.lck += 10; const s1 = E.strikeStats(B, a, d, '.');
  assert.equal(s1.hit - s0.hit, 5);
  d.lck += 10; const s2 = E.strikeStats(B, a, d, '.');
  assert.equal(s1.hit - s2.hit, 10);
  assert.equal(s1.crit - s2.crit, Math.min(10, s1.crit));
});

test('weight: a weapon heavier than its bearer\'s build slows them, and can cost the second blow', () => {
  const light = duel({ cls: 'duelist', items: ['sword'] }, { cls: 'warden' });
  const heavy = duel({ cls: 'duelist', items: ['steelsword'], wexp: { sword: E.RANKS.D } }, { cls: 'warden' });
  assert.equal(E.speedOf(light.a), light.a.spd); // an iron sword is within a duelist's build
  assert.equal(E.speedOf(heavy.a), heavy.a.spd - (E.WEAPONS.steelsword.wt - heavy.a.con));
  heavy.d.spd = heavy.a.spd - 4; light.d.spd = light.a.spd - 4;
  assert.equal(E.forecast(light.B, light.a, light.a.x, light.a.y, light.d).A.n, 2);
  assert.equal(E.forecast(heavy.B, heavy.a, heavy.a.x, heavy.a.y, heavy.d).A.n, 1);
  assert.ok(E.CLASSES.warden.con >= E.WEAPONS.steellance.wt, 'a warden carries a steel lance without slowing');
});

test('a quick weapon strikes twice for every blow', () => {
  const { B, a, d } = duel({ cls: 'duelist', items: ['quicksword'], boost: { hp: 40 } }, { cls: 'warden', boost: { hp: 80 } });
  d.spd = a.spd; a.skl = 60;
  const f = E.forecast(B, a, a.x, a.y, d), ev = E.exchange(B, a, d, f);
  assert.equal(ev.filter((e) => e.type === 'strike' && e.src === a.id).length, 2);
});

test('the bible\'s weapon table: iron, steel, silver, keen and quick, each with its rank, weight and uses', () => {
  for (const [id, mt, hit, uses, rank] of [['sword', 5, 90, 46, 'E'], ['steelsword', 8, 75, 30, 'D'], ['killing', 9, 80, 20, 'C'], ['silver', 13, 80, 20, 'A'], ['lance', 7, 80, 45, 'E'], ['javelin', 6, 65, 20, 'E'], ['horseslayer', 8, 70, 16, 'D'], ['axe', 8, 75, 45, 'E'], ['handaxe', 7, 60, 20, 'E'], ['hammer', 10, 60, 20, 'D'], ['bow', 6, 85, 45, 'E'], ['longbow', 5, 65, 20, 'D'], ['tome', 5, 90, 40, 'E'], ['thunder', 8, 80, 30, 'D']]) {
    const w = E.WEAPONS[id]; assert.deepEqual([w.mt, w.hit, w.uses, w.rank], [mt, hit, uses, rank], id);
  }
  for (const [id, w] of Object.entries(E.WEAPONS)) if (id !== 'bare') { assert.ok(E.RANKS[w.rank] != null, `${id} has a rank`); if (!w.heal) assert.ok(w.wt != null, `${id} has a weight`); }
  for (const k of ['sword', 'lance', 'axe', 'bow']) assert.ok(Object.values(E.WEAPONS).filter((w) => w.kind === k && !w.eff).length >= 5, `${k}: iron, steel, silver, keen, quick`);
  assert.deepEqual(E.WEAPONS.longbow.rng, [2, 3]);
});

test('weapon ranks: the company wields only what its rank allows; the enemy carries what it is given', () => {
  const { a, d } = duel({ cls: 'duelist', name: 'A', items: ['silver', 'sword'], wexp: { sword: 0 } }, { cls: 'duelist', items: ['silver'] });
  assert.equal(E.weaponOf(a).name, 'Iron Sword'); // the silver sword is in the pack, out of reach
  assert.deepEqual(E.weaponSlots(a), [1]);
  assert.equal(E.weaponOf(d).name, 'Silver Sword'); // a foe keeps no ranks
  a.wexp.sword = E.RANKS.A; assert.deepEqual(E.weaponSlots(a), [0, 1]);
  assert.equal(E.rankOf(a, 'sword'), 'A'); assert.equal(E.rankOf(a, 'lance'), null);
});

test('weapon ranks rise with blows that land, and say so', () => {
  const { B, a, d } = duel({ cls: 'duelist', name: 'A', items: ['sword'], wexp: { sword: E.RANKS.D - E.WEXP.hit }, boost: { skl: 40, hp: 40 } }, { cls: 'warden', boost: { hp: 80 } }, { levels: true });
  const ev = E.exchange(B, a, d, E.forecast(B, a, a.x, a.y, d));
  assert.equal(a.wexp.sword, E.RANKS.D);
  assert.ok(ev.some((e) => e.type === 'rank' && e.kind === 'sword' && e.rank === 'D'));
});

test('a story unit first takes the field ranked for what it was issued, and keeps its ranks after', () => {
  const B = E.newBattle({ map: 'ford', seed: 1, blue: [{ cls: 'arcanist', name: 'Ser', level: 10, items: ['thunder', 'tome'] }], red: ['reaver'], scenario: { levels: true } });
  const u = B.units[0];
  assert.ok(u.wexp.tome >= E.RANKS.D);
  assert.equal(E.weaponOf(u).name, 'Thunder Tome');
  const save = { roster: {}, packs: [] };
  P.keep(save, B, [{ name: 'Ser', cls: 'arcanist' }]);
  assert.deepEqual(save.roster.Ser.wexp, u.wexp);
  const sp = P.fielded({ name: 'Ser', cls: 'arcanist', items: ['thunder', 'tome', 'stormcall'] }, save.roster.Ser, save);
  assert.ok(sp.wexp.tome >= E.RANKS.A, 'a weapon the story hands someone is one they can lift');
});

test('every base class has two promotions with different jobs, and each promoted class names its feat', () => {
  for (const c of E.CLASS_IDS) {
    const [a, b] = E.PROMOTIONS[c];
    assert.ok(a && b && a !== b, c);
    for (const p of [a, b]) { assert.equal(E.baseClass(p), c); assert.ok(E.CLASSES[p].tier && E.CLASSES[p].feat, p); assert.ok(E.WIELD[p].includes(E.WEAPONS[E.CLASSES[c].w].kind), `${p} keeps ${c}'s weapon`); }
    const [A, Bc] = [E.CLASSES[a], E.CLASSES[b]];
    assert.ok(A.move !== Bc.move || A.mov !== Bc.mov || E.WIELD[a].join() !== E.WIELD[b].join() || !!A.reach !== !!Bc.reach || !!A.healRange !== !!Bc.healRange || !!A.banner !== !!Bc.banner || A.crit !== Bc.crit, `${a} and ${b} differ in what they do`);
  }
  assert.ok(Object.keys(E.CLASSES).filter((c) => !E.CLASSES[c].npc).length >= 22);
});

test('a banneret\'s allies strike and dodge better beside her', () => {
  const B = E.newBattle({ map: 'ford', seed: 1, rules: { triangle: false }, blue: [{ cls: 'duelist', items: ['sword'] }, { cls: 'banneret', items: ['lance'] }], red: [{ cls: 'reaver' }] });
  const [m, b, r] = B.units; [m.x, m.y, b.x, b.y, r.x, r.y] = [5, 5, 5, 6, 6, 5]; m.skl = 0; r.spd = 10;
  const near = E.strikeStats(B, m, r, '.'); b.x = 1; b.y = 1;
  const far = E.strikeStats(B, m, r, '.');
  assert.equal(near.hit - far.hit, E.CLASSES.banneret.banner);
});

test('two level tracks: an unpromoted unit stops at 20; promotion starts it again at 1 and its experience comes slower', () => {
  const B = E.newBattle({ map: 'ford', seed: 1, blue: [{ cls: 'duelist', name: 'A', level: 20 }], red: ['reaver'], scenario: { levels: true, promoteAt: Infinity } });
  const u = B.units[0];
  assert.deepEqual(E.gainXp(B, u, 500), []);
  const ev = E.promote(u, 'marcher');
  assert.equal(ev.to, 'marcher'); assert.equal(ev.at, 20); assert.equal(u.level, 1);
  assert.ok(E.WIELD[u.cls].includes('bow') && u.wexp.bow === 0, 'a new kind of weapon starts at rank E');
  assert.ok(E.xpFor(u, { level: 15, cls: 'reaver' }, 5, true) < E.xpFor({ level: 15, cls: 'duelist' }, { level: 15, cls: 'reaver' }, 5, true));
  assert.equal(E.gainXp(B, u, 100).filter((e) => e.type === 'level').length, 1);
  assert.equal(E.promote(u, 'blademaster'), null, 'no second rank');
});

test('the company ranks at level 10 with an insignia, chooses its branch, and starts again at level 1', () => {
  const save = { flags: {}, roster: { Wren: { level: 9, xp: 50, gains: {} } }, packs: [{ id: 'insignia' }], record: {} };
  assert.equal(P.PROMOTE_LEVEL, 10);
  assert.ok(!P.canPromote(save, 'Wren', 'duelist').ok);
  save.roster.Wren.level = 10;
  assert.deepEqual(P.ranksFor(save, 'Wren', 'duelist'), ['blademaster', 'marcher']);
  assert.equal(P.promote(save, 'Wren', 'duelist', [{ id: 'sword', uses: 40 }], 'marcher'), 'marcher');
  assert.deepEqual([save.roster.Wren.cls, save.roster.Wren.level, save.roster.Wren.xp, save.roster.Wren.ranked], ['marcher', 1, 0, 10]);
  const sp = E.veteran({ name: 'Wren', cls: 'duelist', level: 5 }, save.roster.Wren);
  assert.equal(sp.level, 1, 'a promoted level is its own, not the chapter\'s');
});

test('growth is the person\'s as well as the class\'s, and stops at the class\'s caps', () => {
  const g = E.growthOf({ name: 'Sir Garran Vale', cls: 'rider' }), c = E.GROWTH.rider;
  assert.ok(E.STATS.every((k) => g[k] <= c[k]), 'Garran begins strong and grows little');
  assert.ok(E.growthOf({ name: 'Wren', cls: 'duelist' }).spd > E.GROWTH.duelist.spd);
  const capped = { name: 'X', cls: 'duelist', ...Object.fromEntries(E.STATS.map((k) => [k, E.capOf('duelist', k)])) };
  capped.spd = 5;
  for (let i = 0; i < 20; i++) assert.deepEqual(E.rollLevel(capped, () => 0), { spd: 1 });
  assert.ok(E.capOf('blademaster', 'spd') > E.capOf('duelist', 'spd'));
});

test('the enemy grows on the same scale: a foe of rank is on the promoted track, and worth more to fell', () => {
  const B = E.newBattle({ map: 'ford', seed: 1, blue: [{ cls: 'duelist', name: 'A', level: 10 }], red: ['reaver'], scenario: { levels: true, promoteAt: Infinity, foeLevel: E.FOE.rank + 2 } });
  const r = B.units.find((u) => u.side === 'red');
  assert.equal(r.cls, 'ravager'); assert.equal(r.level, 3); assert.equal(E.effLevel(r), 3 + E.LEVEL.tier);
});

test('a staff with uses spends one on each heal, and a stronger staff heals more', () => {
  const B = E.newBattle({ map: 'ford', seed: 1, blue: [{ cls: 'mender', name: 'M', items: ['restore', 'staff'], wexp: { staff: E.RANKS.C } }, { cls: 'reaver', name: 'R', boost: { hp: 40 } }], red: ['reaver'], scenario: { levels: true } });
  const [m, t] = B.units; [m.x, m.y, t.x, t.y] = [3, 3, 3, 4]; t.hp = 5;
  assert.equal(E.healAmount(B, m, t), Math.min(t.maxhp - t.hp, m.mag + E.WEAPONS.restore.pow));
  E.apply(B, { uid: m.id, to: m.y * B.M.w + m.x, kind: 'heal', target: t.id });
  assert.equal(m.items[0].uses, E.WEAPONS.restore.uses - 1);
  assert.equal(m.wexp.staff, E.RANKS.C + E.WEXP.heal);
});
