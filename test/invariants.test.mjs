// Narrative invariants (docs/DIRECTION.md, the fourth pass): what the story says has happened must be what the save
// holds. The third blind read found the sceptre only ever in the text; these make that class of slip fail a test.
// Route-level checks (the fallen don't speak, Morvane names only what is missing, on every simulated route) are in
// tools/invariants.py. Relics' combat numbers are in engine.test.mjs; Wren bearing the packed regalia in shaft.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {}, tiles: {} };
window.HM.Pix = window.HM.Pix || class {};
window.HM.check = window.HM.check || ((n, rows) => rows);
window.HM.P = window.HM.P || {};
const { CHAPTERS } = await import('../rules/campaign.js');
const E = await import('../rules/engine.js');
const { grant } = await import('../progress.js');
const EN = await import('../endings.js');
const { canSell } = await import('../shop.js');

const REGALIA = ['crown', 'sceptre', 'ring'];
const rewarded = CHAPTERS.flatMap((ch) => (ch.rewards || []).map((r) => ({ ch: ch.id, item: r.item })));

test('each of the regalia is the reward of exactly one chapter, and every reward is a real item', () => {
  for (const id of REGALIA) assert.equal(rewarded.filter((r) => r.item === id).length, 1, id);
  for (const r of rewarded) assert.ok(E.ITEMS[r.item] || E.WEAPONS[r.item], `${r.ch}: ${r.item}`);
});

test('a chapter won puts its rewards in the packs, once', () => {
  const save = { packs: [], roster: {} };
  for (const ch of CHAPTERS.filter((c) => (c.rewards || []).length)) {
    assert.equal(grant(save, ch).length, ch.rewards.length, ch.id);
    assert.equal(grant(save, ch).length, 0, `${ch.id}: granted twice`);
  }
  assert.deepEqual(EN.regalia(save).sort(), [...REGALIA].sort());
});

test('the regalia reach the save only through chapter rewards: game.js stows none of them by hand', () => {
  const src = readFileSync(new URL('../game.js', import.meta.url), 'utf8');
  for (const id of REGALIA) assert.ok(!src.includes(`stow(save, '${id}')`), id);
  for (const id of ['hollowwood', 'cassiel', 'throne']) assert.ok(src.includes('grant(save, chapterOf(id))'), id);
});

test('Morvane names as his own finds exactly the regalia the company never won, on every route', () => {
  const ctx = (sv) => ({ save: sv, found: sv.found, flags: sv.flags, w: new Set(['wren']) });
  const holders = CHAPTERS.filter((c) => (c.rewards || []).some((r) => REGALIA.includes(r.item)));
  for (let mask = 0; mask < 1 << holders.length; mask++) {
    const save = { flags: { shaft: 1 }, joined: {}, record: {}, packs: [], roster: {}, found: {} };
    holders.forEach((ch, k) => { if (mask & (1 << k)) grant(save, ch); });
    const text = JSON.stringify(EN.COUNCIL.intro(ctx(save))).toLowerCase(), line = (text.match(/"([^"]*i found myself)/) || [])[1] || '';
    for (const id of REGALIA) assert.equal(line.includes(`the ${id}`) || line.startsWith(id), !EN.regalia(save).includes(id), `mask ${mask}: ${id}`);
  }
});

test('no story item a chapter gives can be sold', () => {
  for (const r of rewarded) assert.equal(canSell({ id: r.item }), false, r.item);
});
