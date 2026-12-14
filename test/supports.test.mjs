// Supports (docs/DESIGN_BIBLE.md, section 5): earned on the field, heard at camp, felt in the numbers.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { SUPPORTS, NEED, TOGETHER, RANKS, earn, bondsFor, supportTalks, rankOf, keyOf } from '../supports.js';

const T = 'Tobin the Drover', C = 'Corlis';

test('every pair has three conversations, every line fits a page, and nobody talks about the regalia', () => {
  for (const p of SUPPORTS) {
    assert.equal(p.talks.length, 3, p.key);
    for (const t of p.talks) for (const [who, text] of t) {
      assert.ok(text.length <= 115, `${p.key}: ${text}`);
      assert.ok(!who || p.who.includes(who), `${p.key}: ${who} is not one of the two`);
      assert.ok(!/\b(crown|throne|star|sceptre|regalia)\b/i.test(text), `${p.key}: ${text}`);
    }
  }
  assert.equal(new Set(SUPPORTS.map((p) => p.key)).size, SUPPORTS.length);
});

test('a pair earns for a battle won together, and more for turns ended side by side', () => {
  const save = {}, B = { units: [{ side: 'blue', name: T }, { side: 'blue', name: C }, { side: 'blue', name: 'Wren' }], near: { [keyOf(T, C)]: 3 } };
  earn(save, B);
  assert.equal(save.bonds[keyOf(T, C)].pts, TOGETHER + 3);
  assert.equal(Object.keys(save.bonds).length, 1); // Wren has nobody of hers on this field
});

test('the conversation waits for the points and for both to be at the fire; hearing it raises the rank', () => {
  const save = { bonds: { [keyOf(T, C)]: { pts: NEED[0] - 1, rank: 0 } } }, all = () => true;
  assert.equal(supportTalks(save, all).length, 0);
  save.bonds[keyOf(T, C)].pts = NEED[0];
  const [t] = supportTalks(save, all);
  assert.equal(t.id, `support:${keyOf(T, C)}:C`);
  assert.equal(supportTalks(save, (n) => n !== C)[0].when(), false);
  t.then(save);
  assert.equal(rankOf(save, T, C), 1);
  assert.deepEqual(bondsFor(save, T), { [C]: 1 });
  assert.equal(supportTalks(save, all).length, 0); // B needs more
});

test("the last conversation can give something: Tobin's sword, which a rider can wield", () => {
  const save = { bonds: { [keyOf(T, C)]: { pts: NEED[2], rank: 2 } } };
  const [t] = supportTalks(save, () => true); t.then(save);
  assert.deepEqual(save.packs, [{ id: 'tobinsword', uses: E.WEAPONS.tobinsword.uses }]);
  assert.ok(E.WIELD.rider.includes(E.WEAPONS.tobinsword.kind));
  assert.equal(rankOf(save, T, C), 3);
  assert.equal(RANKS[2], 'A');
});

test('within reach of a partner a unit hits and dodges better; out of reach, or with the partner down, it does not', () => {
  const B = E.newBattle({ map: 'ford', seed: 1, blue: [{ cls: 'rider', name: T, bonds: { [C]: 3 } }, { cls: 'reaver', name: C, bonds: { [T]: 3 } }], red: ['duelist'] });
  const [t, c] = B.units.filter((u) => u.side === 'blue'), r = B.units.find((u) => u.side === 'red');
  [t.x, t.y, c.x, c.y, r.x, r.y] = [3, 3, 4, 3, 3, 4];
  const near = E.strikeStats(B, t, r, '.'), nearDef = E.strikeStats(B, r, t, '.');
  c.x = 12;
  const far = E.strikeStats(B, t, r, '.'), farDef = E.strikeStats(B, r, t, '.');
  assert.equal(E.bondOf(B, t), 0);
  assert.equal(near.hit - far.hit, 3 * E.BOND.hit);
  assert.equal(near.dmg - far.dmg, 1);
  assert.equal(farDef.hit - nearDef.hit, 3 * E.BOND.avo);
  assert.equal(farDef.dmg - nearDef.dmg, 1);
  c.x = 4; c.dead = true;
  assert.equal(E.bondOf(B, t), 0);
});

test("the engine counts the company's turns ended side by side", () => {
  const B = E.newBattle({ map: 'ford', seed: 1, scenario: { levels: true }, blue: [{ cls: 'rider', name: T }, { cls: 'reaver', name: C }], red: ['duelist'] });
  const [t, c] = B.units.filter((u) => u.side === 'blue');
  [t.x, t.y, c.x, c.y] = [3, 3, 4, 3];
  E.endPhase(B);
  assert.equal(B.near[keyOf(T, C)], 1);
});
