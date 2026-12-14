// Rescue (the GBA games' Rescue / Drop / Give / Take): carry an ally out of reach, at the cost of half speed and skill.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

/** an open field with the given units at the given tiles, blue to move */
function field(blue, red = [{ cls: 'reaver', x: 9, y: 9 }]) {
  const B = E.newBattle({ blue: blue.map((u) => u.cls), red: red.map((u) => u.cls), seed: 5 });
  const all = [...B.units.filter((u) => u.side === 'blue'), ...B.units.filter((u) => u.side === 'red')], spec = [...blue, ...red];
  all.forEach((u, k) => { u.x = spec[k].x; u.y = spec[k].y; });
  B.side = 'blue'; B.cache.clear(); B.threat = null;
  return [B, ...all];
}
const at = (B, x, y) => y * B.M.w + x;

test('rescue: aid is build for those on foot, 25 less build for riders; the heavy cannot be lifted by the light', () => {
  const [B, rider, duelist, warden] = field([{ cls: 'rider', x: 2, y: 2 }, { cls: 'duelist', x: 3, y: 2 }, { cls: 'warden', x: 2, y: 3 }]);
  assert.equal(E.aidOf(rider), 25 - rider.con);
  assert.equal(E.aidOf(duelist), duelist.con - 1);
  assert.ok(E.rescueTargets(B, rider).includes(duelist), 'a rider lifts a duelist');
  assert.ok(E.rescueTargets(B, rider).includes(warden), 'and a warden (build 13 against aid 16)');
  const [B2, d2, w2] = field([{ cls: 'duelist', x: 2, y: 2 }, { cls: 'warden', x: 3, y: 2 }]);
  assert.ok(!E.rescueTargets(B2, d2).includes(w2), 'a duelist cannot lift a warden');
});

test('rescue: the carried leave the field, the carrier is slowed, and a drop sets them down beside it, spent', () => {
  const [B, rider, duelist] = field([{ cls: 'rider', x: 2, y: 2 }, { cls: 'duelist', x: 3, y: 2 }]);
  const spd = E.speedOf(rider);
  const ev = E.apply(B, { uid: rider.id, to: at(B, 2, 2), kind: 'rescue', target: duelist.id });
  assert.ok(ev.some((e) => e.type === 'rescue'));
  assert.ok(duelist.dead && duelist.carried === rider.id && rider.carrying === duelist.id);
  assert.equal(E.unitAt(B, 3, 2), undefined, 'the tile is free');
  assert.equal(E.speedOf(rider), (rider.spd >> 1) - Math.max(0, (E.weaponOf(rider).wt || 0) - rider.con), 'half speed while carrying');
  assert.ok(E.speedOf(rider) < spd);
  rider.moved = false; // next turn
  const to = E.dropTiles(B, rider)[0];
  E.apply(B, { uid: rider.id, to: at(B, 2, 2), kind: 'drop', at: to });
  assert.ok(!duelist.dead && duelist.carried == null && rider.carrying == null);
  assert.equal(at(B, duelist.x, duelist.y), to);
  assert.ok(duelist.moved, 'set down, spent for the turn');
  assert.equal(E.speedOf(rider), spd);
});

test('rescue: give and take pass the carried between allies', () => {
  const [B, r1, r2, duelist] = field([{ cls: 'rider', x: 2, y: 2 }, { cls: 'rider', x: 2, y: 3 }, { cls: 'duelist', x: 3, y: 2 }]);
  E.apply(B, { uid: r1.id, to: at(B, 2, 2), kind: 'rescue', target: duelist.id });
  assert.ok(E.takeTargets(B, r2).includes(r1));
  E.apply(B, { uid: r2.id, to: at(B, 2, 3), kind: 'take', target: r1.id });
  assert.ok(r2.carrying === duelist.id && r1.carrying == null && duelist.carried === r2.id);
  r2.moved = false;
  assert.ok(E.giveTargets(B, r2).includes(r1));
  E.apply(B, { uid: r2.id, to: at(B, 2, 3), kind: 'give', target: r1.id });
  assert.ok(r1.carrying === duelist.id && r2.carrying == null);
});

test('rescue: a carrier who falls sets the carried down where it fell, alive', () => {
  const [B, rider, duelist, foe] = field([{ cls: 'rider', x: 5, y: 5 }, { cls: 'duelist', x: 5, y: 6 }], [{ cls: 'reaver', x: 6, y: 5 }]);
  E.apply(B, { uid: rider.id, to: at(B, 5, 5), kind: 'rescue', target: duelist.id });
  rider.hp = 1; B.side = 'red'; foe.moved = false;
  for (let k = 0; k < 20 && !rider.dead; k++) { rider.hp = 1; foe.moved = false; E.apply(B, { uid: foe.id, to: at(B, 6, 5), kind: 'attack', target: rider.id }); }
  assert.ok(rider.dead, 'the carrier fell');
  assert.ok(!duelist.dead && duelist.x === 5 && duelist.y === 5, 'the carried is set down on its tile');
});

test('rescue: when the battle ends, nobody is left carried (and so nobody is counted lost)', () => {
  const [B, rider, duelist, foe] = field([{ cls: 'rider', x: 5, y: 5 }, { cls: 'duelist', x: 5, y: 6 }], [{ cls: 'reaver', x: 6, y: 5 }]);
  E.apply(B, { uid: rider.id, to: at(B, 5, 5), kind: 'rescue', target: duelist.id });
  foe.hp = 1; rider.moved = false;
  for (let k = 0; k < 20 && !B.over; k++) { foe.hp = 1; rider.moved = false; E.apply(B, { uid: rider.id, to: at(B, 5, 5), kind: 'attack', target: foe.id }); }
  assert.equal(B.over, 'blue');
  assert.ok(!duelist.dead && duelist.carried == null && rider.carrying == null);
});

// Flying (the Fenwing line): over anything but walls, peaks and fire; no help from the ground; every bow is its bane.
test('flying: a fenwing crosses water a rider cannot, and walls stop it', () => {
  for (const [k, v] of Object.entries(E.COST.fly)) assert.equal(v, ['#', '^', 'b'].includes(k) ? Infinity : 1, `fly over ${k}`);
  assert.equal(E.COST.horse['~'], Infinity);
  const [B, f] = field([{ cls: 'fenwing', x: 2, y: 2 }]);
  assert.equal(E.CLASSES.fenwing.move, 'fly');
  assert.ok(E.reach(B, f).dist.length || E.reach(B, f).dist.size, 'it has somewhere to go');
});

test('flying: bows strike a flier at triple might, and a flier takes no cover from the ground', () => {
  const [B, a, f] = field([{ cls: 'archer', x: 2, y: 2 }], [{ cls: 'fenwing', x: 4, y: 2 }]);
  assert.ok(E.effective(a, f), 'a bow against a flier');
  const [B2, d, r] = field([{ cls: 'duelist', x: 2, y: 2 }], [{ cls: 'rider', x: 3, y: 2 }]);
  assert.ok(!E.effective(d, r));
  // the same blow against a flier in a wood and in the open: no difference
  const s = (ch) => E.strikeStats(B, a, f, ch, 2);
  assert.deepEqual(s('f'), s('.'), 'the wood gives a flier nothing');
  const [B3, a3, foot] = field([{ cls: 'archer', x: 2, y: 2 }], [{ cls: 'duelist', x: 4, y: 2 }]);
  assert.notDeepEqual(E.strikeStats(B3, a3, foot, 'f', 2), E.strikeStats(B3, a3, foot, '.', 2), 'but it shelters a soldier on foot');
});

test('flying: the Fenwing promotes to the Stormwing or the Harrier, and both still fly', () => {
  assert.deepEqual(E.PROMOTIONS.fenwing, ['stormwing', 'harrier']);
  for (const c of E.PROMOTIONS.fenwing) { assert.equal(E.CLASSES[c].move, 'fly'); assert.equal(E.baseClass(c), 'fenwing'); assert.ok(E.WIELD[c].includes('lance')); }
  assert.equal(E.aidOf({ cls: 'fenwing', con: 5 }), 15, 'a flier carries 20 less its build');
});

// Formation (the GBA games' preparations): before anyone acts on the first turn, swap the company's starting places.
test('formation: swap two of the company, or move one to a free slot, only before anyone acts', () => {
  const B = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver', 'archer'], red: ['reaver'], seed: 2 });
  const [a, b] = B.units.filter((u) => u.side === 'blue'), w = B.M.w, pa = [a.x, a.y], pb = [b.x, b.y];
  assert.ok(E.canForm(B));
  const slots = E.formSlots(B);
  assert.ok(slots.includes(pa[1] * w + pa[0]) && slots.includes(pb[1] * w + pb[0]));
  E.runCommand(B, { f: [a.id, pb[1] * w + pb[0]] });
  assert.deepEqual([a.x, a.y, b.x, b.y], [...pb, ...pa], 'swapped');
  const free = slots.find((i) => !E.unitAt(B, i % w, (i / w) | 0));
  if (free != null) { E.runCommand(B, { f: [a.id, free] }); assert.equal(a.y * w + a.x, free, 'moved to a free slot'); }
  const off = B.units.find((u) => u.side === 'red');
  assert.deepEqual(E.form(B, a.id, off.y * w + off.x), [], 'not onto a foe, nor off the slots');
  // once someone has acted, the places are fixed
  E.apply(B, { uid: b.id, to: b.y * w + b.x, kind: 'wait' });
  assert.ok(!E.canForm(B));
  const before = [a.x, a.y];
  assert.deepEqual(E.runCommand(B, { f: [a.id, slots[0]] }), []);
  assert.deepEqual([a.x, a.y], before);
});

test('formation: a battle with formation commands replays to the same state', () => {
  const play = () => {
    const B = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver', 'archer'], red: ['reaver', 'archer'], seed: 4 }), w = B.M.w;
    const [a, , c] = B.units.filter((u) => u.side === 'blue'), log = [{ f: [a.id, c.y * w + c.x] }];
    for (const cmd of log) E.runCommand(B, cmd);
    for (let k = 0; k < 40 && !B.over; k++) { const act = E.aiAction(B, B.side === 'blue' ? E.POLICIES.tactician : E.POLICIES.aggressive); E.runCommand(B, act ? { a: act } : { end: 1 }); }
    return JSON.stringify(B.units.map((u) => [u.x, u.y, u.hp, !!u.dead]));
  };
  assert.equal(play(), play());
});

/** an escort battle on an open field: a rider at (2,0), one escorted at (3,0), the exit at (0,0), a foe far off */
function escortField(carry) {
  const B = E.newBattle({ blue: ['rider'], red: ['duelist'], rules: { fog: false, turnLimit: 30 }, scenario: { promoteAt: Infinity, escort: { at: [[3, 0]], exit: [[0, 0]], carry, units: [{ name: 'Oswin' }] } } });
  const [r, foe, o] = B.units; r.x = 2; r.y = 0; foe.x = 10; foe.y = 9; o.x = 3; o.y = 0; B.side = 'blue'; B.cache.clear(); B.threat = null;
  return [B, r, o];
}
test('rescue an escort: only where the battle allows it (Exile); carried, he is alive, not fallen; carried out, he is out', () => {
  const [B0, r0, o0] = escortField(false);
  assert.ok(!E.rescueTargets(B0, r0).includes(o0), 'the Hollow Folk are not lifted');
  const [B, r, o] = escortField(true);
  assert.ok(E.rescueTargets(B, r).includes(o), 'Oswin can be');
  E.apply(B, { uid: r.id, to: at(B, 2, 0), kind: 'rescue', target: o.id });
  assert.equal(o.carried, r.id);
  E.endPhase(B);
  assert.ok(!B.over, 'a carried escort is not a fallen one');
  assert.deepEqual(E.escorted(B), { out: 0, fell: 0, left: 1, of: 1 });
  while (B.side !== 'blue' && !B.over) E.endPhase(B);
  const ev = E.apply(B, { uid: r.id, to: at(B, 0, 0), kind: 'wait' });
  assert.ok(ev.some((e) => e.type === 'escape' && e.uid === o.id), 'carried over the exit, he is out');
  assert.equal(r.carrying, null);
  assert.equal(B.over, 'blue'); assert.equal(B.reason, 'escape');
});
test('rescue an escort: if the carrier falls he is set down alive, and the battle goes on', () => {
  const [B, r, o] = escortField(true);
  E.apply(B, { uid: r.id, to: at(B, 2, 0), kind: 'rescue', target: o.id });
  r.hp = 1; r.spd = 0; r.lck = 0; const foe = B.units[1]; foe.x = 2; foe.y = 1; foe.skl = 60; B.cache.clear(); /* a hit it cannot dodge */
  B.side = 'red'; E.apply(B, { uid: foe.id, to: at(B, 2, 1), kind: 'attack', target: r.id });
  assert.ok(r.dead, 'the carrier falls');
  assert.ok(!o.dead && o.carried == null && o.x === 2 && o.y === 0, 'set down where the carrier fell');
  assert.deepEqual(E.escorted(B), { out: 0, fell: 0, left: 1, of: 1 });
});

test("the Square's roofs: only a flier crosses them, and one comes onto the ledge beside Seraphine's chains", async () => {
  const SQ = await import('../rules/sqmap.js');
  const t = (x, y) => SQ.ROWS[y][x];
  for (const m of ['foot', 'armor', 'horse']) assert.equal(E.COST[m].R, Infinity, `${m} stays off the roofs`);
  assert.equal(E.COST.fly.R, 1);
  const [sx, sy] = SQ.SERA_AT, ledge = [[sx - 1, sy], [sx + 1, sy], [sx, sy - 1], [sx, sy + 1]].filter(([x, y]) => t(x, y) === 'R');
  assert.ok(ledge.length, 'a roof tile beside her');
  // a flier from the company's deploy reaches that ledge over the roofs, by a path that never needs the square's floor
  const B = E.newBattle({ blue: ['fenwing'], red: ['duelist'], rules: { fog: false }, scenario: {} });
  B.M = { ...B.M, w: 20, h: 11, t: SQ.ROWS.join('') };
  const f = B.units[0], foe = B.units[1]; [f.x, f.y] = [3, 7]; [foe.x, foe.y] = [19, 10]; f.mov = 30; B.cache.clear();
  const i = ledge[0][1] * 20 + ledge[0][0];
  assert.ok(E.reach(B, f).tiles.includes(i));
  const d = B.units[0]; d.cls = 'duelist'; B.cache.clear();
  assert.ok(!E.reach(B, d).tiles.includes(i), 'on foot, never');
});
