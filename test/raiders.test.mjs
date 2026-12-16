// Raiders a chapter names (scenario.razeLook) go for what they may burn (engine.js raidOf): Crewe's clerks for the rolls,
// Vantry's horse for the farms. Regression cover for REFINEMENT_1: only the named go, only once the burning has begun,
// never for what is barred, and a raider at its post stays at it.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import * as CE from '../rules/cemap.js';

// Crewe at his desk (the red keep), as in the chapter: a lone unit would take the keep for its stone
const CREWE = { cls: 'arcanist', look: 'thale', items: ['tome'], stay: true, rooted: true };
const ROLL = CE.AT.firstroll; // [10, 1], a 'v' in the north stacks
const far = (u) => Math.abs(u.x - ROLL[0]) + Math.abs(u.y - ROLL[1]);
function step(look, scenario = {}, extra = {}) {
  const B = E.newBattle({ map: 'genealogist', first: 'red', blue: [{ name: 'Wren', cls: 'duelist', items: ['sword'] }],
    red: [CREWE, { cls: 'arcanist', look, items: ['tome'], ...extra }], rules: { seize: 0, commander: false, economy: false, turnLimit: 20 },
    scenario: { leaderless: ['red'], raze: 1, razeLook: ['clerk'], visits: [{ at: ROLL, title: 'The first roll', lost: 'scraped' }], ...scenario } });
  const u = B.units.filter((v) => v.side === 'red')[1]; u.x = 16; u.y = 7; u.post = [16, 7]; B.cache.clear(); // in the charter halls
  const before = far(u);
  const wren = B.units.find((v) => v.side === 'blue'); wren.x = 1; wren.y = 9; // away from the north stacks, so the two pulls part
  for (let round = 0; round < 3 && !B.over; round++) { // three red phases; the company stands still
    while (B.side === 'red' && !B.over) { const a = E.aiAction(B, E.POLICIES.tactician); if (!a) { E.endPhase(B); break; } E.apply(B, a); }
    while (B.side === 'blue' && !B.over) E.endPhase(B);
  }
  return { B, u, before, after: u.dead ? Infinity : far(u) };
}

test('a named raider out of reach makes for the nearest thing it may burn', () => {
  const { before, after, B } = step('clerk');
  assert.ok(after === 0 || !Object.values(B.visits).length, `${before} -> ${after}: it reached the roll`);
});

test('an unnamed foe in the same army does not', () => {
  const named = step('clerk'), plain = step('ashen');
  assert.ok(plain.after > named.after, `plain ${plain.after}, named ${named.after}`);
});

test('not before the burning begins, not for what is barred, not from a post', () => {
  const early = step('clerk', { raze: 5 }), named = step('clerk');
  assert.ok(early.after > named.after, 'before raze: no raid');
  const barred = step('clerk', { visits: [{ at: ROLL, title: 'The first roll', barred: true }] });
  assert.ok(barred.after > named.after, 'a barred place draws nobody');
  const post = step('clerk', {}, { stay: true });
  assert.ok(post.after >= post.before - 1, 'a raider holding its post stays by it');
});

test('a raider that reaches the place burns it, and its visit is gone', () => {
  const B = E.newBattle({ map: 'genealogist', first: 'red', blue: [{ name: 'Wren', cls: 'duelist', items: ['sword'] }],
    red: [CREWE, { cls: 'arcanist', look: 'clerk', items: ['tome'] }], rules: { seize: 0, commander: false, economy: false, turnLimit: 20 },
    scenario: { leaderless: ['red'], raze: 1, razeLook: ['clerk'], visits: [{ at: ROLL, title: 'The first roll', lost: 'scraped' }] } });
  const u = B.units.filter((v) => v.side === 'red')[1]; u.x = 11; u.y = 2; B.cache.clear();
  const ev = [];
  for (let k = 0; k < 4 && !u.moved; k++) { const a = E.aiAction(B, E.POLICIES.tactician); if (!a) break; ev.push(...(E.apply(B, a) || [])); }
  assert.ok(ev.some((e) => e.type === 'raze' && e.title === 'The first roll'), JSON.stringify(ev));
  assert.ok(!Object.values(B.visits).some((v) => v.title === 'The first roll'));
});
