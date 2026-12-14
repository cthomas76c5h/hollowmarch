// Phase 3, the economy: stat boosters (a late sink, used at camp, kept apart from level gains) and what repair costs.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { useBooster, boostersIn, fielded } from '../progress.js';

test('boosters: used from the packs, once, for good; the record keeps them apart from level gains', () => {
  const save = { packs: [{ id: 'hareleaf', uses: 1 }, { id: 'vulnerary', uses: 3 }], roster: { Wren: { level: 5, xp: 0, gains: { spd: 2 } } } };
  assert.deepEqual(boostersIn(save), ['hareleaf']);
  const spec = { cls: 'duelist', name: 'Wren', level: 1, items: ['sword'] };
  const before = E.veteran(spec, save.roster.Wren);
  assert.deepEqual(useBooster(save, 'Wren', 'hareleaf'), { spd: 2 });
  assert.equal(save.packs.length, 1, 'used up');
  assert.deepEqual(save.roster.Wren.gains, { spd: 2 }, 'level gains untouched');
  assert.deepEqual(save.roster.Wren.boosted, { spd: 2 });
  const after = E.veteran(spec, save.roster.Wren);
  assert.equal(after.boost.spd, (before.boost.spd || 0) + 2);
  assert.equal(useBooster(save, 'Wren', 'hareleaf'), null, 'none left');
});

test('boosters: a recruit with no level-ups yet still gets the booster in battle', () => {
  const save = { packs: [{ id: 'oakbark', uses: 1 }], roster: {} };
  useBooster(save, 'Kit Sallow', 'oakbark');
  const sp = fielded({ cls: 'duelist', name: 'Kit Sallow', level: 3, items: ['sword'] }, save.roster['Kit Sallow'], save);
  const B = E.newBattle({ blue: [sp], red: ['reaver'] }), plain = E.newBattle({ blue: [{ cls: 'duelist', name: 'Kit Sallow', level: 3 }], red: ['reaver'] });
  assert.equal(B.units[0].def, plain.units[0].def + 2);
});

test('boosters: every booster raises one stat, can only be used at camp, and never in battle', () => {
  const ids = Object.keys(E.ITEMS).filter((id) => E.ITEMS[id].booster);
  assert.ok(ids.length >= 8);
  for (const id of ids) { assert.ok(E.ITEMS[id].camp); assert.equal(Object.keys(E.ITEMS[id].booster).length, 1); }
  const u = { items: [{ id: 'hareleaf', uses: 1 }, { id: 'vulnerary', uses: 3 }] };
  assert.deepEqual(E.itemSlots(u), [1], 'a booster is not a battle item');
});
