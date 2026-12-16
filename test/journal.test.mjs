// The company's record as a journal of evidence (progress.js RECORD; the director, Dec 16): every entry is one of four
// kinds, says where it was found and by whom only as strings or null, and keeps the id a save already holds.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RECORD } from '../progress.js';

const KINDS = new Set(['document', 'inscription', 'artifact', 'testimony']);
// the ids saves hold (save.record[id] = 1): renaming one would orphan it in every save that found it
const IDS = ['charterlaw', 'thalenotes', 'coins', 'proclamations', 'tally', 'rubbing', 'cloak', 'plate', 'head', 'stone', 'survey', 'facing',
  'goldknots', 'silverknots', 'easternpay', 'easterndate', 'backtodoor', 'edict', 'summerpalace', 'chainkey', 'queenswoman', 'firstoath', 'relief',
  'regentsbill', 'edricroll', 'scraped', 'writehimout', 'physician', 'avelshelves', 'namesgone', 'stonechisel', 'facingout', 'firstcord',
  'askedkings', 'morvanepage', 'varo', 'unbroken', 'benchesin', 'theseat', 'hissonsits', 'punchedsuns', 'bannersoath', 'meetingtree',
  'fifthpage', 'copyistletter', 'weanswer', 'stoodaside', 'reed'];

test('every record entry is a piece of evidence of one of four kinds', () => {
  for (const [id, e] of Object.entries(RECORD)) {
    assert.ok(KINDS.has(e.kind), `${id}: kind ${e.kind}`);
    assert.equal(typeof e.name, 'string', `${id}: name`); assert.ok(e.name.length, `${id}: name`);
    assert.equal(typeof e.lore, 'string', `${id}: lore`); assert.ok(e.lore.length, `${id}: lore`);
    for (const k of ['where', 'by']) assert.ok(e[k] === null || (typeof e[k] === 'string' && e[k].length), `${id}: ${k}`);
    assert.deepEqual(Object.keys(e).filter((k) => k !== 'words').sort(), ['by', 'kind', 'lore', 'name', 'where'], `${id}: only the journal's fields`);
    if ('words' in e) { assert.equal(e.kind, 'inscription', `${id}: words are carved`); assert.ok(e.lore.includes(e.words), `${id}: the words are the text's own`); }
  }
});

test('the record keeps every id a save may hold', () => {
  for (const id of IDS) assert.ok(RECORD[id], `${id} is gone`);
});
