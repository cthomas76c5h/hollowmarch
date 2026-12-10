// Act III, depth 6: The King's Star (shaft.js). The floor of the shaft: the Star's light heals whoever bears the regalia
// (engine `bears`, outside the five slots) and burns everyone else, but not stone; the people in stone stand aside if
// the way above was crossed unbroken; Morvane's page lets Seraphine talk to him unwounded; Penn's word keeps the
// rearguard off the stair; every line fits one page and names only what the company saw.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { GAPS, SEAT, HAND_SEATSIDE, MORVANE_ASIDE } from '../rules/shmap.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const SH = await import('../shaft.js');
const ch = CHAPTERS.find((c) => c.id === 'shaft');
const base = (o = {}) => ({ flags: { hollowway: 1, harbour: 1 }, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, packs: [], ...o });
const morvane = (c) => c.red.find((u) => u.name === 'Chancellor Aurel Morvane');

test('regalia borne openly count for the light, the crown and the ring, and take no slot', () => {
  const B = E.newBattle({ map: 'shaft', blue: [{ name: 'Wren', cls: 'duelist', items: ['sword'], bears: ['crown', 'ring'] }, { name: 'Maud', cls: 'archer', items: ['bow'] }],
    red: [{ cls: 'warden', items: ['lance'], stay: true }], rules: { seize: 1, commander: false, economy: false, turnLimit: 10 }, scenario: { star: { axis: 'x', from: 0, to: 14, width: 3 }, depth: 4 } });
  const [w, m] = B.units; assert.equal(w.items.length, 1); assert.equal(E.regaliaOf(w), 2); assert.equal(E.regaliaOf(m), 0);
  assert.ok(E.inStar(B, 0, 5) && E.inStar(B, 1, 5) && !E.inStar(B, 3, 5));
  B.turn = 10; assert.ok(E.inStar(B, 14, 5), 'the light lies on the seat on the last turn');
});

test('the people in stone stand aside, and wake for nobody passing, if the way above was crossed unbroken', () => {
  const broken = SH.dress(ch, base({ found: { processional: { broken: 2, captain: 'fell' } } }));
  assert.equal(broken.map, 'shaft'); assert.equal(broken.scenario.leave, false);
  assert.equal(broken.scenario.reinforce.filter((r) => r.tag === 'rearguard').length, 1, 'the rearguard follows');
  const clean = SH.dress(ch, base({ record: { unbroken: 1 }, found: { processional: { broken: 0, captain: 'talked' } } }));
  assert.equal(clean.map, 'shaftaside'); assert.equal(clean.scenario.leave, true);
  assert.equal(clean.scenario.reinforce.filter((r) => r.tag === 'rearguard').length, 0, 'Penn kept his word');
  assert.equal(SH.fieldFor(base({ record: { unbroken: 1 } })), 'shaftaside'); assert.equal(SH.fieldFor(base()), 'shaft');
  for (const map of ['shaft', 'shaftaside']) { const M = E.buildMap(map); assert.equal(M.deploy.red.length, ch.red.length, map); }
  const B = E.newBattle({ map: 'shaft', blue: ch.blue, red: ch.red, rules: ch.rules, scenario: ch.scenario });
  const gaps = Object.values(GAPS).map(([x, y]) => `${x},${y}`);
  assert.equal(B.units.filter((u) => u.tag === 'king' && gaps.includes(`${u.x},${u.y}`)).length, 4);
});

test('with the people in stone aside, the Hand\'s first wave comes up on the seat side of the ring, a turn early', () => {
  const first = (c) => c.scenario.reinforce.filter((r) => r.tag === 'hand').sort((a, b) => a.turn - b.turn)[0];
  const broken = SH.dress(ch, base({ found: { processional: { broken: 2, captain: 'fell' } } }));
  assert.deepEqual([first(broken).turn, first(broken).at], [3, [19, 5]], 'behind the ring, as written');
  const clean = SH.dress(ch, base({ record: { unbroken: 1 }, found: { processional: { broken: 0, captain: 'fell' } } }));
  assert.equal(first(clean).turn, 2); assert.deepEqual(first(clean).at, HAND_SEATSIDE);
  assert.ok(first(clean).at[0] < SEAT[0] && first(clean).at[0] > 1, 'between the stair and the seat');
  assert.equal(clean.scenario.reinforce.filter((r) => r.tag === 'hand').length, 2, 'the same waves, only the first moved');
  assert.ok(first(clean).note.length <= 115);
  const m0 = morvane(broken), m1 = morvane(clean);
  assert.deepEqual([m1.boost.hp - m0.boost.hp, m1.boost.def - m0.boost.def], [MORVANE_ASIDE.hp, MORVANE_ASIDE.def], 'nobody in stone at the gaps: Morvane stands ready himself');
  assert.equal(m1.boost.res, m0.boost.res); assert.equal(clean.red.length, broken.red.length, 'no extra guard: it made no difference');
  const said = clean.intro.map(([, l]) => l), aside = said.findIndex((l) => /stood aside\./.test(l));
  assert.ok(aside >= 0 && /Nobody will stand aside for me/.test(said[aside + 1]), 'his line follows the folk standing aside');
});

test('Seraphine needs Morvane wounded, unless the company read his page', () => {
  assert.equal(morvane(SH.dress(ch, base())).talk.wounded, true);
  const d = SH.dress(ch, base({ record: { morvanepage: 1 } }));
  assert.equal(morvane(d).talk.wounded, false); assert.match(JSON.stringify(morvane(d).talk.lines), /It can answer again/);
});

test('Wren bears whatever regalia are in the packs', () => {
  const d = SH.dress(ch, base({ packs: [{ id: 'crown' }, { id: 'ring' }, { id: 'vulnerary' }] }));
  assert.deepEqual(d.blue.find((u) => u.name === 'Wren').bears, ['crown', 'ring']);
  assert.match(JSON.stringify(d.intro), /the crown and the ring/);
  assert.equal(SH.dress(ch, base()).blue.find((u) => u.name === 'Wren').bears, undefined);
});

test('every line fits one page; the after-lines name only what was seen, and records come once', () => {
  const save = base({ record: { unbroken: 1, morvanepage: 1, theseat: 1, facing: 1 }, joined: { 'Master Merrin Lisle': 1 }, packs: [{ id: 'crown' }, { id: 'sceptre' }, { id: 'ring' }], found: { processional: { broken: 0, captain: 'talked' } } });
  const d = SH.dress(ch, save), m = morvane(d);
  for (const [, l] of [...d.intro, ...m.talk.lines, ...ch.win, ...ch.lose]) assert.ok(l.length <= 115, l);
  for (const v of ch.scenario.visits) assert.ok(v.text.length <= 115, v.text);
  const all = SH.afterLines({ how: 'talk', morvane: 'talked', woken: 0, broken: 0, read: ['fifthpage', 'copyistletter', 'weanswer'] }, save);
  for (const [, l] of all) assert.ok(l.length <= 115, l);
  assert.match(JSON.stringify(all), /stood aside/); assert.match(JSON.stringify(all), /merrin/);
  const none = SH.afterLines({ how: 'seize', morvane: 'stood', woken: 2, broken: 1, read: [] }, base());
  assert.doesNotMatch(JSON.stringify(none), /letter|WE ARE|merrin|stood aside/);
  assert.match(JSON.stringify(none), /broken in the gaps/);
  assert.doesNotMatch(JSON.stringify(SH.afterLines({ how: 'talk', morvane: 'talked', woken: 0, broken: 0, read: ['weanswer'] }, save)), /company's record: the rim/);
});
