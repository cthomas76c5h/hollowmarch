// The endings (endings.js): the council under the Star, the five endings, the spring. Every line fits one page; each
// ending is open only to a company that can make it; nobody absent speaks; the Throne is never voiced; whatever the
// ending, Wren calls Garran father (DIRECTION.md, "Protect"), at his step or, if he fell, at it anyway.
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
window.HM.Pix = window.HM.Pix || class {};
window.HM.check = window.HM.check || ((n, rows) => rows); // rooms.js checks its sprites as it loads
const EN = await import('../endings.js');
const FULL = { flags: { square: 1, exile: 1, hollowwood: 1, shaft: 1 }, joined: { Rook: 1, 'Master Merrin Lisle': 1 }, record: { copyistletter: 1, firstoath: 1, benchesin: 1 }, packs: [{ id: 'crown' }, { id: 'sceptre' }, { id: 'ring' }], roster: {}, found: {} };
const save = (o = {}) => ({ flags: { shaft: 1 }, joined: {}, record: {}, packs: [{ id: 'crown' }], roster: {}, found: {}, ...o });
const ctx = (sv) => ({ save: sv, found: sv.found, flags: sv.flags, w: new Set(['wren']) });
const every = (lines) => lines.forEach(([, l]) => assert.ok(typeof l === 'string' && l.length <= 115, l));

test('every ending, the council and the spring fit one page a line, for a full company and a thin one', () => {
  for (const sv of [structuredClone(FULL), save()]) {
    for (const e of EN.ENDINGS) every(e.lines(sv));
    const c = ctx(sv);
    for (const n of EN.COUNCIL.npcs) every(n.lines(c));
    every(EN.COUNCIL.intro(c));
    for (const k of EN.ENDINGS.map((e) => e.key)) { sv.flags.ending = k; every(EN.springIntro(sv)); for (const n of EN.SPRING.npcs) every(n.lines(ctx(sv))); }
  }
});

test('each ending is open only to a company that can make it', () => {
  const keys = (sv) => EN.choices(sv).map((e) => e.key);
  assert.deepEqual(keys(save()), ['queen', 'unasked', 'buried']);
  assert.deepEqual(keys(structuredClone(FULL)), ['queen', 'unasked', 'sister', 'buried', 'realm']);
  assert.ok(!keys(save({ flags: { shaft: 1, square: 1 }, roster: { 'Princess Seraphine': { fallen: 1 } }, lost: ['Princess Seraphine'] })).includes('sister'));
  assert.ok(!keys(save({ roster: { 'Tamsin Hale': { fallen: 1 } }, lost: ['Tamsin Hale'] })).includes('buried'), 'no College, no sealing');
  assert.ok(keys(save({ record: { weanswer: 1 } })).includes('realm'));
});

test('nobody absent speaks, and the Throne is never voiced', () => {
  const thin = save();
  for (const e of EN.ENDINGS) {
    const who = new Set(e.lines(thin).map(([w]) => w));
    for (const k of ['seraphine', 'rook', 'merrin', 'oswin']) assert.ok(!who.has(k), `${e.key}: ${k}`);
    for (const sv of [thin, structuredClone(FULL)]) assert.ok(!e.lines(sv).some(([w]) => w === 'throne'), e.key);
  }
  assert.ok(EN.COUNCIL.npcs.filter((n) => n.when(ctx(thin))).every((n) => !['seraphine', 'rook', 'merrin', 'thale'].includes(n.id)));
});

test('the well-head asks the choice, with "not yet" always there', () => {
  let got = null; const c = { ...ctx(structuredClone(FULL)), choose: (l, items) => { got = items; }, ending: () => {} };
  EN.COUNCIL.things.find((t) => t.id === 'well').after(c);
  assert.deepEqual(got.map(([l]) => l).slice(-1), ['not yet']); assert.equal(got.length, 6);
});

test('everyone in the council and the spring can be walked up to', () => {
  for (const room of [EN.COUNCIL, EN.SPRING]) {
    const G = room.grid, W = G[0].length, H = G.length, start = room.start, seen = new Set([start.join()]), q = [start];
    while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = `${nx},${ny}`;
      if (nx >= 0 && ny >= 0 && nx < W && ny < H && !seen.has(k) && !room.solid.includes(G[ny][nx])) { seen.add(k); q.push([nx, ny]); } } }
    for (const n of [...room.npcs, ...room.things]) { const at = n.at.length === 2 && typeof n.at[0] === 'number' ? [n.at] : n.at;
      assert.ok(at.some(([x, y]) => seen.has(`${x},${y}`) || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${x + dx},${y + dy}`))), `${room.id}: ${n.id}`); }
  }
});

test('whatever the ending, Wren calls Garran father', () => {
  const g = EN.SPRING.npcs.find((n) => n.id === 'garran-spring');
  assert.match(JSON.stringify(g.lines(ctx(save()))), /Father, then/);
  const gone = save({ roster: { 'Sir Garran Vale': { fallen: 1 } }, lost: ['Sir Garran Vale'] });
  assert.equal(g.when(ctx(gone)), false);
  const step = EN.SPRING.things.find((t) => t.id === 'step');
  assert.ok(step.when(ctx(gone))); assert.match(JSON.stringify(step.lines(ctx(gone))), /Father/);
  const c = ctx(save()); g.after(c, null); assert.equal(c.found.father, 1);
});

test('the spring remembers this campaign: Garran\'s line differs by ending and oath, and the father scene is whole in all', () => {
  const g = EN.SPRING.npcs.find((n) => n.id === 'garran-spring'), seen = new Set();
  for (const k of [...EN.ENDINGS.map((e) => e.key)]) for (const record of [{}, { firstoath: 1 }]) {
    const lines = g.lines(ctx(save({ flags: { shaft: 1, ending: k }, record })));
    assert.deepEqual(lines.slice(-2), [['wren', 'Father, then. Pass the bread.'], [null, 'He passes the bread.']], k);
    seen.add(JSON.stringify(lines[1]));
  }
  assert.ok(seen.size >= 5, 'one Garran line per ending, and the oath where the ending has none');
});

test('every ending shows a good and a cost; the realm\'s spring shows the old problem in a new form', () => {
  const sv = structuredClone(FULL), text = (k) => JSON.stringify(EN.endingOf(k).lines(sv));
  assert.match(text('queen'), /never see a fire/); assert.match(text('unasked'), /forbids crossings/);
  assert.match(text('sister'), /whose agreeing/); assert.match(text('buried'), /quarrel over fences/);
  assert.match(text('realm'), /eleven/); assert.equal(EN.endingOf('realm').lines(sv).slice(-1)[0][0], 'chancellor', 'Morvane has the last word');
  sv.flags.ending = 'realm'; assert.match(JSON.stringify(EN.springIntro(sv)), /haven't spoken/);
});

test('the rite\'s question is stated, so "I am" and "No one" both answer it; the regalia left behind are on the seat', () => {
  const sv = structuredClone(FULL);
  for (const k of ['queen', 'sister']) assert.match(JSON.stringify(EN.endingOf(k).lines(sv)), /Who answers for us\?/);
  const two = save({ packs: [{ id: 'crown' }, { id: 'ring' }] });
  assert.match(JSON.stringify(EN.COUNCIL.intro(ctx(two))), /The sceptre I found myself\. It is on the seat/);
  assert.ok(!/found myself/.test(JSON.stringify(EN.COUNCIL.intro(ctx(structuredClone(FULL))))));
  const sq = structuredClone(FULL), seraphine = EN.COUNCIL.npcs.find((n) => n.id === 'seraphine');
  assert.ok(!/at the quay/.test(JSON.stringify(seraphine.lines(ctx(sq)))));
  sq.found.askmeatbottom = 1; assert.match(JSON.stringify(seraphine.lines(ctx(sq))), /at the quay/);
});
