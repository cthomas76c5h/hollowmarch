// Playtest recordings (rules/record.js): a battle recorded the way the game plays it (tactics.js: the enemy's choice is
// asked, then run as a command, which asks again) replays exactly from its setup and commands, through every
// checkpoint, and a recording that has been changed is caught where it first goes its own way.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { Recorder, replay, digest } from '../rules/record.js';

/** play a chapter AI-vs-AI the way tactics.js plays it, recording as it goes */
function record(id, seed, policy = 'tactician', turns = 8) {
  const ch = CHAPTERS.find((c) => c.id === id), md = E.MAPS[ch.map];
  const setup = { map: ch.map, blue: ch.blue, red: ch.red, rules: ch.rules, seed, scenario: { ...ch.scenario, levels: true, foeLevel: ch.foeLevel || 1, promoteAt: Infinity } }; // as the game: rank is the company's to give
  const R = new Recorder({ ...setup, foe: 'tactician', mapDef: md }, 0);
  const B = E.newBattle(setup), enemy = E.POLICIES.tactician;
  let t = 0;
  for (let n = 0; !B.over && B.turn <= turns && n < 5000; n++) {
    let c;
    if (B.side === 'blue') { const a = E.aiAction(B, E.POLICIES[policy]); c = a ? { a } : { end: 1 }; }
    else { const a = E.aiAction(B, enemy); c = a ? { ai: a } : { end: 1 }; } // asked once here, and again in runCommand
    const asked = JSON.parse(JSON.stringify(c)); const ev = E.runCommand(B, c, enemy); R.command(asked, ev, B, t += 1000); // copied before it runs, as tactics.js does
  }
  return { B, rec: JSON.parse(JSON.stringify(R.finish(B, t + 1))) }; // through JSON, as it is kept and exported
}

for (const [id, seed, policy] of [['avel', 3, 'tactician'], ['lamps', 5, 'aggressive'], ['crownfall', 2, 'cautious']]) {
  test(`a recorded battle replays exactly: ${id}, seed ${seed}, ${policy}`, () => {
    const { B, rec } = record(id, seed, policy);
    assert.ok(rec.log.length > 20 && rec.checks.length >= 4, 'a real battle, several phases');
    assert.ok(rec.plain, 'the setup is plain data');
    const r = replay(rec, E);
    assert.equal(r.ok, true, r.why);
    assert.equal(digest(r.B), digest(B));
    assert.ok(!Object.keys(E.MAPS).some((k) => k.startsWith('replay:')), 'the replay leaves no map behind');
  });
}

test('the recording keeps the mission apart from the victory: what was secured and what was lost', () => {
  const { rec } = record('avel', 3, 'tactician', 12);
  const titles = CHAPTERS.find((c) => c.id === 'avel').scenario.visits.map((v) => v.title);
  for (const t of [...rec.secured, ...rec.lost]) assert.ok(titles.includes(t), `"${t}" is one of the battle's objectives`);
  assert.ok(rec.secured.length + rec.lost.length > 0);
  assert.equal(rec.phases.length, rec.checks.length, 'a time for every phase');
});

test('a changed recording is caught where it first differs, and god mode is never passed off as the rules', () => {
  const { rec } = record('avel', 3);
  const k = rec.log.findIndex((c) => c.a && c.a.type === 'move' || c.a); // the first thing the company did
  const bad = JSON.parse(JSON.stringify(rec)); bad.log.splice(k, 1);
  const r = replay(bad, E);
  assert.equal(r.ok, false); assert.ok(r.at != null && r.at <= rec.checks[0][0] + rec.log.length, r.why);
  const seed = { ...JSON.parse(JSON.stringify(rec)), setup: { ...rec.setup, seed: rec.setup.seed + 1 } };
  assert.equal(replay(seed, E).ok, false, 'another seed is another battle');
  assert.equal(replay({ ...rec, assisted: true }, E).ok, false);
  assert.match(replay({ ...rec, assisted: true }, E).why, /god mode/);
});

test('a setup with Infinity in it (promoteAt: the story promotes) comes back as Infinity, not null', () => {
  const { rec } = record('avel', 3, 'tactician', 12);
  assert.equal(rec.setup.scenario.promoteAt, '∞', 'spelled out in the kept JSON');
  const r = replay(rec, E); assert.equal(r.ok, true, r.why);
  assert.equal(r.B.promoteAt, Infinity);
});
