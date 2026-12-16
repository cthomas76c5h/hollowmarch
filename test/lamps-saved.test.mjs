// The Nine Lamps (charter.js lampsOutcome, lampsAfter): whoever the company reached in hiding is remembered after the
// battle, and nobody it didn't reach is mentioned (docs/REFINEMENT_1.md).
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const { lampsOutcome, lampsAfter } = await import('../charter.js');

const battle = (o) => ({ reason: 'kindle', turn: 4, units: [{ name: 'Master Merrin Lisle', dead: false }], visits: {}, gone: [], ...o });

test('the people reached in hiding are remembered; those lost or never reached are not', () => {
  const both = lampsOutcome(battle({}), {});
  assert.deepEqual(both.saved, ['The north-west hall', 'The south-east hall']);
  const said = JSON.stringify(lampsAfter(both));
  assert.match(said, /copyists/); assert.match(said, /porter/);
  const one = lampsOutcome(battle({ visits: { 7: { title: 'The north-west hall' } }, gone: ['The south-east hall'] }), {});
  assert.deepEqual(one.saved, []);
  assert.deepEqual(lampsAfter(one), []);
});

test('at dawn, the saved are named between the dawn and Merrin', () => {
  const res = lampsOutcome(battle({ reason: 'time', visits: { 7: { title: 'The south-east hall' } } }), {});
  const lines = lampsAfter(res).map(([, t]) => t);
  assert.match(lines[0], /Dawn/); assert.match(lines[1], /copyists/); assert.equal(lines.length, 3);
});
