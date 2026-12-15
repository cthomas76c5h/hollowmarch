// Crownfall Vale (Chapter 3), expanded (rules/wide-crownfall.js): the chapter as game.js dresses it (vale.js: the homes,
// Vantry's raiders, the meltwater; the Survey's road; the horn; the deserters), carried onto the new vale, must find the
// same ground everywhere it names, and its columns must come in on an edge, a road or a pass.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as CROWN from '../rules/wide-crownfall.js';
import { VALE } from '../vale.js';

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

// fields.js crownfall16: the old field's doors and its column entries; game.js HORN_AT, HIRED, SURVEY
const VISIT_AT = { 'Border shepherds': [6, 1], 'The old watch house': [7, 7], 'A Veyrian deserter': [16, 2], 'A hilltop shrine': [16, 8] };
const ENTRIES = [[8, 0], [0, 9], [8, 0], [0, 9]];
const HORN = [1, 7], SURVEY = [[9, 3], [7, 2], [10, 3]];
const HIRED = { turn: 3, side: 'blue', at: [1, 7], note: 'Petra Voss and her deserters come down a sheep-track behind the castle!', units: [] };

/** the chapter as fightChapter builds it on the old field, before the relocation */
function dressed() {
  const ch = CHAPTERS.find((c) => c.id === 'crownfall'), sc = ch.scenario;
  const visits = (sc.visits || []).map((v) => ({ ...v, at: VISIT_AT[v.title] || v.at }));
  const reinforce = (sc.reinforce || []).map((r, k) => ({ ...r, at: ENTRIES[k] || r.at }));
  const scenario = { ...sc, visits, homes: VALE.homes, reinforce: [...reinforce, VALE.raiders], shifts: [...(sc.shifts || []), VALE.flood(false)] };
  return { ...ch, scenario };
}

test('Crownfall, expanded: its shape, its armies, its keeps', () => {
  const { ROWS, TW, TH } = CROWN;
  assert.ok(TW >= 40 && TW <= 48 && TH >= 28 && TH <= 36, `${TW}×${TH} is a major battle's size`);
  assert.equal(ROWS.length, TH); ROWS.forEach((r, y) => assert.equal(r.length, TW, `row ${y}`));
  for (const side of ['blue', 'red']) for (const [x, y] of CROWN.DEPLOY[side]) assert.ok(passable(ROWS[y][x]), `${side} slot ${x},${y} on "${ROWS[y][x]}"`);
  assert.equal(ROWS[CROWN.KEEP.blue[1]][CROWN.KEEP.blue[0]], 'C', 'blue holds the castle keep');
  assert.equal(ROWS[CROWN.KEEP.red[1]][CROWN.KEEP.red[0]], 'F', "red's keep is the princess's pavilion");
  const ch = CHAPTERS.find((c) => c.id === 'crownfall');
  assert.ok(CROWN.DEPLOY.blue.length >= 9 && CROWN.DEPLOY.red.length >= ch.red.length);
});

test('Crownfall, expanded: homes, doors, the ford and the Survey land on the same ground', () => {
  const old = rowsIn('crownfall.js'), f = field(CROWN, old), ch = dressed();
  const columns = new Set(ch.scenario.reinforce);
  // the doors, the homes and the meltwater: the same kind of tile; the columns are checked for an entry below
  const named = { ...ch, scenario: { ...ch.scenario, reinforce: [] } };
  const before = places(named), after = places(relocate(named, f));
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at;
    assert.equal(f.rows[ny][nx], old[oy][ox], `"${b.what}" was on "${old[oy][ox]}" at ${ox},${oy}, is on "${f.rows[ny][nx]}" at ${nx},${ny}`);
  });
  const flood = relocate(ch, f).scenario.shifts.find((s) => s.id === 'flood');
  for (const [x, y] of flood.tiles) assert.equal(f.rows[y][x], 's', `the meltwater takes the ford at ${x},${y}`);
  assert.equal(flood.tiles.length, 2, 'both stones of the new ford');
  const sv = CROWN.MOVED.survey; assert.equal(sv.length, SURVEY.length);
  SURVEY.forEach(([x, y], k) => { const [nx, ny] = sv[k]; assert.equal(f.rows[ny][nx], old[y][x], `survey slot ${k}`); });
  assert.ok(columns.size >= 5);
});

test('Crownfall, expanded: columns, the horn and the deserters come in on an edge, a road or a pass', () => {
  const old = rowsIn('crownfall.js'), f = field(CROWN, old), ch = dressed();
  const all = [...relocate(ch, f).scenario.reinforce, relocate({ scenario: { horn: { at: HORN }, reinforce: [HIRED] } }, f).scenario.horn, ...relocate({ scenario: { reinforce: [HIRED] } }, f).scenario.reinforce];
  for (const r of all) {
    const [x, y] = r.at, c = f.rows[y][x];
    assert.ok(passable(c), `${r.note || r.tag || 'entry'} at ${x},${y} stands on "${c}"`);
    assert.ok(x === 0 || y === 0 || x === CROWN.TW - 1 || y === CROWN.TH - 1 || c === '-', `${x},${y} is an edge or a road`);
  }
  // the deserters' sheep-track: behind the castle, west of its wall
  const [hx, hy] = f.remap(...HIRED.at); assert.ok(hx < CROWN.KEEP.blue[0] && hy >= 11 && hy <= 17);
});

test('Crownfall, expanded: the head sits under the sisters\' scene', () => {
  const old = rowsIn('crownfall.js'), f = field(CROWN, old);
  for (const [x, y] of [[13, 7], [14, 7], [14, 8]]) { const [nx, ny] = f.remap(x, y); assert.equal(f.rows[ny][nx], 'r', `the head's rubble at ${nx},${ny}`); }
  const [vx, vy] = f.remap(136 / 16, 60 / 16); // HEAD_VIEW, through campfire.js: 10×5.6 tiles from here frame the head
  assert.ok(vx <= 24 && vx + 10 >= 26 && vy <= 16 && vy + 5.6 >= 18, `view at ${vx},${vy}`);
});
