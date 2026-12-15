// The Upper Ferry (Thale's exile), expanded (rules/wide-exile.js): every place the chapter names, carried onto the new
// field, must find the same ground; the columns must come in where they came in (a landing, a path, an edge); Thale's
// door and the road west must still be his door and the road west. exile.js dress() changes only turns and the escort's
// speed (the rope, the beacon, the mule, the bounty men gone), never a coordinate, so the chapter as written is the test.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as EX from '../rules/wide-exile.js';
import * as TH from '../rules/thmap.js';

const OLD = TH.ROWS;
const field = { remap: remapper({ xs: EX.XS, ys: EX.YS, moves: EX.MOVES }), moved: EX.MOVED, rows: EX.ROWS };
const R = field.remap, tile = ([x, y]) => EX.ROWS[y][x], was = ([x, y]) => OLD[y][x];
const passable = (c) => Number.isFinite(E.COST.foot[c]);
const chapter = () => CHAPTERS.find((c) => c.id === 'exile');
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else places(v, out);
  }
  return out;
}

test('the Upper Ferry, expanded: its shape, its armies, its keeps', () => {
  assert.equal(EX.ROWS.length, EX.TH); EX.ROWS.forEach((r, y) => assert.equal(r.length, EX.TW, `row ${y}`));
  assert.ok(EX.TW >= 28 && EX.TW <= 36 && EX.TH >= 20 && EX.TH <= 26, `${EX.TW}×${EX.TH}`);
  const ch = chapter();
  assert.ok(EX.DEPLOY.blue.length >= ch.blue.length, 'a slot for each of the company');
  assert.ok(EX.DEPLOY.red.length >= ch.red.length, 'a slot for each hunter');
  for (const side of ['blue', 'red']) for (const p of EX.DEPLOY[side]) assert.ok(passable(tile(p)), `${side} slot ${p} on "${tile(p)}"`);
  const slots = [...EX.DEPLOY.blue, ...EX.DEPLOY.red].map(String); assert.equal(new Set(slots).size, slots.length, 'no two slots on one tile');
  for (const k of ['blue', 'red']) assert.ok(passable(tile(EX.KEEP[k])), `${k} keep`);
  // the company starts round the ferry-house, as it did: its slots are the old ones carried over
  assert.deepEqual(EX.DEPLOY.blue, TH.DEPLOY.blue.map(([x, y]) => R(x, y)));
});

test('the Upper Ferry, expanded: the landing, the path, the riders, the bounty men and the skiff land on the same ground', () => {
  const ch = chapter(), before = places(ch.scenario), after = places(relocate(ch.scenario, field));
  assert.equal(after.length, before.length);
  assert.ok(before.length >= 12, 'every boat, hunter, rider and bounty man');
  before.forEach((b, i) => assert.equal(tile(after[i].at), was(b.at), `"${b.what}" was on "${was(b.at)}" at ${b.at}, is on "${tile(after[i].at)}" at ${after[i].at}`));
  const by = (tag) => relocate(ch.scenario, field).reinforce.filter((r) => r.tag === tag).map((r) => String(r.at));
  assert.deepEqual([...new Set(by('ferry'))], [String(EX.LANDING)], 'the boats ground at the landing');
  assert.equal(tile(EX.LANDING), 'o');
  assert.deepEqual([...new Set(by('hunters'))], [String(EX.PATH)], 'the hunters come down the path');
  // as near the door as they were: the path is no farther from the house than it was (by steps)
  const d = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  assert.ok(d(EX.PATH, EX.HOUSE) <= d(TH.PATH, TH.HOUSE) + 1, 'the hunters are as close behind the house');
  assert.ok(d(EX.LANDING, [EX.LANDING[0], 7]) <= d(TH.LANDING, [TH.LANDING[0], 5]) + 1, 'the boats are as close to the road');
  for (const r of relocate(ch.scenario, field).reinforce) assert.ok(passable(tile(r.at)), `${r.tag} come in on "${tile(r.at)}"`);
  const riders = relocate(ch.scenario, field).reinforce.find((r) => r.tag === 'riders');
  assert.equal(riders.at[0], 0, 'the riders come up the road from the west edge');
  // the cache: widen (fields.js) carries it by MOVED.places, or by the remap
  const sk = { title: 'A drowned skiff', at: [2, 9] }, at = EX.MOVED.places[sk.title] || R(...sk.at);
  assert.equal(tile(at), was(sk.at), 'the skiff is still under the alders');
});

test("the Upper Ferry, expanded: Thale's door, and the road west off the field", () => {
  assert.equal(tile(R(...TH.HOUSE)), 'v', 'he starts at his own door');
  assert.deepEqual(R(...TH.HOUSE), EX.HOUSE);
  const exits = TH.EXIT.map(([x, y]) => R(x, y));
  exits.forEach((e, i) => { assert.equal(e[0], 0, 'on the west edge'); assert.equal(tile(e), was(TH.EXIT[i])); });
  assert.ok(exits.some((e) => tile(e) === '-'), 'the bank road leaves by one of them');
  // the road runs unbroken from his door to the edge, and it is not much longer than it was (the ten turns stand)
  const y = exits.find((e) => tile(e) === '-')[1];
  for (let x = 0; x < EX.HOUSE[0]; x++) assert.equal(EX.ROWS[y][x], '-', `road at ${x},${y}`);
  assert.ok(EX.HOUSE[0] <= TH.HOUSE[0] + 4, `${EX.HOUSE[0]} tiles of road against ${TH.HOUSE[0]}`);
});

// relocate (rules/wide.js) moves `at: [x, y]` and `tiles`; an escort's `at` is a list of places and its exits are
// `exit` (rules/campaign.js exile, hollowway). Until relocate carries those too, they are checked through the remap above.
test("the Upper Ferry, expanded: relocate carries the escort (Thale's door, the exits)", { todo: 'rules/wide.js relocate: carry escort.at (a list of places) and escort.exit' }, () => {
  const sc = relocate(chapter().scenario, field);
  assert.deepEqual(sc.escort.at, [EX.HOUSE]);
  assert.deepEqual(sc.escort.exit, TH.EXIT.map(([x, y]) => R(x, y)));
});
