// The playtest report, from exported recordings (rules/record.js; the title's "export playtest record"). One section per
// player file: each battle as it was played, attempt by attempt. A military victory and a mission are kept apart (the
// director, Dec 15): winning Avel while its accounts burn is not saving them.
// Run: node tools/playtest_report.mjs <export.json> [more.json ...] > report.md
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { replay } from '../rules/record.js';

const mins = (ms) => (ms == null ? '?' : `${(ms / 60000).toFixed(1)}`);
const out = [];
for (const file of process.argv.slice(2)) {
  const d = JSON.parse(readFileSync(file, 'utf8')), recs = d.recordings || [];
  const s = d.save || {};
  out.push(`## ${file}`, '', `Build ${d.build || '?'}, rules ${d.engine || '?'}, exported ${d.at || '?'}. Mode ${s.mode || '?'}; ${Object.keys(s.flags || {}).length} flags; ${(s.lost || []).length} fallen.`, '');
  out.push('| # | battle | attempt | result | turns | mission: secured / lost | company down | minutes | replay |', '|---|---|---|---|---|---|---|---|---|');
  const tries = {};
  recs.forEach((r, i) => {
    const id = (r.entry && r.entry.id) || r.setup.map; tries[id] = (tries[id] || 0) + 1;
    const res = r.result, limit = r.setup.rules && r.setup.rules.turnLimit;
    const down = res ? res.units.filter(([, side, , dead]) => side === 'blue' && dead).map(([n]) => n) : [];
    const rp = replay(r, E), how = rp.ok ? 'exact' : (!r.plain || r.assisted) ? 'n/a' : 'DIVERGED';
    out.push(`| ${i + 1} | ${id} | ${tries[id]} | ${res ? `${res.over} (${res.reason})` : 'left unfinished'} | ${res ? res.turn : '?'}${limit ? `/${limit}` : ''} | ${r.secured.length} / ${r.lost.length}${r.lost.length ? `: lost ${r.lost.join(', ')}` : ''} | ${down.join(', ') || 'none'} | ${mins(r.ms ?? (r.phases.at(-1) || [])[2])} | ${how}${r.assisted ? ' (god mode)' : ''} |`);
  });
  // the time each turn took the player, for where they stopped to think
  const slow = recs.flatMap((r) => r.phases.map(([turn, side, ms], k, a) => [(r.entry && r.entry.id) || r.setup.map, turn, ms - (k ? a[k - 1][2] : 0), side]).filter((p) => p[3] === 'red')).sort((a, b) => b[2] - a[2]).slice(0, 5); // a phase ending with red to move was the player's
  if (slow.length) out.push('', 'Longest player phases: ' + slow.map(([id, turn, ms]) => `${id} turn ${turn} (${mins(ms)} min)`).join('; ') + '.');
  out.push('', ...notesBy(d.notes || []), '');
}
/** the player's own notes (game.js, J): by chapter in the order first met, then by kind. Never totalled into a verdict */
function notesBy(notes) {
  if (!notes.length) return ['No notes.'];
  const KINDS = ['bug', 'balance', 'usability', 'design'], chapters = new Map();
  for (const n of notes) { const ch = n.battle || (n.after ? `after ${n.after}` : 'before the first battle'); if (!chapters.has(ch)) chapters.set(ch, []); chapters.get(ch).push(n); }
  const out = [`### Notes (${notes.length})`];
  for (const [ch, list] of chapters) {
    out.push('', `**${ch}**`);
    for (const k of KINDS) for (const n of list.filter((x) => x.kind === k)) out.push(`- *${k}*${n.turn != null ? `, turn ${n.turn}` : n.battle ? '' : `, ${n.screen}`}: ${String(n.text).replace(/\s+/g, ' ')}`);
  }
  return out;
}
console.log(out.join('\n'));
