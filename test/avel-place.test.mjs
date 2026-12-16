// The canonical Avel (rules/avel-place.js; docs/DIRECTION.md, "The Avel vertical slice"): its continuity contract.
// C2 is Avel's only geography. Both battles, dressed as the game dresses them with every find, name only its places,
// gates and crossings; the run is crossed only at the bridge and the two fords; the fire keeps its clock; the hub walks
// the same ground and remembers what burned; and a battle on it replays exactly from its seed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import * as avel from '../rules/avel-place.js';

globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {}, tiles: {} };
const CH = await import('../charter.js');

const { ROWS, LAMP_ROWS, TW, TH, places, crossings, gates, fire } = avel;
const at = (rows, [x, y]) => rows[y] && rows[y][x];
const key = (p) => `${p}`;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
/** the cheapest moves from a tile for a kind of mover (the engine's own costs), with some tiles held */
function reach(rows, from, mv = 'foot', held = []) {
  const no = new Set(held.map(key)), D = new Map([[key(from), 0]]), q = [[0, from]];
  while (q.length) {
    q.sort((a, b) => a[0] - b[0]); const [d, [x, y]] = q.shift();
    if (d > D.get(`${x},${y}`)) continue;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, c = at(rows, [nx, ny]), cost = c == null ? Infinity : E.COST[mv][c];
      if (!Number.isFinite(cost) || no.has(`${nx},${ny}`) || d + cost >= (D.get(`${nx},${ny}`) ?? Infinity)) continue;
      D.set(`${nx},${ny}`, d + cost); q.push([d + cost, [nx, ny]]);
    }
  }
  return D;
}
/** the fire's step at each tile it can reach, a tile a turn through what burns (engine FLAMMABLE) */
function burn(rows, line) {
  const ok = (x, y) => rows[y] && E.FLAMMABLE.has(rows[y][x]);
  const d = new Map(line.filter(([x, y]) => ok(x, y)).map((p) => [key(p), 0])), q = [...d.keys()];
  for (let k = 0; k < q.length; k++) {
    const [x, y] = q[k].split(',').map(Number);
    for (const [dx, dy] of DIRS) if (ok(x + dx, y + dy) && !d.has(`${x + dx},${y + dy}`)) { d.set(`${x + dx},${y + dy}`, d.get(q[k]) + 1); q.push(`${x + dx},${y + dy}`); }
  }
  return d;
}
const chapter = (id) => CHAPTERS.find((c) => c.id === id);
/** Sanctuary as the game fights it with every find (charter.js dress): the cistern, the truce, Tull, the census roll,
 *  Wenna's bar; then with the guides on the road instead */
const every = { found: { avCistern: 1, avTull: 1, avKnot: 1, avBar: 1 }, leverage: { ledgers: 1 }, bands: {} };
const sanctuary = (save = every) => CH.dress(chapter('avel'), save);
const nine = () => CH.lampsDress(chapter('lamps'), { found: { av: { carried: [], calder: 'fled' } } });
/** every tile a chapter names */
function named(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => named(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else if (k === 'at' && Array.isArray(v) && Array.isArray(v[0])) v.forEach((p) => out.push({ at: p, what: 'the fire line' }));
    else named(v, out);
  }
  return out;
}
/** every point the place gives a name to */
const LANDMARKS = new Set([
  ...Object.values(places).flatMap((p) => [p.account, p.at, p.hide, p.census].filter(Boolean)),
  ...Object.values(gates), ...Object.values(avel.NIGHT_GATES), ...avel.LAMP_POSTS, ...fire.line,
].map(key));

test('Avel is one place: C2, 32×26, and both battles and the engine fight on it', () => {
  assert.equal(ROWS.length, TH); ROWS.forEach((r, y) => assert.equal(r.length, TW, `row ${y}`));
  assert.equal(LAMP_ROWS.length, TH);
  assert.deepEqual(E.MAPS.avel.rows, ROWS);
  // the Nine Lamps fight on the College only: a window on the same ground, cut, never redrawn (docs/MAP_SCALE_REVIEW.md)
  const Wn = avel.LAMPS_WINDOW; assert.deepEqual(E.MAPS.lamps.rows, avel.LAMPS_FIELD_ROWS);
  assert.equal(avel.LAMPS_FIELD_ROWS.length, Wn.h); avel.LAMPS_FIELD_ROWS.forEach((r, y) => assert.equal(r, LAMP_ROWS[y + Wn.y].slice(Wn.x, Wn.x + Wn.w)));
  // the next night differs only where halls stood: ash, but for the two rooms with people in them
  ROWS.forEach((r, y) => [...r].forEach((c, x) => { if (c !== LAMP_ROWS[y][x]) { assert.equal(c, 'v'); assert.equal(LAMP_ROWS[y][x], 'r'); } }));
  assert.deepEqual([places.greatHall.hide, places.eastHall.hide].map((p) => at(LAMP_ROWS, p)), ['v', 'v']);
  assert.equal(LAMP_ROWS.join('').split('v').length - 1, 2, 'only those two');
  // nothing is carried from an older map
  for (const f of ['rules/avmap.js', 'rules/wide-avel.js', 'avel.js']) assert.ok(!existsSync(new URL(`../${f}`, import.meta.url)), `${f} is gone`);
});

test('both battles name only Avel\'s places, gates and crossings, and stand them on the right ground', () => {
  for (const [name, ch, rows, back] of [['Sanctuary', sanctuary(), ROWS, (p) => p], ['Sanctuary, the guides on the road', sanctuary({ found: {}, bands: {} }), ROWS, (p) => p], ['the Nine Lamps', nine(), avel.LAMPS_FIELD_ROWS, ([x, y]) => [x + avel.LAMPS_WINDOW.x, y + avel.LAMPS_WINDOW.y]]]) {
    for (const { at: p, what } of named(ch.scenario)) {
      assert.ok(LANDMARKS.has(key(back(p))), `${name}: "${what}" at ${p} is one of Avel's named points`);
      assert.ok(Number.isFinite(E.COST.foot[at(rows, p)]) || at(rows, p) === 'C', `${name}: "${what}" at ${p} can be stood on ("${at(rows, p)}")`);
    }
  }
  const s = sanctuary().scenario;
  assert.deepEqual(s.fire.at, fire.line);
  const accounts = Object.fromEntries(s.visits.filter((v) => CH.ACCOUNTS[v.title]).map((v) => [CH.ACCOUNTS[v.title], v.at]));
  assert.deepEqual(accounts, { chronicle: places.greatHall.account, scripture: places.library.account, veyrian: places.veyrianHall.account,
    letter: places.eastHall.account, floor: places.northLamp.at, census: places.readingRoom.census });
  for (const k of avel.HALL_KEYS) assert.ok(avel.hallTiles(k).some((p) => key(p) === key(accounts[k])), `the ${k} account lies inside its own hall`);
  const wheel = s.visits.find((v) => v.title === 'The cistern wheel');
  assert.deepEqual(wheel.at, places.cisternWheel.at); assert.deepEqual(wheel.shift.tiles, fire.cistern);
  // both battles reference the same lamps: the scorch lines and the south plinth on the first night are the lamps of the second
  const n = nine().scenario.visits;
  assert.deepEqual(n.filter((v) => v.kindle).map((v) => v.at), avel.LAMP_POSTS.map(avel.lampsAt));
  assert.deepEqual(s.visits.find((v) => v.title === 'The south lamp-plinth').at, places.southLamp.at);
  assert.deepEqual(['The north-west hall', 'The south-east hall'].map((t) => n.find((v) => v.title === t).at), [places.greatHall.hide, places.eastHall.hide].map(avel.lampsAt));
  // Wenna's bar holds the north-west gate: only the south-west guides come
  const g = sanctuary({ found: { avBar: 1 }, bands: {} }).scenario.reinforce.filter((r) => r.tag === 'guides');
  assert.deepEqual(g.map((r) => r.at), [gates.southWest]);
});

test('the run is crossed only at the bridge and the two fords, and they keep their rules', () => {
  const all = [...crossings.bridge, ...crossings.northFord, ...crossings.southFord];
  assert.deepEqual(crossings.bridge.map((p) => at(ROWS, p)), ['=', '=', '=', '=']);
  assert.deepEqual([...crossings.northFord, ...crossings.southFord].map((p) => at(ROWS, p)), ['s', 's', 's', 's']);
  const east = places.readingRoom.census; // a tile inside the College
  for (const mv of ['foot', 'armor', 'horse']) assert.equal(reach(ROWS, gates.road, mv, all).has(key(east)), false, `${mv}: no way over the run but its crossings`);
  // the fords: foot 3, armour 4, never a horse; the bridge is the horses' only way, and holding it shuts them out
  assert.deepEqual(['foot', 'armor', 'horse'].map((mv) => E.COST[mv].s), [3, 4, Infinity]);
  assert.deepEqual(['foot', 'armor', 'horse'].map((mv) => E.COST[mv]['=']), [1, 1, 1]);
  assert.ok(reach(ROWS, gates.road, 'horse').has(key(places.forecourt.at)));
  assert.equal(reach(ROWS, gates.road, 'horse', crossings.bridge).has(key(places.forecourt.at)), false, 'the bridge held, no horse crosses');
  assert.ok(reach(ROWS, gates.road, 'foot', crossings.bridge).has(key(places.forecourt.at)), 'the bridge held, the fords still take a man on foot');
});

test('every objective and entrance can be reached from where the company stands, as intended', () => {
  const s = sanctuary(), blue = avel.SANCTUARY.deploy.blue[0], foot = reach(ROWS, blue);
  const beside = (D, p) => D.has(key(p)) || DIRS.some(([dx, dy]) => D.has(`${p[0] + dx},${p[1] + dy}`));
  for (const v of s.scenario.visits) assert.ok(beside(foot, v.at), `Sanctuary: "${v.title}" at ${v.at}`);
  for (const r of s.scenario.reinforce) assert.ok(Number.isFinite(E.COST.foot[at(ROWS, r.at)]), `a column at ${r.at} comes in on open ground`);
  const LF = avel.LAMPS_FIELD_ROWS, n = nine(), merrin = reach(LF, avel.lampsAt(avel.NIGHT.deploy.blue[0]));
  for (const v of n.scenario.visits) assert.ok(beside(merrin, v.at), `the Nine Lamps: "${v.title}" at ${v.at}`);
  for (const r of n.scenario.reinforce) assert.ok(Number.isFinite(E.COST.horse[at(LF, r.at)]), `a wave at ${r.at} can bring horses in`);
  for (const [mapId, rows] of [['avel', ROWS], ['lamps', LF]]) for (const side of ['blue', 'red']) {
    const d = E.MAPS[mapId].deploy[side];
    assert.equal(new Set(d.map(key)).size, d.length, `${mapId} ${side}: no two on one tile`);
    for (const p of d) assert.ok(Number.isFinite(E.COST.foot[at(rows, p)]), `${mapId} ${side} slot ${p} on "${at(rows, p)}"`);
  }
  assert.equal(at(ROWS, avel.SANCTUARY.keep.red), 'C', 'the Inquisitor keeps the stair-house');
  assert.equal(avel.SANCTUARY.deploy.blue.length, chapter('avel').blue.length + 2, 'room for the company and two more');
  assert.ok(avel.SANCTUARY.deploy.red.length >= chapter('avel').red.length && avel.NIGHT.deploy.red.length >= chapter('lamps').red.length);
});

test('the fire keeps its clock: lit on turn 2, both east accounts six steps in, the cistern stops it', () => {
  const s = chapter('avel');
  // the deadlines are the chapters' own; the torches from turn 5 since the first refinement pass (docs/REFINEMENT_1.md: at 2, a complete rescue was impossible)
  assert.deepEqual({ turn: s.scenario.fire.turn, burn: s.scenario.fire.burn, dmg: s.scenario.fire.dmg, raze: s.scenario.raze, limit: s.rules.turnLimit }, { turn: 2, burn: 2, dmg: 5, raze: 5, limit: 12 });
  assert.deepEqual(s.scenario.reinforce.map((r) => [r.tag, r.turn]), [['guides', 4], ['guides', 4], ['riders', 6]]);
  const l = chapter('lamps');
  assert.equal(l.rules.turnLimit, 14);
  assert.deepEqual(l.scenario.visits.filter((v) => v.cry).map((v) => v.until), [5, 6]);
  // on the College only, the west road's pairs come up at the fords a turn later (their walk across the town); the terraces' on time
  assert.deepEqual(l.scenario.reinforce.map((r) => r.turn), [3, 4, 5, 5, 7, 7, 9, 9, 11]);
  for (const p of fire.line) assert.equal(at(ROWS, p), 'f', `lit in birch at ${p}`);
  const d = burn(ROWS, fire.line);
  assert.equal(d.get(key(places.library.account)), 6, 'the Scripture: six steps, as on the field it was written for');
  assert.equal(d.get(key(places.eastHall.account)), 6, "the survivor's letter: six steps");
  assert.equal(d.has(key(places.greatHall.account)), false, "the crown's hall: only a torch");
  assert.equal(d.has(key(places.veyrianHall.account)), false, 'the Veyrian hall, across the run: only a torch');
  const wet = ROWS.map((r, y) => [...r].map((c, x) => (fire.cistern.some(([a, b]) => a === x && b === y) ? 's' : c)).join(''));
  assert.ok(fire.cistern.every((p) => at(ROWS, p) === 'f'), 'the cistern floods birch');
  assert.ok(![...burn(wet, fire.line).keys()].some((k) => at(wet, k.split(',').map(Number)) === 'v'), 'flooded, no hall burns by the fire');
});

test('a torch never burns more than the fire line would: every reachable fire state is the old field\'s', () => {
  // A torch-bearer lights a hall only where its account is (engine raze: a visit's tile), from turn 5; the fire is lit
  // on turn 2; anything more than 10 steps out cannot burn by the end of turn 12. On the field Avel was written for, no
  // torch fire reached another hall in that time; here, cistern open, the same holds, and cistern shut, a torch fire
  // reaches the other east hall no sooner than the fire line already does
  const accounts = Object.fromEntries(Object.values(places).filter((p) => p.key).map((p) => [p.key, p.account]));
  const wet = ROWS.map((r, y) => [...r].map((c, x) => (fire.cistern.some(([a, b]) => a === x && b === y) ? 's' : c)).join(''));
  const line = burn(ROWS, fire.line), first = (d, k) => Math.min(...avel.hallTiles(k).map((p) => d.get(key(p)) ?? Infinity));
  for (const src of avel.HALL_KEYS) for (const k of avel.HALL_KEYS) {
    if (k === src) continue;
    assert.ok(first(burn(wet, [accounts[src]]), k) > 10, `cistern open: a torch in the ${src} hall never reaches the ${k} hall`);
    const d = first(burn(ROWS, [accounts[src]]), k);
    assert.ok(d > 10 || d >= first(line, k), `cistern shut: a torch in the ${src} hall reaches the ${k} hall no sooner than the fire line`);
  }
});

test('the College keeps its everyday buildings: the cells, the refectory, the workshop, the storehouse', () => {
  for (const b of avel.HOUSES) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) assert.ok(ROWS[y][x] === '#' || (b.passage && ROWS[y][x] === 'o'), `a house stands on wall at ${x},${y} (or its passage)`);
  assert.ok(avel.HOUSES.some((b) => b.cells), 'the cells');
  assert.ok(avel.HOUSES.filter((b) => b.chimney).length === 1, 'the refectory');
  assert.ok(avel.HOUSES.length >= 6, 'the bell tower, the south range, the refectory, the cells, the workshop, the storehouse');
});

test('what the fire took stays taken: the battle\'s ground is read once, and the hub after shows it', () => {
  // a Sanctuary that ended with the east hall alight and the library's north end in ash
  const t = [...ROWS.join('')], w = TW;
  for (const [x, y] of avel.hallTiles('letter')) t[y * w + x] = 'b';
  t[8 * w + 24] = 'a';
  const B = { M: { w, h: TH, t: t.join('') }, units: [], reason: 'survive', turn: 12, visits: {} };
  const save = {};
  const res = CH.outcome(B, { visits: [['The Royal Chronicle']], talked: [] }, save);
  assert.deepEqual(res.burned, ['scripture', 'letter']);
  assert.deepEqual(save.found.av.carried, ['chronicle']);
  const { grid } = CH.placeOf({ flags: { avel: 1 }, found: save.found, save, w: new Set() });
  for (const k of ['scripture', 'letter']) for (const [x, y] of avel.hallTiles(k)) assert.equal(grid[y][x], 'r', `${k} is ash at ${x},${y}`);
  for (const [x, y] of avel.hallTiles('chronicle')) assert.equal(grid[y][x], 'v', 'the crown\'s hall stands');
});

test('a battle on the canonical ground replays exactly from its seed', () => {
  const run = () => {
    const ch = sanctuary();
    const B = E.newBattle({ map: 'avel', blue: ch.blue, red: ch.red, rules: ch.rules, scenario: { ...ch.scenario, promoteAt: Infinity }, seed: 7 });
    for (let n = 0; !B.over && B.turn <= 6 && n < 4000; n++) { const a = E.aiAction(B, E.POLICIES.tactician); if (a) E.apply(B, a); else E.endPhase(B); }
    return JSON.stringify({ t: B.M.t, turn: B.turn, units: B.units.map((u) => [u.name || u.cls, u.x, u.y, u.hp, !!u.dead]), visits: Object.keys(B.visits) });
  };
  const a = run();
  assert.equal(run(), a);
  assert.ok(a.includes('"turn":'));
});
