// The Square (Act III's first chapter), expanded (rules/wide-square.js): the chapter as game.js dresses it (square.js:
// the water-road, the Saltmere veterans, the oath, the founding, Avel), carried onto the new square, must find the same
// ground everywhere it names; the prisoner stays in the gateway with the ledge a flier reaches beside her; the columns
// come in where they did (the gate, the west and east streets); both fields' ways out are where the chapter says.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as OLD from '../rules/sqmap.js';
import * as SQ from '../rules/wide-square.js';
import { dress } from '../square.js';

const field = { remap: remapper({ xs: SQ.XS, ys: SQ.YS, moves: SQ.MOVES }), moved: SQ.MOVED };
const passable = (c) => Number.isFinite(E.COST.foot[c]);
const tile = (rows, [x, y]) => rows[y][x];
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || obj.name || 'a place' });
    else places(v, out);
  }
  return out;
}
// everything Act II can teach, at once: every addition square.js can make to the chapter
const SAVE = {
  record: { firstoath: true, relief: true, easterndate: true, edict: true, facing: true },
  leverage: { forestWay: true, accounts: ['a', 'b', 'c'] },
  joined: { 'Dame Ysolde Marr': true, 'Master Merrin Lisle': true },
  flags: { hollowway: true, harbour: true, lamps: true, exile: true }, lost: {},
};
const chapter = () => CHAPTERS.find((c) => c.id === 'square');

test('The Square, expanded: its shape, its armies, its two ways out', () => {
  const { ROWS, TW, TH } = SQ;
  assert.ok(TW >= 30 && TW <= 34 && TH >= 24 && TH <= 30, `${TW}×${TH}: about the directive's 32×28`);
  assert.equal(ROWS.length, TH); ROWS.forEach((r, y) => { assert.equal(r.length, TW, `row ${y}`); for (const c of r) assert.ok(E.TERRAIN[c], `row ${y}: "${c}"`); });
  for (const side of ['blue', 'red']) {
    const seen = new Set();
    for (const p of SQ.DEPLOY[side]) { assert.ok(passable(tile(ROWS, p)), `${side} slot ${p} on "${tile(ROWS, p)}"`); assert.ok(!seen.has(`${p}`), `${side} slot ${p} twice`); seen.add(`${p}`); }
  }
  const ch = chapter();
  assert.ok(SQ.DEPLOY.blue.length >= OLD.DEPLOY.blue.length && SQ.DEPLOY.red.length >= ch.red.length);
  // the way out by the west street is on the field's west edge, on the street; the water-road is the well-head
  assert.equal(SQ.KEEP.red[0], 0); assert.equal(tile(ROWS, SQ.KEEP.red), 'o');
  assert.deepEqual(SQ.KEEP_WELL.red, SQ.WELL); assert.equal(tile(ROWS, SQ.WELL), 'r');
  // every old landmark lands where the new field names it
  const R = field.remap;
  for (const k of ['SERA_AT', 'GATE', 'EXIT', 'WELL']) assert.deepEqual(R(...OLD[k]), SQ[k], k);
  for (const k of ['west', 'east']) assert.deepEqual(R(...OLD.STREETS[k]), SQ.STREETS[k], `the ${k} street`);
  OLD.DEPLOY.red.forEach((p, i) => assert.deepEqual(R(...p), SQ.DEPLOY.red[i], `red slot ${i}: the same post`));
});

test('The Square, expanded: the dressed chapter lands on the same ground', () => {
  for (const save of [{}, SAVE]) {
    const ch = dress(chapter(), save), before = places(ch), after = places(relocate(ch, field));
    assert.equal(after.length, before.length);
    before.forEach((b, i) => assert.equal(tile(SQ.ROWS, after[i].at), tile(OLD.ROWS, b.at), `${b.what}: ${b.at} -> ${after[i].at}`));
    // the columns come in on an edge or at the gate, where nothing stands in the way
    for (const r of relocate(ch, field).scenario.reinforce) {
      const [x, y] = r.at; assert.ok(passable(tile(SQ.ROWS, r.at)), `${r.tag} at ${r.at}`);
      assert.ok(x === 0 || x === SQ.TW - 1 || (x === SQ.GATE[0] && y === SQ.GATE[1]), `${r.tag} comes in at an edge or the gate: ${r.at}`);
    }
    // Seraphine is still in chains in the gateway, with the ledge a flier reaches beside her (the goal says so)
    const [sera] = relocate(ch, field).scenario.prisoners;
    assert.deepEqual(sera.at, SQ.SERA_AT);
    assert.equal(tile(SQ.ROWS, [sera.at[0] - 1, sera.at[1]]), 'R', 'the ledge beside her: only a flier');
    assert.equal(tile(SQ.ROWS, [sera.at[0], sera.at[1] - 1]), '#', 'the palace behind her');
  }
});

test('The Square, expanded: Seraphine can walk out either way, and the company can reach her', () => {
  // over the open ground, foot: the gateway reaches the west street and the well-head; the plaza reaches the gateway
  const { ROWS, TW, TH } = SQ, walk = (a) => { const d = new Map([[`${a}`, 0]]), q = [a];
    while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [x + dx, y + dy];
      if (n[0] < 0 || n[1] < 0 || n[0] >= TW || n[1] >= TH || d.has(`${n}`) || !passable(ROWS[n[1]][n[0]])) continue; d.set(`${n}`, d.get(`${x},${y}`) + 1); q.push(n); } }
    return d; };
  const fromSera = walk(SQ.SERA_AT), fromPlaza = walk(SQ.DEPLOY.blue[0]);
  for (const goal of [SQ.EXIT, SQ.WELL]) assert.ok(fromSera.has(`${goal}`), `Seraphine can reach ${goal}`);
  assert.ok(fromPlaza.get(`${SQ.SERA_AT}`) <= 18, `the plaza to the gateway: ${fromPlaza.get(`${SQ.SERA_AT}`)} steps, not a long walk`);
});
