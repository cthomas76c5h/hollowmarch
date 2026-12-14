// Weapons wear out (docs/DESIGN_BIBLE.md, section 4): a use for each blow that lands, a break at none, bare hands after the last.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

const duel = (blueItems, rules = {}) => {
  const B = E.newBattle({ map: 'ford', seed: 3, rules: { hitRoll: 'fixed', ...rules },
    blue: [{ cls: 'duelist', name: 'A', items: blueItems, boost: { skl: 30, hp: 40 } }], red: [{ cls: 'warden', boost: { hp: 60, def: 20 } }] });
  const a = B.units.find((u) => u.side === 'blue'), d = B.units.find((u) => u.side === 'red');
  [d.x, d.y] = [a.x + 1, a.y];
  return { B, a, d };
};
const strike = ({ B, a, d }) => E.exchange(B, a, d, E.forecast(B, a, a.x, a.y, d));

test('every weapon but the staff has uses, and a new one starts with all of them', () => {
  for (const [id, w] of Object.entries(E.WEAPONS)) if (!w.heal && id !== 'bare') assert.ok(w.uses > 0, id);
  assert.equal(E.fullUses('staff'), null);
  const { a } = duel(['sword']);
  assert.equal(a.items[0].uses, E.WEAPONS.sword.uses);
});

test('a blow that lands costs a use; a miss costs none', () => {
  const hit = duel(['sword']); hit.d.spd = hit.a.spd; strike(hit); // one blow each
  assert.equal(hit.a.items[0].uses, E.WEAPONS.sword.uses - 1);
  const miss = duel(['sword']); miss.a.skl = 0; miss.d.spd = 60; strike(miss);
  assert.equal(miss.a.items[0].uses, E.WEAPONS.sword.uses);
});

test('at no uses it breaks, and the next weapon carried is taken up', () => {
  const t = duel([{ id: 'sword', uses: 1 }, 'killing']);
  const ev = strike(t), br = ev.find((e) => e.type === 'break');
  assert.deepEqual([br.item, br.next], ['sword', 'killing']);
  assert.equal(E.weaponOf(t.a), E.WEAPONS.killing);
  assert.ok(!t.a.unarmed);
});

test('a weapon that breaks on the first of two blows does not strike the second', () => {
  const t = duel([{ id: 'sword', uses: 1 }]); t.a.spd = 40;
  const ev = strike(t);
  assert.equal(ev.filter((e) => e.type === 'strike' && e.src === t.a.id).length, 1);
});

test('the last weapon broken leaves bare hands, which strike nothing, until another is carried', () => {
  const t = duel([{ id: 'sword', uses: 1 }, 'vulnerary']); strike(t);
  assert.ok(t.a.unarmed);
  assert.equal(E.weaponOf(t.a), E.WEAPONS.bare);
  assert.equal(E.canHit(t.B, t.a, 1), false);
  t.a.items.push({ id: 'silver', uses: 20 });
  assert.equal(E.weaponOf(t.a), E.WEAPONS.silver);
  assert.ok(!t.a.unarmed);
});

test('a weapon saved before weapons wore comes back whole, and the rule can be switched off', () => {
  const old = duel([{ id: 'sword', uses: null }]);
  assert.equal(old.a.items[0].uses, E.WEAPONS.sword.uses);
  const off = duel([{ id: 'sword', uses: 1 }], { wear: false }); strike(off);
  assert.equal(off.a.items[0].uses, 1);
});
