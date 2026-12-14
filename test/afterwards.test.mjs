// Afterwards (afterwards.js): a card for everyone who marched, whether they came home or not.
import test from 'node:test';
import assert from 'node:assert/strict';
import { afterwards, AFTER, PAIRED, placeOf } from '../afterwards.js';
import { SUPPORTS, keyOf } from '../supports.js';

const T = 'Tobin the Drover', MAUD = 'Maud Fenner', ANSEL = 'Brother Ansel', Y = 'Dame Ysolde Marr';
const titles = (save) => afterwards(save).map((c) => c.title);

test('a short march: the three who were always there, and nobody who never joined', () => {
  assert.deepEqual(titles({}), ['Maud Fenner', 'Ansel', 'Tobin']);
  assert.deepEqual(titles({ flags: { greywater: 1 }, joined: { 'Kit Sallow': 1 }, bands: { b4: { fate: 'joined' } } }),
    ['Maud Fenner', 'Ansel', 'Tobin', 'Tamsin Hale', 'Corlis', 'Kit Sallow', 'Bram Tolley']);
});

test('everyone has a life and a death written, and none of it is about the regalia', () => {
  for (const [n, a] of Object.entries(AFTER)) {
    assert.ok(a.as && a.lived && a.fell, n);
    for (const t of [a.lived, a.fell, a.alone, ...Object.values(a.with || {})]) if (t) assert.ok(!/\b(crown|throne|star|sceptre|regalia)\b/i.test(t), t);
  }
  for (const k of Object.keys(PAIRED)) assert.ok(SUPPORTS.some((p) => p.key === k), k);
});

test('the fallen get their place and what they left undone', () => {
  const [maud] = afterwards({ roster: { [MAUD]: { fallen: true, fellAt: 'avel' } } });
  assert.deepEqual([maud.fell, maud.text], ['Avel', 'She never saw the sea.']);
  assert.equal(placeOf('band'), 'the road');
  assert.equal(placeOf('deep2'), 'the lamp-house');
});

test('two at A share a card; someone in two such pairs goes with whoever they fought beside more', () => {
  const save = { flags: { greywater: 1 }, bonds: { [keyOf(MAUD, T)]: { pts: 40, rank: 3 }, [keyOf(T, 'Corlis')]: { pts: 30, rank: 3 } } };
  const cards = afterwards(save);
  assert.deepEqual(cards.map((c) => c.title), ['Maud Fenner and Tobin', 'Ansel', 'Tamsin Hale', 'Corlis']);
  assert.equal(cards[0].text, PAIRED[keyOf(MAUD, T)]);
  save.bonds[keyOf(MAUD, T)].rank = 2; // only B: Tobin goes with Corlis instead
  assert.deepEqual(titles(save), ['Maud Fenner', 'Ansel', 'Tobin and Corlis', 'Tamsin Hale']);
  save.roster = { Corlis: { fallen: true } }; // and not with the dead
  assert.deepEqual(titles(save), ['Maud Fenner', 'Ansel', 'Tobin', 'Tamsin Hale', 'Corlis']);
});

test("an A support with Garran or Wren adds a sentence; Ysolde's step depends on whether Garran lived", () => {
  const G = 'Sir Garran Vale';
  const [maud] = afterwards({ bonds: { [keyOf(G, MAUD)]: { pts: 30, rank: 3 } } });
  assert.match(maud.text, /owes her an egg/);
  const y = (save) => afterwards({ joined: { [Y]: 1 }, ...save }).find((c) => c.title === 'Ysolde Marr').text;
  assert.match(y({}), /with Garran/);
  assert.match(y({ roster: { [G]: { fallen: true } } }), /Nobody else does/);
});
