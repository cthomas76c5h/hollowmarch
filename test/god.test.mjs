// God mode, for playtesting (god.js): the company takes no harm, its blows can be made to land and kill, and the
// enemy still plans with the true numbers. Without B.god nothing changes, which is how every simulation runs.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

const duel = (god) => {
  const B = E.newBattle({ map: 'ford', seed: 3, rules: { hitRoll: 'fixed' },
    blue: [{ cls: 'duelist', name: 'A', items: ['sword'] }], red: [{ cls: 'warden', boost: { str: 30, skl: 30, hp: 40, def: 10 } }] });
  if (god) B.god = god;
  const a = B.units.find((u) => u.side === 'blue'), d = B.units.find((u) => u.side === 'red');
  [d.x, d.y] = [a.x + 1, a.y];
  return { B, a, d };
};
const strikeBack = ({ B, a, d }) => E.exchange(B, d, a, E.forecast(B, d, d.x, d.y, a)); // the foe attacks
const strikeAt = ({ B, a, d }) => E.exchange(B, a, d, E.forecast(B, a, a.x, a.y, d));

test('without god mode a strong foe kills', () => {
  const t = duel(null); strikeBack(t);
  assert.ok(t.a.dead);
});

test('with god mode on the company is struck but takes no harm', () => {
  const t = duel({ on: true, guard: true, smite: false }), hp = t.a.hp;
  const ev = strikeBack(t);
  assert.ok(ev.some((e) => e.type === 'strike' && e.dst === t.a.id && e.hit));
  assert.equal(t.a.hp, hp); assert.ok(!t.a.dead);
});

test('god mode switched off does nothing', () => {
  const t = duel({ on: false, guard: true, smite: true }); strikeBack(t);
  assert.ok(t.a.dead);
});

test('smite: the first blow lands and kills, and the forecast the enemy plans with is untouched', () => {
  const plain = duel(null), god = duel({ on: true, guard: true, smite: true });
  assert.deepEqual(E.forecast(plain.B, plain.d, plain.d.x, plain.d.y, plain.a), E.forecast(god.B, god.d, god.d.x, god.d.y, god.a));
  god.a.skl = 0; god.d.spd = 60; // would always miss
  strikeAt(god);
  assert.ok(god.d.dead);
});
