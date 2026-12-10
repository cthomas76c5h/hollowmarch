// The Kings Who Were Asked: Act III, depth 4 (rules/campaign.js processional; the map rules/kgmap.js, painted by
// throne.js drawWay; the stone sprites art/kings.js). The imperial processional way. The design identity is restraint
// and passage (docs/DIRECTION.md, "Act III: the descent"): the guardians are not evil, the company is intruding where
// people made an extraordinary sacrifice, and it must be possible to cross without breaking a single figure, and the
// game must notice whether it did. The figures sleep (engine `stone`): strike one, or stop beside one, and it wakes.
// What the company knows changes it (docs/HISTORY.md, "knowledge unlocks actions"):
//   - the stone that faces the wood (Hollowwood, `facing`): the Hollow Folk say their names to a stone before they cross
//     its line. The company does the same, and the figures do not wake for anyone passing close (scenario.leave)
//   - the city that left (`facingout` or `stonechisel`): the company knows the figures are people. Garran can talk the
//     rearguard's captain off the road, and the battle with him
// Every line after names only what the company did and saw.
import { lost } from './classic.js';
import { note, levelTo } from './progress.js';

const GARRAN = 'Sir Garran Vale', CAPTAIN = 'Captain Orsa Penn';
const REGIONS = ['hollowway', 'harbour', 'lamps', 'exile'];
/** each plinth or page on the way, by its title: the company's record id it becomes */
export const RECORDS = { 'The first plinth': 'askedkings', 'A page, dropped': 'morvanepage', 'The empty plinth': 'varo' };

/** what the company knows that the way will answer to */
export function knowledge(save) {
  const r = save.record || {};
  return { leave: !!r.facing, people: !!(r.facingout || r.stonechisel) };
}

/** the chapter as written, plus what the company knows */
export function dress(ch, save) {
  const k = knowledge(save), joined = (n) => !!(save.joined || {})[n] && !lost(save, n);
  let red = ch.red.map((u) => ({ ...u })), intro = [...ch.intro], goal = ch.goal;
  if (k.leave) {
    intro.push(joined('Rook') ? ['rook', 'The counters say their names to a stone before they cross its line. So do we, here.']
      : ['wren', 'At the forty-seventh village they say their names to a stone before they cross. Say yours.']);
    intro.push([null, 'One by one, the company says its names to the first figure. Its eyes stay shut.']);
    goal = goal.replace('strike one, or stop beside one, and it wakes', 'the company has asked their leave, so only a blow wakes one');
  }
  if (k.people && !lost(save, GARRAN)) {
    red = red.map((u) => (u.name === CAPTAIN ? { ...u, talk: { by: GARRAN, reach: 2, lines: [
      ['garran', 'Captain. These were people. Look at their hands. Do you want to be the one who breaks them?'],
      ['rearcaptain', '...The white coats broke one up in the city, and laughed. Go on down.'],
      ['rearcaptain', 'I\'ll hold this road for them. Not for him.'],
    ] } } : u));
    goal += ' Garran can talk to the captain.';
  }
  const done = REGIONS.filter((f) => (save.flags || {})[f]).length, foeLevel = ch.foeLevel - (REGIONS.length - Math.max(2, done));
  const blue = ch.blue.map((sp) => (sp.name === 'Princess Seraphine' ? levelTo(sp, foeLevel - 1) : sp));
  return { ...ch, foeLevel, red, blue, intro, goal, scenario: { ...ch.scenario, leave: k.leave } };
}

/** what the battle left (found.processional): the figures woken and broken, the plinths read, the captain */
export function outcome(B, log, save) {
  const kings = B.units.filter((u) => u.tag === 'king');
  const res = { how: B.reason, turn: B.turn, by: Object.entries(knowledge(save)).filter(([, v]) => v).map(([k]) => k),
    woken: kings.filter((u) => !u.stone).length, broken: kings.filter((u) => u.dead).length,
    read: log.visits.map(([t]) => RECORDS[t]).filter(Boolean), captain: log.talked.includes(CAPTAIN) ? 'talked' : (B.units.find((u) => u.name === CAPTAIN) || {}).dead ? 'fell' : 'stood' };
  save.found = save.found || {}; save.found.processional = res;
  return res;
}

/** after: the way behind the company, as it left it */
export function afterLines(res, save) {
  const out = [], n = res.broken;
  if (res.captain === 'talked') out.push([null, 'Captain Penn and his guard stand aside at the head of the stair, facing back up the road.']);
  if (!n && !res.woken) out.push([null, 'Behind the company the kings and queens stand as they stood. Nobody woke one.'], ['garran', 'Good.']);
  else if (!n) out.push([null, 'Some of them opened their eyes. None is broken. As the company goes, they close them again.']);
  else out.push([null, `${n === 1 ? 'One of the figures lies' : `${n} of the figures lie`} broken on the road.`], ['garran', 'We did what the white coats did up there.']);
  if (res.read.includes('varo')) out.push(['tamsin', 'The last plinth was empty. Varo, asked out of season. They never cut him.']);
  if (res.read.includes('morvanepage')) out.push(['wren', 'That page. He means it. He thinks it can answer again, and be a peace.']);
  for (const id of res.read) { const l = note(save, id); if (l) out.push(l); }
  if (!n) { const l = note(save, 'unbroken'); if (l) out.push(l); }
  return out;
}
