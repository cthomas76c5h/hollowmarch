// Every battle a second problem (DIRECTION.md, the twelfth pass): raiders who burn, homes a visit doesn't empty, places on a clock.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

/** open ground with a village at (6,2); units put where `at` says (blue first) */
function field(blue, red, at, scenario = {}) {
  const B = E.newBattle({ blue, red, rules: { fog: false }, scenario: { promoteAt: Infinity, ...scenario } });
  const t = '.'.repeat(B.M.w * B.M.h).split(''); t[2 * B.M.w + 6] = 'v';
  B.M = { ...B.M, t: t.join('') };
  B.units.forEach((u, i) => { [u.x, u.y] = at[i]; });
  B.cache.clear(); B.threat = null;
  return B;
}
const idx = (B, x, y) => y * B.M.w + x;
const wait = (B, u, x, y) => E.apply(B, { uid: u.id, to: idx(B, x, y), kind: 'wait' });
const village = { at: [6, 2], title: 'A farm', text: 'Saved.', cry: true };

test('razeLook: only the named raiders burn; the rest of the army leaves the village be', () => {
  const B = field(['duelist'], [{ cls: 'rider', look: 'veyr' }, { cls: 'rider', look: 'vantry' }], [[0, 9], [5, 2], [7, 3]], { visits: [village], raze: 1, razeLook: 'vantry' });
  const [, veyr, raider] = B.units; B.side = 'red';
  assert.ok(!wait(B, veyr, 6, 2).some((e) => e.type === 'raze'), 'Veyr does not loot');
  veyr.x = 5; veyr.y = 2; raider.moved = false;
  const ev = wait(B, raider, 6, 2);
  assert.ok(ev.some((e) => e.type === 'raze'), 'the raider burns it');
  assert.deepEqual(B.razedAt, [idx(B, 6, 2)]);
});

test('homes: a visit does not take them away, a raider still can', () => {
  const B = field(['duelist'], [{ cls: 'rider', look: 'vantry' }], [[5, 2], [7, 3]], { homes: [{ at: [6, 2], title: 'A farm' }], raze: 1, razeLook: 'vantry' });
  const [blue, raider] = B.units;
  wait(B, blue, 6, 2);
  assert.ok(B.homes[idx(B, 6, 2)], 'still there after the company has been');
  blue.x = 0; blue.y = 9; B.side = 'red';
  const ev = wait(B, raider, 6, 2);
  assert.ok(ev.some((e) => e.type === 'raze' && e.title === 'A farm'));
  assert.ok(!B.homes[idx(B, 6, 2)], 'burned');
});

test('until: a place on a clock is lost when the enemy phase of that turn begins, unless reached first', () => {
  const clock = { at: [6, 2], title: 'The counting-house', text: 'Saved.', cry: true, until: 2, lost: 'Fired.' };
  const B = field(['duelist'], ['warden'], [[0, 9], [12, 9]], { visits: [clock] });
  E.endPhase(B); // blue's turn 1 ends: red phase of turn 1
  assert.ok(B.visits[idx(B, 6, 2)], 'not yet');
  E.endPhase(B); E.endPhase(B); // turn 2: blue, then red
  assert.ok(!B.visits[idx(B, 6, 2)], 'gone on the enemy phase of turn 2');
  assert.ok(B.razedAt.includes(idx(B, 6, 2)));

  const C = field(['duelist'], ['warden'], [[5, 2], [12, 9]], { visits: [clock] });
  const ev = wait(C, C.units[0], 6, 2);
  assert.ok(ev.some((e) => e.type === 'visit'), 'reached in time');
  E.endPhase(C); E.endPhase(C); E.endPhase(C);
  assert.ok(!(C.razedAt || []).length, 'nothing left to burn');
});

// ---------------------------------------------------------------- the Old Marching Horn (game.js FRIENDS)
const friend = { cls: 'duelist', name: 'Jory Pask', guest: true, level: 3 };
test('the horn: carried, blown once, and whoever is owed comes in at the field edge', () => {
  const B = field([{ cls: 'duelist', name: 'Wren', items: ['sword', 'horn'] }, 'archer'], ['warden'], [[3, 3], [4, 4], [12, 9]], { horn: { at: [0, 0], units: [friend, { ...friend, name: 'Ide Carrow', cls: 'warden' }] } });
  const [wren, archer] = B.units;
  assert.ok(!E.canHorn(B, archer), 'only whoever carries it');
  assert.ok(E.canHorn(B, wren));
  const ev = E.apply(B, { uid: wren.id, to: idx(B, 3, 3), kind: 'horn' });
  assert.ok(ev.some((e) => e.type === 'horn'));
  const came = B.units.filter((u) => u.guest && u.side === 'blue');
  assert.deepEqual(came.map((u) => u.name).sort(), ['Ide Carrow', 'Jory Pask']);
  assert.ok(came.every((u) => E.manhattan(u.x, u.y, 0, 0) <= 2), 'at the edge it was set to');
  assert.ok(!E.canHorn(B, wren), 'once a battle');
});
test('the horn: nobody owed, nothing to blow', () => {
  const B = field([{ cls: 'duelist', name: 'Wren', items: ['sword', 'horn'] }], ['warden'], [[3, 3], [12, 9]], {});
  assert.ok(!E.canHorn(B, B.units[0]));
});
test('the AI blows the horn from its second phase', () => {
  const B = field([{ cls: 'duelist', name: 'Wren', items: ['sword', 'horn'] }], ['warden'], [[3, 3], [12, 9]], { horn: { at: [0, 0], units: [friend] } });
  assert.notEqual((E.aiAction(B, E.POLICIES.tactician) || {}).kind, 'horn', 'not on the first');
  B.turn = 2;
  assert.equal(E.aiAction(B, E.POLICIES.tactician).kind, 'horn');
});
