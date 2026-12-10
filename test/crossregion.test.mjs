// The director's Act II design pass: the order of the regions changes the opportunities in each (docs/DIRECTION.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../rules/campaign.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const HF = await import('../hollowfolk.js'), MO = await import('../morna.js'), CH = await import('../charter.js'), CAP = await import('../capital.js');
const ch = (id) => CHAPTERS.find((c) => c.id === id);
const base = (o = {}) => ({ flags: {}, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, ...o });
const talkBy = (d, name) => (d.red.find((u) => u.name === name) || {}).talk?.by || null;

test('Avel first: Merrin can talk down the Torch-Captain and Bain', () => {
  const s = base({ joined: { 'Master Merrin Lisle': 1 } });
  assert.equal(talkBy(HF.dress(ch('hollowwood'), s), 'Torch-Captain Abel Sarn'), 'Master Merrin Lisle');
  assert.equal(talkBy(MO.dress(ch('cassiel'), s), 'Magister Orsolo Bain'), 'Master Merrin Lisle');
  assert.equal(talkBy(HF.dress(ch('hollowwood'), base()), 'Torch-Captain Abel Sarn'), null, 'not without Avel');
});

test("Cassiel first: Ulla's sellswords come to the Hollowwood; Tull's men stand at Avel", () => {
  const hw = HF.dress(ch('hollowwood'), base({ bands: { b9: { fate: 'hired' } } }));
  assert.ok(hw.scenario.reinforce.some((r) => r.side === 'blue' && r.tag === 'ulla'));
  const av = CH.dress(ch('avel'), base({ found: { avTull: 1 } }));
  assert.ok(av.scenario.reinforce.some((r) => r.side === 'blue' && r.tag === 'tull'));
});

test("the Hollowwood first: Rook can carry Avel's census out, and it names the Keeper at the capital", () => {
  const av = CH.dress(ch('avel'), base({ found: { avKnot: 1 } }));
  assert.ok(av.scenario.visits.some((v) => v.title === 'The census roll' && v.only.includes('Rook')));
  const s = base({ joined: { Rook: 1 }, leverage: { accounts: ['census'] } });
  assert.equal(talkBy(CAP.dress(ch('throne'), s), 'The Keeper of the Rolls'), 'Rook');
});
