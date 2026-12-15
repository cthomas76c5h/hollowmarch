// Greywater (Chapter 2), expanded to 40×32 (rules/wide-greywater.js, docs/EXPANSION.md): the siege was written on the
// 20×11 field. Dressed as the game dresses it (game.js fightChapter: the old field's doors, then siege.js, the horn, the
// smugglers) and carried onto the new ground, everything it names must land on the same kind of ground, and the ground
// the siege changes (the moat, the low fields, the postern, the drawbridge) must be the right kind to change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import { SIEGE } from '../siege.js';
import * as GREY from '../rules/wide-greywater.js';

// (the helpers are test/wide.test.mjs's)
const rowsIn = (file, name = 'rows') => {
  const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), m = src.match(new RegExp(`${name} = \\[([^\\]]*)\\]`));
  return [...m[1].matchAll(/'([^']*)'/g)].map((x) => x[1]);
};
const field = (data, old) => ({ remap: remapper({ xs: data.XS, ys: data.YS, moves: data.MOVES }), moved: data.MOVED || {}, rows: data.ROWS, old });
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else places(v, out);
  }
  return out;
}
const passable = (c) => Number.isFinite(E.COST.foot[c]);

const OLD = rowsIn('greywater.js'), F = field(GREY, OLD), at = ([x, y]) => GREY.ROWS[y] && GREY.ROWS[y][x];
// fields.js: the old field's own doors for the campaign's visits (game.js applies them before it dresses the chapter)
const VISIT_AT = { 'The sluice-gate': [18, 7], 'The gate-stone': [16, 7], 'A tenant farm': [9, 9], "The miller's widow": [7, 2], 'A Lamp safehouse': [10, 4], "A fishers' hamlet": [17, 9] };
// lockhouse.js CREW (a browser module): Bryony's smugglers come up the sluice-mouth
const CREW_AT = JSON.parse(readFileSync(new URL('../lockhouse.js', import.meta.url), 'utf8').match(/export const CREW = \{[^]*?at: (\[[^\]]*\])/)[1]);
const HORN_AT = JSON.parse(readFileSync(new URL('../game.js', import.meta.url), 'utf8').match(/HORN_AT = \{ greywater: (\[[^\]]*\])/)[1]);

/** the chapter as game.js fights it: the doors, siege(ch), the horn and the smugglers */
function dressed() {
  const ch = CHAPTERS.find((c) => c.id === 'greywater');
  const s0 = { ...ch.scenario, visits: ch.scenario.visits.map((v) => ({ ...v, at: VISIT_AT[v.title] || v.at })), reinforce: ch.scenario.reinforce || [] };
  const red = ch.red.map((sp, k) => (k === 8 ? SIEGE.turncoat : sp));
  const s = { ...s0, visits: [...SIEGE.visits, SIEGE.postern, SIEGE.counting, ...s0.visits], shifts: [...(s0.shifts || []), ...SIEGE.shifts],
    reinforce: [...s0.reinforce, ...SIEGE.reinforce, { turn: 2, side: 'blue', at: CREW_AT, tag: 'lockcrew', units: [] }], horn: { at: HORN_AT, units: [] } };
  return { ...ch, red, scenario: s };
}

test('Greywater, expanded: its shape, and a slot for every soldier on both sides', () => {
  const { ROWS, TW, TH } = GREY;
  assert.equal(TW, 40); assert.equal(TH, 32); assert.equal(ROWS.length, TH);
  ROWS.forEach((r, y) => assert.equal(r.length, TW, `row ${y} is ${TW} wide`));
  for (const side of ['blue', 'red']) for (const p of GREY.DEPLOY[side]) assert.ok(passable(at(p)), `${side} slot ${p} stands on "${at(p)}"`);
  for (const side of ['blue', 'red']) assert.ok(passable(at(GREY.KEEP[side])), `${side} keep`);
  const ch = CHAPTERS.find((c) => c.id === 'greywater');
  assert.ok(GREY.DEPLOY.red.length >= ch.red.length, 'a slot for every one of Vantry\'s');
  assert.ok(GREY.DEPLOY.blue.length >= 11, 'the old field\'s eleven');
  assert.equal(at(GREY.KEEP.red), 'C', 'Vantry on his keep');
  assert.deepEqual(F.remap(15, 3), GREY.KEEP.red);
  assert.deepEqual(GREY.DEPLOY.red[8], F.remap(14, 7), 'Dunmore (the ninth) still at the bridge foot');
  for (const v of GREY.XS) assert.ok(v >= 0 && v < GREY.TW); for (const v of GREY.YS) assert.ok(v >= 0 && v < GREY.TH);
});

test('Greywater, expanded: the dressed siege lands every door, column and horn on the same ground', () => {
  const ch = dressed(), before = places(ch), after = places(relocate(ch, F));
  assert.equal(after.length, before.length);
  assert.ok(before.length >= 12, 'the siege\'s visits, the postern, the counting-house, the columns, the smugglers, the horn');
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at, was = OLD[oy][ox], now = GREY.ROWS[ny] && GREY.ROWS[ny][nx];
    assert.equal(now, was, `"${b.what}" was on "${was}" at ${ox},${oy}, is on "${now}" at ${nx},${ny}`);
  });
});

test('Greywater, expanded: the ground the siege changes is the right kind of ground', () => {
  const r = relocate(dressed(), F), sc = r.scenario, sh = (id) => sc.shifts.find((s) => s.id === id);
  const sluice = sc.visits.find((v) => v.title === 'The sluice-gate').shift, postern = sc.visits.find((v) => v.title === SIEGE.postern.title).shift;
  const talk = r.red[8].talk.shift;
  assert.ok(sluice.tiles.length >= 14 && sluice.tiles.every((p) => at(p) === '~'), 'the sluice drains moat');
  // the drained moat is the whole moat: no undrained tile of water between the castle wall and the fields
  const moat = new Set(sluice.tiles.map(String));
  for (let y = 0; y < 15; y++) for (let x = 18; x < 33; x++) if (at([x, y]) === '~' && (at([x + 1, y]) === '#' || at([x, y - 1]) === '#' || at([x + 2, y]) === '#' || at([x, y - 2]) === '#')) assert.ok(moat.has(`${x},${y}`), `moat ${x},${y} drains`);
  assert.ok(sh('rain').tiles.length >= 26 && sh('rain').tiles.every((p) => at(p) === '.'), 'the rain muds the low fields, not the roads');
  for (const s of [talk, sh('sortie'), sh('purse')]) assert.ok(s.tiles.length && s.tiles.every((p) => at(p) === '~'), `${s.id}: the drawbridge spans the moat`);
  assert.deepEqual(talk.tiles, sh('sortie').tiles);
  // the postern: stepping stones over the moat to a door in the curtain, from the ground where the lantern finds it
  const [px, py] = sc.visits.find((v) => v.title === SIEGE.postern.title).at;
  assert.ok(postern.tiles.slice(0, -1).every((p) => at(p) === '~') && at(postern.tiles.at(-1)) === '#', 'stones over water, then the door in the wall');
  assert.deepEqual(postern.tiles[0], [px + 1, py], 'the stones begin beside the lantern\'s find');
  // the bridge and the postern each reach from the field to the castle's flagstones
  const reach = (tiles) => tiles.some(([lx, ly]) => [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([dx, dy]) => ['o', 'C'].includes(at([lx + dx, ly + dy]))));
  assert.ok(reach(postern.tiles) && reach(sh('sortie').tiles), 'both ways in reach the courtyard');
  assert.deepEqual(GREY.MOVED.survey.map((p) => passable(at(p))), GREY.MOVED.survey.map(() => true), 'the survey\'s strand');
});
