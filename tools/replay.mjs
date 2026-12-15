// Replay validation for playtest recordings (rules/record.js): every recorded battle is played again from its setup and
// commands with these rules, and must pass through the same checkpoints and end the same way.
// Run: node tools/replay.mjs <export.json> [more.json ...]     (the file the title's "export playtest record" writes)
// Exit code 1 if any replayable battle diverges. Recordings made in god mode, or with functions in their setup, are
// listed as not replayable, and don't fail the run.
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { replay, fnv } from '../rules/record.js';

const ENGINE = fnv(readFileSync(new URL('../rules/engine.js', import.meta.url), 'utf8'));
const files = process.argv.slice(2);
if (!files.length) { console.error('usage: node tools/replay.mjs <export.json> [...]'); process.exit(2); }
let pass = 0, fail = 0, skip = 0;
for (const file of files) {
  const d = JSON.parse(readFileSync(file, 'utf8')), recs = d.recordings || (Array.isArray(d) ? d : [d]);
  console.log(`${file}: build ${d.build || '?'}, ${recs.length} recordings${d.engine && d.engine !== ENGINE ? `  (recorded with rules ${d.engine}; these are ${ENGINE})` : ''}`);
  for (const rec of recs) {
    const name = `${(rec.entry && rec.entry.id) || rec.setup.map}`.padEnd(14), end = rec.result ? `${rec.result.over} (${rec.result.reason}) t${rec.result.turn}` : 'unfinished';
    const r = replay(rec, E), skipped = !rec.plain || rec.assisted;
    if (r.ok) pass++; else if (skipped) skip++; else fail++;
    console.log(`  ${r.ok ? 'PASS' : skipped ? 'SKIP' : 'FAIL'}  ${name} ${end.padEnd(24)} ${String(rec.log.length).padStart(4)} commands${rec.engine && rec.engine !== ENGINE ? '  [other rules]' : ''}${r.ok ? '' : `  ${r.why}${r.at != null ? ` (at command ${r.at})` : ''}`}`);
  }
}
console.log(`${pass} replayed exactly, ${fail} diverged, ${skip} not replayable`);
process.exit(fail ? 1 : 0);
