// Act III, depth 4: The Kings Who Were Asked (processional.js). The figures sleep (engine `stone`): nobody's AI goes for
// them; a blow wakes one and those near it; stopping beside one wakes it unless the company asked leave; the way
// remembers how many were broken; and what the company knows changes the crossing.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const PW = await import('../processional.js');
const ch = CHAPTERS.find((c) => c.id === 'processional');
const base = (o = {}) => ({ flags: {}, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, ...o });
const KING = { cls: 'warden', name: 'A king in stone', tag: 'king', stone: true, rooted: true, stay: true, items: ['lance'], wakeLook: 'stonekingawake', look: 'stoneking' };
const field = (scenario = {}, kings = [[5, 4]]) => {
  const B = E.newBattle({ map: 'processional', blue: [{ name: 'Wren', cls: 'duelist', items: ['sword'] }], red: [{ cls: 'warden', items: ['lance'], stay: true }, ...kings.map(() => ({ ...KING }))],
    rules: { seize: 1, commander: false, economy: false, turnLimit: 14 }, scenario });
  const w = B.units[0]; w.x = 1; w.y = 5;
  kings.forEach(([x, y], k) => { const u = B.units[2 + k]; u.x = x; u.y = y; u.post = [x, y]; });
  B.units[1].x = 18; B.units[1].y = 1; B.units[1].post = [18, 1];
  return B;
};
const tile = (B, x, y) => y * B.M.w + x;

test('a king in stone sleeps: it takes no turn, and the AI on neither side goes for it', () => {
  const B = field(); const k = B.units[2], w = B.units[0];
  w.x = 5; w.y = 6; // beside it already: the AI may not strike it, and its own phase passes it by
  const a = E.aiAction(B, E.POLICIES.aggressive);
  assert.ok(!a || a.kind !== 'attack' || a.target !== k.id);
  B.side = 'red'; for (const u of B.units) u.moved = false;
  const r = E.aiAction(B, E.POLICIES.aggressive);
  assert.ok(!r || r.uid !== k.id, 'it does not act');
});

test('stopping beside one wakes it, unless the company asked leave', () => {
  const B = field(); E.apply(B, { uid: 0, to: tile(B, 5, 5), kind: 'wait' });
  assert.equal(B.units[2].stone, false); assert.equal(B.units[2].look, 'stonekingawake');
  const L = field({ leave: true }); E.apply(L, { uid: 0, to: tile(L, 5, 5), kind: 'wait' });
  assert.equal(L.units[2].stone, true);
});

test('a blow wakes it and the stone ones within two of it, leave or no leave', () => {
  const B = field({ leave: true }, [[5, 4], [7, 4], [12, 4]]); const w = B.units[0]; w.x = 4; w.y = 4;
  E.apply(B, { uid: 0, to: tile(B, 4, 4), kind: 'attack', target: 2, weapon: 0 });
  assert.deepEqual(B.units.slice(2).map((u) => u.stone), [false, false, true]);
});

test('what the company knows: asking the stone\'s leave, and Garran\'s talk with the captain', () => {
  const bare = PW.dress(ch, base());
  assert.equal(bare.scenario.leave, false);
  assert.equal(bare.red.find((u) => u.name === 'Captain Orsa Penn').talk, undefined);
  const all = PW.dress(ch, base({ record: { facing: 1, facingout: 1 } }));
  assert.equal(all.scenario.leave, true);
  assert.equal(all.red.find((u) => u.name === 'Captain Orsa Penn').talk.by, 'Sir Garran Vale');
  assert.equal(ch.red.filter((u) => u.stone).length, 9);
});

test('the way remembers: none broken is noted; broken ones are counted, and nobody names a page unread', () => {
  const save = base();
  const king = (o) => ({ tag: 'king', stone: true, dead: false, ...o });
  const B = { reason: 'seize', turn: 6, units: [king(), king({ stone: false }), { name: 'Captain Orsa Penn', dead: false }] };
  const res = PW.outcome(B, { visits: [], talked: [] }, save);
  assert.equal(res.broken, 0); assert.equal(res.woken, 1);
  const said = JSON.stringify(PW.afterLines(res, save));
  assert.match(said, /None is broken/); assert.match(said, /the way, unbroken/); assert.doesNotMatch(said, /page|Varo/);
  const broke = PW.outcome({ ...B, units: [king({ stone: false, dead: true }), king({ stone: false, dead: true })] }, { visits: [['The empty plinth']], talked: [] }, base());
  const s2 = JSON.stringify(PW.afterLines(broke, base()));
  assert.match(s2, /2 of the figures lie broken/); assert.match(s2, /Varo/); assert.doesNotMatch(s2, /unbroken/);
});
