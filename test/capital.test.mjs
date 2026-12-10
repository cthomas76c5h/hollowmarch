// Act II's last chapter (capital.js): open after any two regions; every region's leverage changes the Throne Below.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../rules/campaign.js';
import * as E from '../rules/engine.js';

globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const C = await import('../capital.js');
const ch = CHAPTERS.find((c) => c.id === 'throne');
const save = (o = {}) => ({ flags: {}, found: {}, joined: {}, roster: {}, leverage: {}, ...o });

test('the capital opens after any two regions', () => {
  assert.equal(C.open(save({ flags: { hollowway: 1 } })), false);
  assert.equal(C.open(save({ flags: { hollowway: 1, exile: 1 } })), true);
  assert.equal(C.open(save({ flags: { harbour: 1, lamps: 1 } })), true);
});

test('with nothing, the halls are dark, the sellswords come, and nobody can be talked over', () => {
  const d = C.dress(ch, save());
  assert.deepEqual(d.scenario.clear, []);
  assert.ok(d.scenario.reinforce.some((r) => r.tag === 'paid'));
  assert.ok(!d.red.some((u) => u.talk));
  assert.equal(d.rules.turnLimit, ch.rules.turnLimit);
});

test('every region changes the battle', () => {
  const d = C.dress(ch, save({
    joined: { Rook: 1, 'Master Merrin Lisle': 1 },
    leverage: { scout: 'Rook', forestWay: 1, ledgers: 1, accounts: ['chronicle', 'letter'] },
    found: { tbHour: 1, tbChapel: 1 },
  }));
  assert.deepEqual(d.scenario.clear, ['blue'], 'Rook has been down: the company sees the halls');
  assert.ok(d.scenario.reinforce.some((r) => r.side === 'blue' && r.tag === 'folk'), 'the Hollow Folk come up the water-road');
  assert.ok(!d.scenario.reinforce.some((r) => r.tag === 'paid'), 'the ledgers stop the sellswords');
  assert.equal(d.rules.turnLimit, ch.rules.turnLimit + 2, "Thale's hour");
  const talk = Object.fromEntries(d.red.filter((u) => u.talk).map((u) => [u.name, u.talk.by]));
  assert.deepEqual(talk, { 'The Keeper of the Rolls': 'Master Merrin Lisle', 'The Captain of the Walls': 'Master Merrin Lisle', 'The Precentor of Starward': 'Brother Ansel' });
});

test('the Throne Below loads, and felling Calder alone does not end it', () => {
  const B = E.newBattle({ map: 'throne', blue: ch.blue, red: ch.red, rules: ch.rules, scenario: ch.scenario, seed: 1 });
  assert.equal(B.M.w, 20); assert.equal(B.M.h, 11);
  assert.deepEqual(ch.scenario.leaderless, ['red']);
});

test('Merrin finishes his reading at the Rolls-house', () => {
  const s = save({ joined: { 'Master Merrin Lisle': 1 }, found: { av: { carried: ['chronicle', 'veyrian', 'floor'] } }, leverage: { accounts: ['chronicle'] } });
  const clerk = C.ROOM.npcs.find((n) => n.id === 'clerk'), c = { save: s, found: s.found, flags: s.flags, w: new Set(['wren']) };
  assert.ok(clerk.lines(c).some(([, t]) => /Veyr's envoy/.test(t)));
  clerk.after(c);
  assert.deepEqual(s.leverage.accounts, ['chronicle', 'veyrian']);
  assert.ok(s.found.tbSurvey);
});
