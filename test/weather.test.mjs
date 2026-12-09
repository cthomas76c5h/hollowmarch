// The fourteenth pass (DIRECTION.md): weather as a rule, not a picture; and the descent's carried wounds.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

function field(blue, red, at, scenario = {}) {
  const B = E.newBattle({ blue, red, rules: { fog: false }, scenario: { promoteAt: Infinity, ...scenario } });
  B.M = { ...B.M, t: '.'.repeat(B.M.w * B.M.h) };
  B.units.forEach((u, i) => { [u.x, u.y] = at[i]; });
  B.cache.clear(); B.threat = null;
  return B;
}

test('mud slows everyone and turns no one away; it gives no cover', () => {
  assert.equal(E.COST.foot.m, 2); assert.equal(E.COST.armor.m, 3); assert.equal(E.COST.horse.m, 3);
  assert.equal(E.TERRAIN.m.def, 0); assert.equal(E.TERRAIN.m.avo, 0); assert.ok(!E.TERRAIN.m.cover);
});

test('rain: a turn shift with wet makes the ground mud and every bow hit worse, both sides', () => {
  const B = field(['archer'], ['archer'], [[0, 0], [2, 0]], { shifts: [{ id: 'rain', turn: 2, side: 'blue', tiles: [[5, 5]], to: 'm', wet: true }] });
  const [a, r] = B.units;
  const before = E.forecastAt(B, a, '.', r, '.', 2).A.hit, foeBefore = E.forecastAt(B, r, '.', a, '.', 2).A.hit;
  E.endPhase(B); E.endPhase(B); // to blue's second turn: the rain comes in
  assert.equal(E.tileAt(B, 5, 5), 'm');
  assert.equal(E.forecastAt(B, a, '.', r, '.', 2).A.hit, Math.max(0, before - E.WET_BOW));
  assert.equal(E.forecastAt(B, r, '.', a, '.', 2).A.hit, Math.max(0, foeBefore - E.WET_BOW));
});

test('rain leaves swords alone', () => {
  const B = field(['duelist'], ['duelist'], [[0, 0], [1, 0]]);
  const [a, r] = B.units, dry = E.forecastAt(B, a, '.', r, '.', 1).A.hit;
  B.wet = true;
  assert.equal(E.forecastAt(B, a, '.', r, '.', 1).A.hit, dry);
});

test('wound: a unit comes into the next chamber as hurt as it left the last, never below 1', () => {
  const B = field([{ cls: 'duelist', name: 'A', wound: 7 }, { cls: 'duelist', name: 'B', wound: 999 }], ['duelist'], [[0, 0], [0, 1], [9, 9]]);
  const [a, b] = B.units;
  assert.equal(a.hp, a.maxhp - 7);
  assert.equal(b.hp, 1);
});

test('the well-lamp mends its bearer and whoever stands next to them, at the start of their phase', () => {
  const B = field([{ cls: 'duelist', name: 'Bearer', items: ['sword', 'welllamp'] }, { cls: 'duelist', name: 'Near' }, { cls: 'duelist', name: 'Far' }], ['duelist'],
    [[3, 3], [4, 3], [8, 3], [0, 9]]);
  const [bearer, near, far] = B.units;
  for (const u of [bearer, near, far]) u.hp = u.maxhp - 5;
  E.endPhase(B); E.endPhase(B); // red's phase, then blue's begins
  assert.equal(bearer.hp, bearer.maxhp - 2);
  assert.equal(near.hp, near.maxhp - 2);
  assert.equal(far.hp, far.maxhp - 5);
});

test('a turn shift can end a side\'s pay (unpay) and send it off its posts (rouse): the siege that cannot stall', () => {
  const B = field(['duelist'], [{ cls: 'warden', name: 'Paymaster', pays: 2, stay: true }, { cls: 'duelist', name: 'Paid' }], [[0, 0], [5, 5], [5, 6]],
    { shifts: [{ id: 'purse', turn: 2, side: 'red', tiles: [[9, 9]], to: '=', unpay: 'red', rouse: 'red' }] });
  B.M = { ...B.M, hold: ['red'] };
  const [, boss, man] = B.units;
  assert.ok(E.isPaid(B, man));
  E.endPhase(B); E.endPhase(B); E.endPhase(B); // past red's second turn
  assert.equal(boss.pays, 0); assert.ok(!E.isPaid(B, man));
  assert.equal(boss.stay, false); assert.ok(!B.M.hold.includes('red'));
});

test('rouse by name frees only the named: the lord comes down, his garrison keeps its posts', () => {
  const B = field(['duelist'], [{ cls: 'warden', name: 'Lord', stay: true }, { cls: 'duelist', name: 'Guard', stay: true }], [[0, 0], [5, 5], [5, 6]],
    { shifts: [{ id: 'purse', turn: 2, side: 'red', tiles: [[9, 9]], to: '=', rouse: ['Lord'] }] });
  B.M = { ...B.M, hold: ['red'] };
  const [, lord, guard] = B.units;
  E.endPhase(B); E.endPhase(B); E.endPhase(B);
  assert.equal(lord.stay, false); assert.equal(lord.roused, true);
  assert.equal(guard.stay, true); assert.ok(B.M.hold.includes('red'));
});
