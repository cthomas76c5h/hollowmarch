// The canonical campaign (docs/CAMPAIGN_INVENTORY.md): every registered chapter is one the game can start, and
// chapters are numbered in the order this march plays them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHAPTERS, ACTS, chapterLabel } from '../rules/campaign.js';

test('the registry holds only the sixteen chapters the game starts, each with an act and a plain name', () => {
  assert.deepEqual(CHAPTERS.map((c) => c.id), ['prologue', 'smoke', 'greywater', 'crownfall', 'hollowwood', 'hollowway', 'avel', 'lamps',
    'exile', 'cassiel', 'harbour', 'throne', 'square', 'genealogist', 'processional', 'shaft']);
  const acts = new Set(ACTS.map((a) => a.n)), titles = new Set();
  for (const c of CHAPTERS) {
    assert.ok(acts.has(c.act), `${c.id}: act`);
    assert.doesNotMatch(c.title, /Chapter|Prologue|·/, `${c.id}: the number is the game's to give, not the registry's`);
    assert.ok(!titles.has(c.title), `${c.id}: a title used twice`); titles.add(c.title);
  }
});

test('every chapter is started somewhere in game.js', () => {
  const src = readFileSync(new URL('../game.js', import.meta.url), 'utf8');
  for (const c of CHAPTERS) {
    if (c.id === 'prologue') { assert.match(src, /c\.id === 'prologue'/); continue; }
    assert.ok(src.includes(`startChapter('${c.id}'`) || src.includes(`chapter: '${c.id}'`) || readFileSync(new URL('../world.js', import.meta.url), 'utf8').includes(`chapter: '${c.id}'`), c.id);
  }
});

test('chapter numbers follow the order played, whatever the region order', () => {
  assert.equal(chapterLabel('prologue', {}), 'Prologue');
  assert.equal(chapterLabel('smoke', {}), 'Chapter 1');
  const act1 = { smoke: true, greywater: true, crownfall: true };
  assert.equal(chapterLabel('cassiel', act1), 'Chapter 4');
  assert.equal(chapterLabel('avel', act1), 'Chapter 4');
  assert.equal(chapterLabel('avel', { ...act1, cassiel: true, harbour: true }), 'Chapter 6');
  assert.equal(chapterLabel('avel', { ...act1, avel: true }), 'Chapter 4', 'a chapter does not count itself when replayed');
});
