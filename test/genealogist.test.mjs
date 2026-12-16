// Act III, depth 2: What the Genealogist Kept (genealogist.js). Crewe's clerks come through the old wall to scrape the
// rolls; each roll is on their clock; what the company learned before changes the cellars; and nobody names a record the company didn't keep.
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
  assert.ok(d.blue.some((sp) => sp.name === 'Master Merrin Lisle'), 'and Merrin is written into the cast, so the muster sends him');
  assert.ok(!G.dress(ch, base()).blue.some((sp) => sp.name === 'Master Merrin Lisle'), 'not without him');
});

test('the clerks scrape the rolls, and only the clerks: no fire, and the vaults and Avel\'s shelves are out of their reach', () => {
  assert.equal(ch.scenario.fire, undefined);
  assert.deepEqual(ch.scenario.razeLook, ['clerk']);
  const clerks = ch.red.filter((u) => u.look === 'clerk');
  assert.equal(clerks.length, 3);
  const go = ch.scenario.shifts.find((sh) => sh.id === 'clerks');
  assert.ok(clerks.every((u) => u.stay && go.rouse.includes(u.name)), 'they wait in the stacks until they are sent');
  assert.equal(go.turn, ch.scenario.raze, 'and are sent when the scraping starts');
  for (const i of ch.red.flatMap((u, k) => (u.look === 'clerk' ? [k] : []))) { const [x, y] = CE.DEPLOY.red[i]; assert.equal(CE.ROWS[y][x], 'f', 'in the stacks'); }
  const d = G.dress(ch, base({ joined: { 'Master Merrin Lisle': 1 } }));
  assert.equal(d.scenario.visits.find((v) => v.title === 'Avel\'s shelves').barred, true, 'Avel\'s shelves go with the white coats, not under a knife');
});

test('what the company keeps: carried, or unscraped at a win; Crewe talked round gives back the scraped rolls', () => {
  const save = base({ record: {} });
  const B = { over: 'blue', reason: 'seize', turn: 6, units: [], visits: { 1: { title: 'The physician\'s day-book' } } };
  const log = { visits: [['The first roll', 'Wren']], talked: [] };
  const res = G.outcome(B, log, save);
  assert.deepEqual(res.kept.sort(), ['edricroll', 'physician']);
  assert.deepEqual(res.destroyed.sort(), ['scraped', 'writehimout']);
  const talked = G.outcome(B, { ...log, talked: ['Hollin Crewe, Royal Genealogist'] }, save);
  assert.deepEqual(talked.kept.sort(), ['edricroll', 'physician', 'scraped', 'writehimout']);
});

test('speed saves records: a quick win stops the clerks and keeps every roll still on its shelf; a loss keeps only what was carried', () => {
  const save = base({ record: {} }), shelf = (title) => ({ title, lost: 'scraped' });
  const B = { over: 'blue', reason: 'commander', turn: 3, units: [],
    visits: { 1: shelf('The first roll'), 2: shelf('A letter in the king\'s hand'), 3: { title: 'The physician\'s day-book' } } };
  const won = G.outcome(B, { visits: [['The second roll', 'Rook']], talked: [] }, save);
  assert.deepEqual(won.kept.sort(), ['edricroll', 'physician', 'scraped', 'writehimout']);
  assert.deepEqual(won.destroyed, []);
  const lostB = { ...B, over: 'red', reason: 'commander' };
  const lost = G.outcome(lostB, { visits: [['The second roll', 'Rook']], talked: [] }, save);
  assert.deepEqual(lost.kept, ['scraped']);
  assert.deepEqual(lost.destroyed.sort(), ['edricroll', 'physician', 'writehimout']);
});

test('nobody names a record the company did not keep', () => {
  const said = (kept) => JSON.stringify(G.afterLines({ kept, burned: [], crewe: 'fell' }, base()));
  const a = said(['physician']);
  assert.match(a, /well-hall/); assert.doesNotMatch(a, /Edric|Write him out|Avel/);
  assert.match(said([]), /Clean vellum/);
});
