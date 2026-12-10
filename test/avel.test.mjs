// Act II, Avel (docs/AVEL_REVIEW.md): Merrin reads the accounts the company carried out of the fire, one a rest, at camp;
// each becomes leverage only once read.
import test from 'node:test';
import assert from 'node:assert/strict';
import { available, nextTalk } from '../company.js';

const camp = (carried, battles = 20) => ({ flags: { smoke: 1, greywater: 1, crownfall: 1 }, joined: { 'Master Merrin Lisle': 1 }, roster: {}, found: { av: { carried } }, chron: { firsts: {}, healedLow: {}, fell: {}, streak: 0, battles }, talks: {} });
const readings = (save) => available(save).filter((t) => t.id.startsWith('read:')).map((t) => t.id);
const hearReading = (save) => { for (;;) { const t = available(save)[0]; if (!t) return null; nextTalk(save); if (t.id.startsWith('read:')) return t.id; } };

test('Merrin reads only what was carried out, one account a rest, and each becomes leverage once read', () => {
  const save = camp(['chronicle', 'floor', 'veyrian']);
  assert.deepEqual(readings(save).sort(), ['read:chronicle']); // one offered at a time; the scorch lines aren't a book
  assert.equal((save.leverage || {}).accounts, undefined, 'carried but unread: no leverage yet');
  assert.equal(hearReading(save), 'read:chronicle');
  assert.deepEqual(save.leverage.accounts, ['chronicle']);
  assert.deepEqual(readings(save), [], 'one reading a rest');
  save.chron.battles++; // the next rest
  assert.equal(hearReading(save), 'read:veyrian');
  assert.deepEqual(save.leverage.accounts, ['chronicle', 'veyrian']);
});

test('no Merrin, no readings', () => {
  const save = camp(['chronicle']); delete save.joined;
  assert.deepEqual(readings(save), []);
});
