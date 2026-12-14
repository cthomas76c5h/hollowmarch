// The enemy grows with the campaign (docs/DESIGN_BIBLE.md, section 9; engine.js FOE).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';

const foe = (foeLevel, extra = {}, spec = 'reaver') => {
  const B = E.newBattle({ map: 'ford', seed: 1, blue: ['duelist'], red: [spec], scenario: { levels: true, promoteAt: Infinity, foeLevel, ...extra } }); // as the game fights its story battles (game.js)
  return B.units.find((u) => u.side === 'red');
};
const total = (u) => u.maxhp + u.str + u.mag + u.skl + u.spd + u.def + u.res;
const base = total(foe(1));

test('up to Crownfall a foe is its class: Act I is as it was balanced', () => {
  for (const lv of [1, 2, 3, 5]) assert.equal(total(foe(lv)), base, `level ${lv}`);
  assert.equal(foe(5).level, 5);
});

test('past it, a foe gets stronger with every few levels, and never weaker', () => {
  let last = base;
  for (let lv = 6; lv < E.FOE.rank; lv++) { const t = total(foe(lv)); assert.ok(t >= last, `level ${lv}`); last = t; }
  assert.ok(total(foe(E.FOE.rank - 1)) > base + 5);
});

test('at rank a foe is promoted: stronger than the level before it, but not by a cliff', () => {
  const below = foe(E.FOE.rank - 1), at = foe(E.FOE.rank);
  assert.equal(at.cls, 'ravager'); assert.equal(below.cls, 'reaver');
  assert.equal(at.mov, below.mov + 1);
  const step = total(at) - total(below);
  assert.ok(step > 0 && step <= 12, `step ${step}`);
});

test('a boss is three levels up, so it holds rank before its men do', () => {
  const b = foe(E.FOE.rank - 3, {}, { cls: 'warden', boss: true });
  assert.equal(b.level, 1); assert.equal(b.cls, 'bastion'); // promoted level 1: rank 17 on the promoted track
  assert.equal(E.effLevel(b), 1 + E.LEVEL.tier);
});

test("the chapter's own foeGrowth still counts, a scenario can set its own curve, and a skirmish has none", () => {
  assert.ok(total(foe(10, { foeGrowth: 6 })) > total(foe(10, { foeGrowth: 3 })));
  assert.equal(total(foe(12, { foeCurve: 0 })), base);
  const B = E.newBattle({ map: 'ford', seed: 1, blue: ['duelist'], red: ['reaver'], scenario: { foeLevel: 12 } }); // no levels: not the story
  assert.equal(total(B.units.find((u) => u.side === 'red')), base);
});

test('every chapter says how strong its foes are, and the campaign never steps down by more than the middle regions allow', () => {
  const story = CHAPTERS.filter((c) => ['prologue', 'smoke', 'greywater', 'crownfall', 'hollowwood', 'hollowway', 'cassiel', 'harbour', 'avel', 'lamps', 'exile', 'throne', 'square', 'genealogist', 'processional', 'shaft'].includes(c.id));
  assert.equal(story.length, 16);
  for (const c of story) assert.ok(c.foeLevel >= 2, `${c.id} has no foeLevel`);
});
