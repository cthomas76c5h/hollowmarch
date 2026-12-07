// The company's arts (DIRECTION.md, the tenth pass): each of the six, once promoted, opens a tactic nobody else has.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

/** A battle on open ground: blue and red specs, then each unit put where `at` says ([x, y] per unit, blue first). */
function field(blue, red, at) {
  const B = E.newBattle({ blue, red, rules: { fog: false }, scenario: { promoteAt: Infinity } });
  B.M = { ...B.M, t: '.'.repeat(B.M.w * B.M.h) };
  B.units.forEach((u, i) => { [u.x, u.y] = at[i]; });
  B.cache.clear(); B.threat = null;
  return B;
}
const cast = (look, cls, extra = {}) => ({ cls, look, name: look, ...extra });
const idx = (B, x, y) => y * B.M.w + x;

test('only the six, only once promoted, only on the company side', () => {
  const B = field([cast('garran', 'paladin'), cast('garran', 'rider'), cast('rook', 'marksman')], [cast('maud', 'marksman')], [[1, 1], [3, 1], [5, 1], [9, 9]]);
  assert.deepEqual(B.units.map(E.artOf), ['bulwark', null, null, null]);
});

test('Bulwark: an ally beside Garran takes 3 less damage', () => {
  const B = field([cast('garran', 'paladin'), 'warden'], ['reaver'], [[2, 2], [3, 2], [4, 2]]);
  const [G, W, foe] = B.units;
  const beside = E.strikeStats(B, foe, W, '.').dmg;
  G.x = 0; G.y = 0;
  assert.equal(E.strikeStats(B, foe, W, '.').dmg - beside, E.ARTS.garran.guard);
});

test("Overwatch: a foe that enters Maud's zone stops there", () => {
  const B = field([cast('maud', 'marksman')], ['rider'], [[6, 4], [6, 8]]); // the rider moves 7
  const [M, foe] = B.units;
  const held = E.reach(B, foe);
  M.cls = 'archer'; // unpromoted: no zone
  const open = E.reach(B, foe);
  M.cls = 'marksman';
  // (6, 3), just behind her, is 7 steps round by the east side: open ground, but every way in crosses the zone
  assert.ok(open.tiles.includes(idx(B, 6, 3)));
  assert.ok(!held.tiles.includes(idx(B, 6, 3)));
  assert.ok(held.tiles.includes(idx(B, 6, 6)), 'the edge of the zone can be entered');
});

test('Rally: an ally who has acted acts again', () => {
  const B = field([cast('wren', 'blademaster'), 'warden'], ['reaver'], [[2, 2], [3, 2], [12, 9]]);
  const [W, ally] = B.units;
  ally.moved = true;
  assert.deepEqual(E.rallyTargets(B, W, 2, 2), [ally]);
  const ev = E.apply(B, { uid: W.id, to: idx(B, 2, 2), kind: 'rally', target: ally.id });
  assert.ok(ev.some((e) => e.type === 'rally'));
  assert.equal(ally.moved, false);
  assert.equal(W.moved, true);
  W.cls = 'duelist'; ally.moved = true;
  assert.deepEqual(E.rallyTargets(B, W, 2, 2), [], 'only once promoted');
});

test('Sanctuary: one heal reaches every wounded ally within 2 tiles of Ansel', () => {
  const B = field([cast('ansel', 'hierarch'), 'warden', 'reaver', 'archer'], ['reaver'], [[5, 5], [6, 5], [5, 7], [9, 5], [14, 9]]);
  const [A, t, near, far] = B.units;
  for (const v of [t, near, far]) v.hp = 5;
  E.apply(B, { uid: A.id, to: idx(B, 5, 5), kind: 'heal', target: t.id });
  assert.ok(t.hp > 5 && near.hp > 5);
  assert.equal(far.hp, 5);
});

test('Breach: after striking, Corlis moves again with what movement is left', () => {
  const B = field([cast('corlis', 'ravager')], [{ cls: 'warden', boost: { hp: 40 } }], [[2, 2], [5, 2]]);
  const [C] = B.units;
  B.dice = Array(20).fill(0.99); // every blow misses: nobody falls
  E.apply(B, { uid: C.id, to: idx(B, 4, 2), kind: 'attack', target: 1 });
  assert.equal(C.moved, false);
  assert.equal(C.canto, C.mov - 2);
  assert.ok(E.reach(B, C).tiles.includes(idx(B, 4, 2 + C.canto)));
  assert.ok(!E.reach(B, C).tiles.includes(idx(B, 4, 3 + C.canto)));
  E.apply(B, { uid: C.id, to: idx(B, 4, 4), kind: 'attack', target: 1 }); // only the move is left
  assert.deepEqual([C.x, C.y, C.moved, C.canto], [4, 4, true, null]);
});

test('Insight: a marked foe is struck harder and truer until its phase ends', () => {
  const B = field([cast('tamsin', 'magister'), 'reaver'], ['warden'], [[2, 2], [6, 6], [4, 3]]);
  const [T, R, foe] = B.units;
  const before = E.strikeStats(B, R, foe, '.');
  E.apply(B, { uid: T.id, to: idx(B, 2, 2), kind: 'mark', target: foe.id });
  const after = E.strikeStats(B, R, foe, '.');
  assert.equal(after.dmg - before.dmg, E.ARTS.tamsin.dmg);
  assert.ok(after.hit > before.hit || before.hit === 100);
  E.endPhase(B); assert.ok(E.isMarked(B, foe), 'still marked in its own phase');
  E.endPhase(B); assert.ok(!E.isMarked(B, foe), 'gone by the next');
});

test('the AI uses every art when it pays', () => {
  // Tamsin marks a foe the reaver can reach; Wren rallies an ally that has acted
  const B = field([cast('tamsin', 'magister'), 'reaver', 'reaver'], [{ cls: 'warden', boost: { res: 30 } }], [[2, 2], [6, 3], [6, 5], [4, 3]]);
  assert.equal(E.aiAction(B, E.POLICIES.tactician).kind, 'mark');
  const B2 = field([cast('wren', 'blademaster'), 'reaver'], [{ cls: 'archer' }], [[1, 1], [6, 3], [8, 3]]);
  B2.units[1].moved = true;
  assert.equal(E.aiAction(B2, E.POLICIES.tactician).kind, 'rally');
});

// ---------------------------------------------------------------- the Fire Emblem slice: items with verbs, Vantry's ring
test('Boathook: a hit drags the foe into the tile the bearer steps back from', () => {
  const B = field([{ cls: 'rider', items: ['boathook'] }], [{ cls: 'warden', boost: { hp: 40 } }], [[4, 4], [5, 4]]);
  const [a, d] = B.units;
  B.dice = Array(20).fill(0); // every blow lands
  const ev = E.exchange(B, a, d, E.forecast(B, a, 4, 4, d));
  assert.ok(ev.some((e) => e.type === 'pull'));
  assert.deepEqual([a.x, a.y, d.x, d.y], [3, 4, 4, 4]);
});

test('Pavise: blows from 2 or more tiles away do half damage; close ones do not', () => {
  const B = field([{ cls: 'warden', items: ['lance', 'pavise'] }], ['archer', 'reaver'], [[4, 4], [6, 4], [5, 4]]);
  const [w, archer, reaver] = B.units;
  const far = E.strikeStats(B, archer, w, '.', 2), bare = (w.items.splice(1, 1), E.strikeStats(B, archer, w, '.', 2));
  assert.equal(far.dmg, Math.floor(bare.dmg / 2));
  w.items.push({ id: 'pavise', uses: null });
  assert.equal(E.strikeStats(B, reaver, w, '.', 1).dmg, (w.items.pop(), E.strikeStats(B, reaver, w, '.', 1)).dmg);
});

test("Paid loyalty: Vantry's soldiers fight harder within his ring, not outside it, and not Vantry himself", () => {
  const B = field(['warden'], [{ cls: 'warden', pays: 3, boss: true }, 'reaver'], [[9, 9], [2, 2], [4, 2]]);
  const [blue, vantry, soldier] = B.units;
  const inRing = E.strikeStats(B, soldier, blue, '.');
  soldier.x = 9; soldier.y = 2;
  const out = E.strikeStats(B, soldier, blue, '.');
  assert.equal(inRing.dmg - out.dmg, E.PAID.dmg);
  assert.ok(!E.isPaid(B, vantry));
});
