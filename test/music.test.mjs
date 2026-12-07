// The score (stage/music.js): every voice of a track comes round together, and nothing is written out of reach.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SCORE } from '../stage/music.js';

const all = { ...SCORE.TRACKS, ...SCORE.STINGS };
test('every voice in a looping track is as long as the track, so the parts never drift apart', () => {
  for (const [id, T] of Object.entries(SCORE.TRACKS)) for (const v of T.voices) assert.equal(v.len, T.L, `${id}: a ${v.inst} voice is ${v.len} steps against ${T.L}`);
});
test('every note is an instrument the music has, in a sane range', () => {
  for (const [id, T] of Object.entries(all)) for (const v of T.voices) {
    assert.ok(SCORE.INST[v.inst], `${id}: no instrument ${v.inst}`);
    for (const [m] of v.at.values()) for (const k of [].concat(m)) if (v.inst !== 'drum' && v.inst !== 'tick') assert.ok(k >= 36 && k <= 96, `${id}: ${v.inst} note ${k}`);
  }
});
test('every track has something that always plays (layers only add to it)', () => {
  for (const [id, T] of Object.entries(SCORE.TRACKS)) assert.ok(T.voices.some((v) => !v.layer), id);
});
test("Hollowmarch's theme: sixteen bars of 6/8, starting and ending on D", () => {
  const steps = SCORE.HOME_TUNE.reduce((a, [, l]) => a + l, 0);
  assert.equal(steps, 16 * 6); assert.equal(SCORE.HOME_CHORDS.length, 16);
  assert.equal(SCORE.HOME_TUNE[0][0] % 12, 2); assert.equal(SCORE.HOME_TUNE.at(-1)[0] % 12, 2);
});
