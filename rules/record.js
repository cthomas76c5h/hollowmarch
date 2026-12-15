// Playtest recordings (docs/DIRECTION.md, "Playtest infrastructure"). The rules are deterministic, so a battle is its
// setup (the map, both armies, the rules, the scenario, the seed) plus the commands played (engine runCommand). A
// recording keeps exactly that, plus checkpoints (a digest of the battle at each phase's end) so a replay can say where
// it first went its own way, what the battle was for (the objectives secured and lost: a mission, not only a victory),
// and how long the player took. Pure: no window. tactics.js records, game.js keeps and exports, tools/replay.mjs and
// tools/playtest_report.mjs read.

export const RECORD_V = 1;

/** a short hash of a text (FNV-1a): the engine's source, a battle's state */
export function fnv(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(36);
}
/** the battle as it stands: whose phase, the ground (fire, ash, floods), every unit's place and wounds, what is left to find */
export function digest(B) {
  return fnv(`${B.turn}|${B.side}|${B.over}|${B.reason}|${B.M.t}|${B.units.map((u) => `${u.x},${u.y},${u.hp},${u.dead ? 1 : 0}`).join(';')}|${Object.keys(B.visits || {}).join(',')}`);
}
/** how it ended, comparable between the game and a replay */
export function outcome(B) {
  return { over: B.over || null, reason: B.reason || null, turn: B.turn, digest: digest(B),
    units: B.units.map((u) => [u.name || u.cls, u.side, u.hp, !!u.dead]) };
}
const clone = (x) => JSON.parse(JSON.stringify(x));
// JSON has no Infinity (a chapter's promoteAt: Infinity would come back null, and units would promote on a replay): the
// setup is kept with non-finite numbers spelled out, and read back the same way
const INF = { Infinity: '∞', '-Infinity': '-∞' };
const enc = (x) => JSON.parse(JSON.stringify(x, (k, v) => (typeof v === 'number' && !Number.isFinite(v) && !Number.isNaN(v) ? INF[String(v)] : v)));
const dec = (x) => JSON.parse(JSON.stringify(x), (k, v) => (v === '∞' ? Infinity : v === '-∞' ? -Infinity : v));
/** can this be written down whole? (a scenario with a function in it can be recorded, but not replayed) */
export function plain(x) { try { JSON.stringify(x, (k, v) => { if (typeof v === 'function') throw 0; return v; }); return true; } catch { return false; } }

/**
 * Keeps one battle's recording as it is played. setup: what E.newBattle was given, plus the map's own definition
 * (mapDef: a field registered at run time) and the enemy's policy name (foe).
 */
export class Recorder {
  constructor(setup, now = Date.now()) {
    this.rec = { v: RECORD_V, setup: enc(setup), plain: plain(setup), log: [], checks: [], secured: [], lost: [], assisted: false, t0: now, phases: [] };
  }
  /** after each command: the command as asked (copied before the rules ran it: they may add to an action), the events
   *  it made, and the battle as it now stands */
  command(c, ev, B, now = Date.now()) {
    const r = this.rec;
    r.log.push(clone(c));
    for (const e of ev || []) {
      if (e.type === 'visit' && e.title && !r.secured.includes(e.title)) r.secured.push(e.title);
      if ((e.type === 'lost' || e.type === 'raze') && e.title && !r.lost.includes(e.title)) r.lost.push(e.title);
    }
    if (B.god && B.god.on) r.assisted = true; // god mode (god.js): played, but not by the rules a replay keeps
    if (c.end) { r.checks.push([r.log.length, digest(B)]); r.phases.push([B.turn, B.side, now - r.t0]); }
  }
  finish(B, now = Date.now()) { this.rec.result = outcome(B); this.rec.ms = now - this.rec.t0; return this.rec; }
}

/**
 * Replay a recording with these rules (the engine module). Returns { ok, at, why }: at is the number of commands played
 * when it first differed (a checkpoint, or the end), or null.
 */
export function replay(rec, E) {
  const s = dec(rec.setup);
  if (!rec.plain) return { ok: false, at: 0, why: 'the setup had functions in it: not replayable' };
  if (rec.assisted) return { ok: false, at: 0, why: 'god mode was on: not replayable by the rules' };
  let map = s.map;
  if (s.mapDef) { map = `replay:${s.map}`; E.MAPS[map] = { armies: { blue: [], red: [] }, ...s.mapDef }; } // s is already a fresh copy (dec)
  try {
    const B = E.newBattle({ map, blue: s.blue, red: s.red, rules: s.rules, seed: s.seed, scenario: s.scenario }); // never through plain JSON again: Infinity
    const policy = E.POLICIES[s.foe || 'tactician'];
    const checks = new Map(rec.checks.map(([n, d]) => [n, d]));
    for (let i = 0; i < rec.log.length; i++) {
      E.runCommand(B, rec.log[i], policy);
      const want = checks.get(i + 1);
      if (want && want !== digest(B)) return { ok: false, at: i + 1, why: `turn ${B.turn}: the battle differs from the recording` };
    }
    if (rec.result) {
      const got = outcome(B);
      if (got.digest !== rec.result.digest || got.over !== rec.result.over) return { ok: false, at: rec.log.length, why: `ended ${got.over || 'unfinished'} (${got.reason}), recorded ${rec.result.over || 'unfinished'} (${rec.result.reason})` };
    }
    return { ok: true, at: null, why: null, B };
  } catch (e) { return { ok: false, at: null, why: `the rules threw: ${e.message}` }; } finally { if (map !== s.map) delete E.MAPS[map]; }
}
