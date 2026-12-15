// The College hub walked on the battle's own ground (docs/EXPLORATION_PLAN.md, the Avel pilot): Wren can reach the way
// out, everyone she can talk to and everything she can look at, before the fire and after it, however it went.
import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {}, tiles: {} };
const { ROOM, placeOf } = await import('../charter.js');
const AV = await import('../rules/avel-place.js');

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const ctxFor = (burned) => ({ flags: burned ? { avel: 1, lamps: 1 } : {}, found: burned ? { av: { burned, carried: [] } } : {}, save: {}, w: new Set() });

/** what Wren can reach from the start, and how many steps each tile is */
function walk(c) {
  const { grid } = placeOf(c), W = grid[0].length, H = grid.length;
  const people = ROOM.npcs.filter((n) => !n.when || n.when(c)).flatMap((n) => [n.at, ...(n.with || []).map((w) => w.at)]);
  const solid = (x, y) => x < 0 || y < 0 || x >= W || y >= H || ROOM.solid.includes(grid[y][x]) || people.some(([a, b]) => a === x && b === y);
  const dist = new Map([[`${ROOM.start}`, 0]]), q = [ROOM.start];
  while (q.length) {
    const [x, y] = q.shift(), d = dist.get(`${x},${y}`);
    for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (solid(nx, ny) || dist.has(`${nx},${ny}`)) continue; dist.set(`${nx},${ny}`, d + 1); q.push([nx, ny]); }
  }
  const beside = ([x, y]) => Math.min(...DIRS.map(([dx, dy]) => dist.get(`${x + dx},${y + dy}`) ?? Infinity));
  return { grid, people, solid, dist, beside };
}

for (const [label, burned] of [['the evening before', null], ['after, nothing burned', []], ['after, every hall burned', AV.HALL_KEYS], ['after, two halls', ['scripture', 'letter']]]) {
  test(`the College hub, ${label}: the way out, everyone and everything can be reached`, () => {
    const c = ctxFor(burned), { grid, solid, dist, beside, people } = walk(c);
    assert.equal(grid.length, AV.TH); assert.equal(grid[0].length, AV.TW);
    assert.ok(!solid(...ROOM.start), 'Wren starts on open ground');
    assert.equal(grid[AV.HUB.exit[1]][AV.HUB.exit[0]], 'g'); assert.ok(dist.has(`${AV.HUB.exit}`), 'the Avel road out');
    for (const at of people) {
      assert.ok(!ROOM.solid.includes(grid[at[1]][at[0]]), `someone stands on open ground at ${at}`);
      assert.ok(beside(at) < Infinity, `someone at ${at} can be reached`);
    }
    for (const t of ROOM.things) for (const at of t.at) assert.ok(beside(at) < Infinity || dist.has(`${at}`), `${t.id} at ${at} can be reached`);
  });
}

test('the hub after shows the halls the battle burned, on the ground the battle burned them on', () => {
  const after = placeOf(ctxFor(['chronicle'])).grid, before = placeOf(ctxFor(null)).grid;
  for (const [x, y] of AV.hallTiles('chronicle')) { assert.equal(before[y][x], 'v'); assert.equal(after[y][x], 'r'); }
  for (const [x, y] of AV.hallTiles('letter')) assert.equal(after[y][x], 'v', 'a hall the fire missed still stands');
});

test('the Nine Lamps keep their own fixed ground: every hall ash but the two rooms where people hide', () => {
  const lit = AV.LAMP_ROWS.join('').split('').filter((c) => c === 'v').length;
  assert.equal(lit, 2);
  const hide = [AV.places.greatHall.hide, AV.places.eastHall.hide];
  assert.deepEqual(AV.LAMP_ROWS, AV.burnRows(AV.HALL_KEYS).map((r, y) => [...r].map((c, x) => (hide.some(([a, b]) => a === x && b === y) ? 'v' : c)).join('')));
});

// ---------------------------------------------------------------- the College's own people (the twelfth review)
const { AVEL_PEOPLE, AVEL_THINGS, AVEL_LIFE } = await import('../charter.js');
const facts = (burned, carried) => ({ flags: { avel: 1 }, found: { av: { burned, carried } }, save: {}, w: new Set() });
const A = facts(['scripture', 'letter'], ['veyrian', 'chronicle', 'floor']), B = facts(['chronicle', 'scripture', 'letter'], []);
const text = (n, c) => n.lines(c).map((l) => l[1]).join(' ');
const here = (c) => ROOM.npcs.filter((n) => !n.when || n.when(c));

for (const [label, c] of [['before', ctxFor(null)], ['after, nothing burned', ctxFor([])], ['after A', A], ['after B', B], ['after, every hall', ctxFor(AV.HALL_KEYS)]]) {
  test(`the College's people, ${label}: everyone stands and walks on open ground, a tile at a time`, () => {
    const { grid } = placeOf(c);
    for (const n of here(c)) {
      for (const [x, y] of [n.at, ...(n.with || []).map((w) => w.at), ...(n.route || [])]) assert.ok(!ROOM.solid.includes(grid[y][x]), `${n.id} at ${x},${y}`);
      if (n.route) { assert.deepEqual(n.route[0], n.at, `${n.id} starts its round where it stands`); n.route.forEach((p, i) => { const q = n.route[(i + 1) % n.route.length]; assert.equal(Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]), 1, `${n.id} steps a tile at a time`); }); }
    }
    const ids = here(c).map((n) => n.id), at = here(c).flatMap((n) => [n.at, ...(n.with || []).map((w) => w.at)]).map(String);
    assert.equal(new Set(at).size, at.length, 'nobody stands where somebody else does');
    assert.ok(ids.includes('cook') && ids.includes('reader'), 'the cook and the reader are always there');
  });
}

test("what the walk shows of the battle is where the battle has it: each account in its hall, the cistern wheel", async () => {
  const { CHAPTERS } = await import('../rules/campaign.js'), { ACCOUNTS } = await import('../charter.js');
  const visits = CHAPTERS.find((ch) => ch.id === 'avel').scenario.visits;
  const a = (k) => AV.places[AV.HALLS.find((h) => h.key === k).place].account, d = (k) => AV.hallDoor(k);
  for (const k of AV.HALL_KEYS) assert.deepEqual(visits.find((v) => ACCOUNTS[v.title] === k).at, a(k), `${k}: the account lies where the battle's visit is`);
  // what the doors say: left of the door; up the nave, near the far end; straight back; straight in
  assert.deepEqual(a('chronicle'), [d('chronicle')[0] - 1, d('chronicle')[1]]); assert.ok(/left of the door/.test(AVEL_LIFE.doors.chronicle[1]));
  assert.equal(a('scripture')[0], d('scripture')[0]); assert.ok(d('scripture')[1] - a('scripture')[1] >= 2); assert.ok(/near the far end/.test(AVEL_LIFE.doors.scripture[1]));
  assert.equal(a('veyrian')[0], d('veyrian')[0]); assert.ok(a('veyrian')[1] < d('veyrian')[1]); assert.ok(/straight back/.test(AVEL_LIFE.doors.veyrian[1]));
  assert.deepEqual(a('letter'), [d('letter')[0], d('letter')[1] - 1]); assert.ok(/straight in from the door/.test(AVEL_LIFE.doors.letter[1]));
  // the wheel the hub shows is the battle's
  assert.deepEqual(AV.POINTS.wheel, AV.places.cisternWheel.at);
});

test('after the fire, people answer to what it did: A (the crown\'s hall stood) and B (it burned, nothing carried)', () => {
  const ids = (c) => here(c).map((n) => n.id);
  assert.ok(ids(A).includes('oldscholar') && !ids(A).includes('oldscholar2'), 'A: the old scholar is back on his bench');
  assert.match(text(ROOM.npcs.find((n) => n.id === 'oldscholar'), A), /Line nine hundred and four/);
  assert.ok(ids(B).includes('oldscholar2') && !ids(B).includes('oldscholar'), "B: he is in the ash of the crown's hall");
  assert.match(text(ROOM.npcs.find((n) => n.id === 'oldscholar2'), B), /corner of a page/);
  // the hall and what was in it are two facts: burned, but its account carried out
  assert.match(text(ROOM.npcs.find((n) => n.id === 'oldscholar2'), facts(['chronicle'], ['chronicle'])), /carried out the Chronicle/);
  for (const c of [A, B]) {
    assert.ok(ids(c).includes('students-veyrian'), 'the students camp by the Veyrian hall, which stood both times');
    assert.ok(ids(c).includes('lecturer2') && ids(c).includes('gardener2'), 'sorting leaves, and an infirmary in the garden');
    assert.match(text(ROOM.npcs.find((n) => n.id === 'reader'), c), /never going back/);
  }
  assert.match(text(ROOM.npcs.find((n) => n.id === 'lecturer2'), A), /taller than I dared/); // three carried
  assert.match(text(ROOM.npcs.find((n) => n.id === 'lecturer2'), B), /keep the third pile/);
  assert.ok(ids(B).includes('students-veyrian') && ids(facts(['veyrian'], [])).includes('students-chronicle'), 'the first hall standing');
  assert.ok(ids(facts(AV.HALL_KEYS, [])).includes('students-none'), 'or the refectory');
});

test('every new thing to look at is one of four kinds, most of them just the place', () => {
  const kinds = AVEL_THINGS.map((t) => t.kind);
  for (const k of kinds) assert.ok(['observation', 'knowledge', 'utility', 'mystery'].includes(k));
  assert.ok(kinds.filter((k) => k === 'observation').length > kinds.length / 2);
  assert.ok(AVEL_PEOPLE.every((n) => n.lines && n.sprite), 'everyone speaks, and is drawn from art that exists');
});
