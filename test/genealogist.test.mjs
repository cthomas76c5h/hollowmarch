// Act III, depth 2: What the Genealogist Kept (genealogist.js). The archive burns west a shelf a turn; each roll is on
// that clock; what the company learned before changes the cellars; and nobody names a record the company didn't keep.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import * as CE from '../rules/cemap.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const G = await import('../genealogist.js');
const ch = CHAPTERS.find((c) => c.id === 'genealogist');
const base = (o = {}) => ({ flags: {}, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, ...o });
const crewe = (d) => d.red.find((u) => u.name === 'Hollin Crewe, Royal Genealogist');

test('the cellars with nothing learned: the lamps out, no water-road, no talk, no Avel shelf', () => {
  const d = G.dress(ch, base());
  assert.equal(d.scenario.fog, true);
  assert.ok(!d.scenario.reinforce.some((r) => r.side === 'blue'));
  assert.equal(crewe(d).talk, undefined);
  assert.ok(!d.scenario.visits.some((v) => v.title === 'Avel\'s shelves'));
});

test('each thing the company knows opens its own way through the cellars', () => {
  const d = G.dress(ch, base({
    found: { square: { talked: ['Captain of the Palace Guard'] } }, leverage: { forestWay: 1 }, record: { goldknots: 1 }, joined: { 'Master Merrin Lisle': 1 },
  }));
  assert.equal(d.scenario.fog, false, 'the Guard light the lamps');
  assert.ok(d.scenario.reinforce.some((r) => r.side === 'blue' && r.tag === 'counters'), 'the water-road');
  assert.ok(d.scenario.shifts.some((s) => s.tiles.some(([x, y]) => x === CE.WATERROAD[0] && y === CE.WATERROAD[1])), 'the old wall gives');
  assert.equal(crewe(d).talk.by, 'Tamsin Hale', 'Edric\'s knots');
  assert.deepEqual(d.scenario.visits.find((v) => v.title === 'Avel\'s shelves').only, ['Master Merrin Lisle']);
});

test('the fire takes the stacks east to west: the second roll first, the letter last', () => {
  const B = E.newBattle({ map: 'genealogist', blue: [{ name: 'Wren', cls: 'duelist', items: ['sword'] }], red: [{ cls: 'arcanist', items: ['tome'], stay: true }],
    rules: { seize: 1, commander: true, economy: false, turnLimit: 14 }, scenario: { ...ch.scenario, reinforce: [] } });
  const gone = {};
  for (let k = 0; k < 20 && !B.over; k++) {
    const ev = E.endPhase ? E.endPhase(B) : [];
    for (const e of ev || []) if (e.type === 'lost') gone[e.title] = B.turn;
  }
  assert.ok(gone['The second roll'] < gone['The first roll'] && gone['The first roll'] < gone['A letter in the king\'s hand'], JSON.stringify(gone));
  assert.equal(gone['The physician\'s day-book'], undefined, 'the old stone does not burn');
});

test('what the company keeps: carried, or left unburned at a win; Crewe talked round gives back the burned rolls', () => {
  const save = base({ record: {} });
  const B = { over: 'blue', reason: 'seize', turn: 6, units: [], visits: { 1: { title: 'The physician\'s day-book' } } };
  const log = { visits: [['The first roll', 'Wren']], talked: [] };
  const res = G.outcome(B, log, save);
  assert.deepEqual(res.kept.sort(), ['edricroll', 'physician']);
  assert.deepEqual(res.burned.sort(), ['scraped', 'writehimout']);
  const talked = G.outcome(B, { ...log, talked: ['Hollin Crewe, Royal Genealogist'] }, save);
  assert.deepEqual(talked.kept.sort(), ['edricroll', 'physician', 'scraped', 'writehimout']);
});

test('a quick win costs what nobody carried out: rolls still in the stacks burn on; the stone vaults keep', () => {
  const save = base({ record: {} }), stack = (title) => ({ title, lost: `${title} goes up with its shelf.` });
  const B = { over: 'blue', reason: 'commander', turn: 3, units: [],
    visits: { 1: stack('The first roll'), 2: stack('A letter in the king\'s hand'), 3: { title: 'The physician\'s day-book' } } };
  const fell = G.outcome(B, { visits: [['The second roll', 'Rook']], talked: [] }, save);
  assert.deepEqual(fell.kept.sort(), ['physician', 'scraped'], 'only what was carried, and the vaults');
  assert.deepEqual(fell.burned.sort(), ['edricroll', 'writehimout']);
  const talked = G.outcome(B, { visits: [], talked: ['Hollin Crewe, Royal Genealogist'] }, save);
  assert.deepEqual(talked.kept.sort(), ['edricroll', 'physician', 'scraped', 'writehimout'], 'Crewe\'s drafts: the reward for knowing Edric');
  assert.ok(ch.scenario.visits.filter((v) => v.lost).every((v) => /roll|letter/.test(v.title)), 'only the stacks burn');
});

test('nobody names a record the company did not keep', () => {
  const said = (kept) => JSON.stringify(G.afterLines({ kept, burned: [], crewe: 'fell' }, base()));
  const a = said(['physician']);
  assert.match(a, /well-hall/); assert.doesNotMatch(a, /Edric|Write him out|Avel/);
  assert.match(said([]), /Ash/);
});
