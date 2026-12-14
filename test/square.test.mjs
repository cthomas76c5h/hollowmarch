// Act III's first chapter, the Square (square.js), and the history's fragments (docs/HISTORY.md): what the company learned
// in Act II changes how the rescue goes, nobody names evidence the company hasn't seen, and Garran's first oath opens his
// other rank (progress.js BRANCH).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const SQ = await import('../square.js'), P = await import('../progress.js');
const ch = CHAPTERS.find((c) => c.id === 'square');
const base = (o = {}) => ({ flags: {}, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, ...o });
const talkBy = (d, name) => (d.red.find((u) => u.name === name) || {}).talk?.by || null;
const said = (d) => JSON.stringify(d.intro);

test('the Square with nothing learned: a plain rescue, every wave, no talks', () => {
  const d = SQ.dress(ch, base());
  assert.equal(SQ.fieldFor(base()), 'square');
  assert.equal(talkBy(d, 'Captain of the Palace Guard'), null);
  assert.equal(talkBy(d, 'Warden of the Square'), null);
  assert.equal(d.scenario.reinforce.filter((r) => r.tag === 'watch').length, 2);
  assert.ok(!d.scenario.reinforce.some((r) => r.side === 'blue'));
});

test('each piece of Act II knowledge opens its own way through the Square', () => {
  const all = base({
    joined: { 'Dame Ysolde Marr': 1, 'Master Merrin Lisle': 1 },
    leverage: { forestWay: 1, accounts: ['chronicle', 'letter', 'scripture'] },
    record: { firstoath: 1, relief: 1, easterndate: 1 },
  });
  const d = SQ.dress(ch, all);
  assert.equal(SQ.fieldFor(all), 'squarewell', 'the Hollow Folk: the water-road under the well-head');
  assert.ok(d.scenario.reinforce.some((r) => r.side === 'blue' && r.tag === 'saltmere'), 'Cassiel: the Saltmere veterans');
  assert.equal(talkBy(d, 'Captain of the Palace Guard'), 'Sir Garran Vale', 'the Guard: the first challenge');
  assert.equal(talkBy(d, 'Warden of the Square'), 'Master Merrin Lisle', 'Avel: the accounts');
  assert.ok(!d.scenario.reinforce.some((r) => r.tag === 'watch'), 'the founding: the crowd holds the watch');
});

test('Wren names only the founding evidence the company has seen', () => {
  const only = (record) => said(SQ.dress(ch, base({ record })));
  const a = only({ relief: 1, edict: 1 });
  assert.match(a, /handshake/); assert.match(a, /hole cut/); assert.doesNotMatch(a, /eastern pay|four months/);
  const b = only({ easternpay: 1, facing: 1 });
  assert.match(b, /eastern pay/); assert.doesNotMatch(b, /four months|handshake|hole cut/);
  assert.doesNotMatch(only({ relief: 1 }), /crowd starts to talk/, 'one fragment is not enough');
});

test('a prisoner in chains cannot act; freed, only she can take the way out', () => {
  const sera = { name: 'Princess Seraphine', cls: 'arcanist', items: ['tome'] };
  const B = E.newBattle({ map: 'square', blue: [{ name: 'Wren', cls: 'duelist', items: ['sword'] }], red: [{ cls: 'warden', items: ['lance'] }],
    rules: { seize: 1, commander: true, economy: false, turnLimit: 12 },
    scenario: { seizers: ['blue'], seizeBy: ['Princess Seraphine'], leaderless: ['red'], prisoners: [{ ...sera, at: [10, 8] }] } });
  const s = B.units.find((u) => u.name === 'Princess Seraphine'), w = B.units.find((u) => u.name === 'Wren');
  assert.ok(s.bound && s.moved, 'in chains');
  assert.ok(!E.canSeize(B, w), 'Wren cannot take the way out for her');
  assert.ok(E.canSeize(B, s), 'Seraphine can');
});

test("a Keeper's ward: an ally beside him takes 2 less", () => {
  const mk = (keeperBeside) => {
    const B = E.newBattle({ map: 'square', blue: [{ name: 'Maud', cls: 'archer', items: ['bow'] }, { name: 'G', cls: keeperBeside ? 'keeper' : 'paladin', items: ['lance'] }], red: [{ cls: 'reaver', items: ['axe'] }], rules: { seize: 0, commander: false, economy: false } });
    const [m, g, r] = B.units; m.x = 10; m.y = 8; g.x = 11; g.y = 8; r.x = 10; r.y = 7;
    return E.strikeStats(B, r, m, 'o').dmg;
  };
  assert.equal(mk(false) - mk(true), 2);
});

test("Garran's first oath opens the keeper's rank, and only for him", () => {
  const save = base({ packs: [{ id: 'insignia' }], roster: { 'Sir Garran Vale': { level: P.PROMOTE_LEVEL }, 'Maud Fenner': { level: P.PROMOTE_LEVEL } }, record: {} });
  assert.deepEqual(P.ranksFor(save, 'Sir Garran Vale', 'rider'), ['paladin', 'banneret']);
  save.record = { firstoath: 1 };
  assert.deepEqual(P.ranksFor(save, 'Sir Garran Vale', 'rider'), ['paladin', 'banneret'], 'the memorial alone is a curiosity');
  save.record.chainkey = 1;
  assert.deepEqual(P.ranksFor(save, 'Sir Garran Vale', 'rider'), ['paladin', 'banneret', 'keeper']);
  assert.deepEqual(P.ranksFor(save, 'Maud Fenner', 'archer'), ['marksman', 'outrider']);
  assert.equal(P.promote(save, 'Sir Garran Vale', 'rider', [], 'keeper'), 'keeper');
  assert.equal(E.baseClass('keeper'), 'rider');
});
