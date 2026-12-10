// The Square: Act III's first chapter (rules/campaign.js square; the field: fields.js square, painted by throne.js).
// Seraphine in chains on the palace steps, and the company has to get her out by the west street before the Star
// stands over the palace. Wren needs no history to see that a woman in chains is being sold; what the company learned
// in Act II changes how the rescue goes (docs/DIRECTION.md, the director's note on the Square; docs/HISTORY.md):
//   - the Hollow Folk's trust (the forest way): the water-road under the well-head, a nearer way out (field squarewell)
//   - Cassiel's allegiance (Ysolde with the company): the Saltmere veterans come in by the west street
//   - the Guard's first challenge (on the memorial, read by Garran): the Captain of the Palace Guard can be talked over
//   - the founding (two of its fragments): the crowd won't let the watch through, so the way out stays clear
//   - Avel's accounts (three read, Merrin with the company): the Warden of the Square can be talked over
// With none of these it is a plain tactical rescue, and still winnable. Every line here names only what the company has
// seen: the record and the save decide what anyone can say.
import { lost } from './classic.js';
import { GROWTH, STATS } from './rules/engine.js';

const MERRIN = 'Master Merrin Lisle', YSOLDE = 'Dame Ysolde Marr', GARRAN = 'Sir Garran Vale';
const joined = (save, name) => !!(save.joined || {})[name] && !lost(save, name);
const REGIONS = ['hollowway', 'harbour', 'lamps', 'exile'];

/** what the company knows that the square will answer to (each a reason, or null) */
export function knowledge(save) {
  const r = save.record || {}, lev = save.leverage || {};
  const founding = [r.facing, r.easternpay || r.easterndate, r.edict, r.relief].filter(Boolean).length;
  return {
    hollow: !!lev.forestWay,
    cassiel: joined(save, YSOLDE),
    oath: !!r.firstoath,
    founding: founding >= 2,
    avel: (lev.accounts || []).length >= 3 && joined(save, MERRIN),
  };
}
/** which field the battle is on: the Hollow Folk's trust opens the water-road under the well-head */
export const fieldFor = (save) => (knowledge(save).hollow ? 'squarewell' : 'square');

/** what Wren says to the crowd about the founding: only what the company has itself seen */
function foundingLines(save) {
  const r = save.record || {}, said = [];
  if (r.relief) said.push(['wren', 'That carving says the Rebellion of the East was put down. It shows a handshake.']);
  if (r.easterndate) said.push(['wren', 'Morna has the bill for it: carts and bread, four months before the rebellion began.']);
  else if (r.easternpay) said.push(['wren', 'Morna still carries a bill called the eastern pay. Nobody ever paid it.']);
  if (r.edict) said.push(['wren', 'And the edict that says who was to be asked has a hole cut in it. In every copy.']);
  if (r.facing && said.length < 2) said.push(['wren', 'The Hollow Folk still ask a stone\'s leave to cross a line nobody drew on any map.']);
  return [...said.slice(0, 2), [null, 'The crowd starts to talk. The watch at the street-ends can\'t get through it, and stop trying.']];
}

/** the chapter as written, plus what Act II taught */
export function dress(ch, save) {
  const k = knowledge(save), sc = ch.scenario;
  let reinforce = [...sc.reinforce], red = ch.red.map((u) => ({ ...u })), intro = [...ch.intro], goal = ch.goal;
  if (k.hollow) {
    intro.push(['rook', 'The counters\' water-road comes up inside the well-head. Get her to the well, and she\'s gone.']);
    goal = goal.replace('get her out by the west street', 'get her out by the west street, or down the well-head');
  }
  if (k.cassiel) {
    reinforce.push({ turn: 2, side: 'blue', tag: 'saltmere', at: [0, 9], note: 'Pell, and the Saltmere wounded, in from the west street!', units: [
      { cls: 'duelist', name: 'Guardsman Pell', look: 'ysolde', guest: true, level: 10, items: ['sword', 'vulnerary'] },
      { cls: 'warden', name: 'A Saltmere veteran', look: 'ysolde', guest: true, level: 10, items: ['lance'] }] });
    intro.push(['ysolde', 'I sent to Pell. The ones who got off the last boat at Saltmere will come for her.']);
  }
  if (k.oath) {
    red = red.map((u) => (u.name === 'Captain of the Palace Guard' ? { ...u, talk: { by: GARRAN, reach: 2, comes: true, lines: [
      ['garran', 'Who goes down?'],
      ['guardcaptain', '...None while we stand. Where did you learn that?'],
      ['garran', 'On your own memorial. We aren\'t keeping her from you. We\'re keeping her from the chair.'],
    ] } } : u));
    intro.push(['garran', 'The Palace Guard. They cut the old challenge on their memorial and forgot it. I\'ll ask it.']);
  }
  if (k.founding) { reinforce = reinforce.filter((r) => r.tag !== 'watch'); intro.push(...foundingLines(save)); }
  if (k.avel) {
    red = red.map((u) => (u.name === 'Warden of the Square' ? { ...u, talk: { by: MERRIN, reach: 2, comes: true, lines: [
      ['merrin', 'Warden. Your father held the north-west gate at Avel, and dropped the bar. I have the account.'],
      ['squarewarden', '...He never said. He never said anything, after.'],
    ] } } : u));
    intro.push(['merrin', 'The Warden of the Square is a man I have read about. Let me talk to him.']);
  }
  const talks = [k.oath && 'Garran can talk to the Captain of the Palace Guard', k.avel && 'Merrin can talk to the Warden of the Square'].filter(Boolean);
  if (talks.length) goal += ` ${talks.join('; ')}.`;
  // a company that came early is lighter: a level for each region still to do, as at the Throne (capital.js)
  const done = REGIONS.filter((f) => (save.flags || {})[f]).length, foeLevel = ch.foeLevel - (REGIONS.length - Math.max(2, done));
  // Seraphine is a veteran of Veyr's wars, not a girl in a tower: she fights at the level of the men holding her
  const prisoners = (sc.prisoners || []).map((p) => {
    const up = Math.max(0, foeLevel - (p.level || 1)), boost = { ...(p.boost || {}) }; // her levels' growth, at its expected value
    for (const k of STATS) boost[k] = (boost[k] || 0) + Math.round((GROWTH[p.cls][k] * up) / 100);
    return { ...p, level: (p.level || 1) + up, boost };
  });
  return { ...ch, foeLevel, red, intro, goal, scenario: { ...sc, reinforce, prisoners } };
}

/** what the battle left (found.square) */
export function outcome(B, log, save) {
  const k = knowledge(save), sera = B.units.find((u) => u.name === 'Princess Seraphine');
  const res = { how: B.reason, turn: B.turn, by: Object.keys(k).filter((x) => k[x]), talked: log.talked.slice(), well: k.hollow && sera && sera.x === 9 && sera.y === 6 };
  save.found = save.found || {}; save.found.square = res;
  return res;
}

/** after: a back street, and a sister who wasn't asked */
export function afterLines(res) {
  return [
    [null, res.well ? 'Under the city, the water-road runs dark and cold. The counters\' lamps go ahead of the company.' : 'Three streets from the square, the company stops running.'],
    [null, 'Seraphine rubs her wrists where the chains were.'],
    ['seraphine', 'You came for me. I didn\'t ask you to.'],
    ['wren', 'Nobody asked you anything. That seemed to be the trouble.'],
    ['seraphine', 'Morvane wanted me in that chair. You want me out of it. Has anyone asked what I want?'],
    ['wren', 'I\'m asking.'],
    ['seraphine', 'Then I\'ll tell you when I know. Until then I\'ll walk with you, sister. Not for you.'],
  ];
}
