// Act II, Thale's exile (exile.js): two regions' pointers put the upper ferry on the map; the ferry's finds change the battle.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../rules/campaign.js';
import * as E from '../rules/engine.js';

globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {}, tiles: {} };
const X = await import('../exile.js');
const ch = CHAPTERS.find((c) => c.id === 'exile');

test('one pointer is not a lead; two are, and a third adds nothing', () => {
  const save = { flags: {}, found: {} };
  assert.ok(X.clue(save, 'hw').length);
  assert.equal(X.known(save), false);
  assert.deepEqual(X.clue(save, 'hw'), [], 'each region tells it once');
  assert.ok(X.clue(save, 'av', false).length === 0, 'no Merrin, no letters');
  const two = X.clue(save, 'cs');
  assert.ok(X.known(save) && two.some(([, t]) => /lead/.test(t)));
  assert.ok(!X.clue(save, 'av').some(([, t]) => /lead/.test(t)));
});

test('the ferry finds change the battle', () => {
  const bare = X.dress(ch, { found: {}, bands: {} });
  assert.ok(bare.scenario.reinforce.some((r) => r.tag === 'ferry') && bare.scenario.reinforce.some((r) => r.tag === 'bounty'));
  const all = X.dress(ch, { found: { thRope: 1, thBeacon: 1, thMule: 1 }, bands: { b12: { fate: 'turned' } } });
  const boats = (c) => c.scenario.reinforce.filter((r) => r.tag === 'ferry').map((r) => r.turn);
  assert.deepEqual(boats(all), boats(bare).map((t, k) => (k ? t + 3 : t)), 'the rope parts under the second boat: the later ones row, and come late');
  assert.ok(!all.scenario.reinforce.some((r) => r.tag === 'bounty'));
  const late = (c) => c.scenario.reinforce.filter((r) => r.tag === 'riders').map((r) => r.turn);
  assert.deepEqual(late(all), late(bare).map((t) => t + 3));
  assert.equal(all.scenario.escort.units[0].boost.mov, bare.scenario.escort.units[0].boost.mov + 1);
});

test('the exile chapter loads on its map, with Thale to walk west', () => {
  assert.ok(E.MAPS.exile && ch.map === 'exile');
  assert.equal(ch.scenario.escort.units[0].name, X.THALE);
  const save = { flags: {}, found: {} }; X.outcome({ reason: 'escape', turn: 6 }, save);
  assert.equal(save.leverage.thale, 1); assert.equal(save.found.exile.how, 'escape');
});
