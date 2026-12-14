// The capital: Act II's last chapter (docs/ACT_II_PLAN.md, section 4: *The Throne Below*). It opens after any two of the
// four regions, and everything the company brought back from them changes the battle (section 3, leverage):
//   - the way in (open()): the King's Road, north-east, once two regions are done (game.js `inside`)
//   - the hub (ROOM): the square above the Throne at night. Three people, each through what a region gave:
//       Thale at the well-head (the exile): he sealed the crown into the Throne, and knows how long the seal holds
//       the Rolls-house's night clerk (Merrin, Avel): a College master may ask for any roll, even the survey of the halls
//       a Starward novice (Ansel): the Precentor went down tonight, and will hear a priest of his own church
//   - the battle (rules/campaign.js throne; dress() adds the rest): take the Throne before the sappers break its seat.
//     Rook's scouting or the survey lifts the dark; the Hollow Folk send archers up the old water-road; Bain's ledgers stop
//     the sellswords' pay; each account Merrin has read lets its officer be talked over (the second problem)
//   - after (afterLines()): the crown, the regalia together (as far as the company has them), and the horns above:
//     the Chancellor in the square, and Seraphine in chains. End of Act II.
//   - a letter home (letter())
// The Answerer strand (evidence only): the torn pages in the vaults, and the Star's light straight down the old well.
import { HUB_ROWS, HUB, hubPicture } from './throne.js';
import { lost } from './classic.js';
import { note } from './progress.js';
/** a line for the company's record, once (docs/HISTORY.md: the fragments) */
const rec = (c, id) => [note(c.save, id)].filter(Boolean);
import * as TB from './rules/tbmap.js';
const HM = window.HM;
const T = 16;
const MERRIN = 'Master Merrin Lisle';

// ---------------------------------------------------------------- the way in: any two regions
export const REGIONS = [['hollowway', 'the Hollowwood'], ['harbour', 'Cassiel'], ['lamps', 'Avel'], ['exile', 'the upper ferry']];
export const regionsDone = (save) => REGIONS.filter(([f]) => (save.flags || {})[f]).length;
export const open = (save) => regionsDone(save) >= 2;

const joined = (save, name) => !!(save.joined || {})[name] && !lost(save, name);
const done = (c) => !!c.flags.throne;

// ---------------------------------------------------------------- Merrin finishes his reading (director, Act II design pass)
// The accounts carried out of Avel become leverage once read: one a rest at camp (recruits.js READINGS), and at the
// Rolls-house, against the Rolls' own copies, whatever he hasn't read yet.
const FINISH = {
  chronicle: 'The Royal Chronicle: the Keeper of the Rolls wrote the fire-page and the fever-page, both before the fact.',
  scripture: 'The Starward Scripture: the Precentor sealed his page a week before the fire.',
  veyrian: 'The Veyrian history: Veyr\'s envoy left Avel an hour before the gates were barred.',
  letter: 'Wenna Tarle\'s letter: the Captain of the Walls ordered that no water be thrown.',
};
const unread = (save) => (joined(save, MERRIN) ? (((save.found || {}).av || {}).carried || []).filter((k) => FINISH[k] && !((save.leverage || {}).accounts || []).includes(k)) : []);
const finishLines = (save) => [
  ['merrin', 'And while the Rolls are open: their own copies. Give me an hour, and I\'ll finish what we carried out of Avel.'],
  ...unread(save).map((k) => [null, FINISH[k]]),
  [null, '(Merrin marks the pages for the hearing. Each names someone still in office.)'],
];
function finish(save) { const lev = (save.leverage = save.leverage || {}); lev.accounts = [...new Set([...(lev.accounts || []), ...unread(save)])]; }

// ---------------------------------------------------------------- the hub: the square above, the night before
const GRID = HUB_ROWS.map((r, y) => [...r].map((c, x) => (x === HUB.exit[0] && y === HUB.exit[1] ? 'g' : c)).join(''));
function person(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
function thaleFigure(c, X, Y, now) {
  const fr = HM.units && HM.units.thale; if (!fr) return;
  c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
  HM.blit(c, fr[Math.floor(now / 600) % fr.length], X - 4, Y - 8, {});
}
const INK = { r: 'k', R: 'I', s: 'K' }, STAR = { r: 'v', R: 'V', s: 'x' };

export const ROOM = {
  id: 'capital', name: 'the capital', grid: GRID, start: [HUB.exit[0], HUB.exit[1] - 1], leave: 'go back out by the King\'s Road',
  solid: '#C', exits: 'g',
  paint: (p) => { const src = hubPicture(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, src.get(x, y)); },
  anim: (q, now, cx, cy) => { // the palace lamps, and the Star's light flickering under the grille
    for (const X of [130, 192]) if (((now / 380 + X) | 0) % 7) q.set(X - cx, 37 - cy, 'F');
    if (((now / 500) | 0) % 3) q.set(160 - cx, 104 - cy, 'W');
  },
  onEnter: (c) => { c.found.capitalIn = (c.found.capitalIn || 0) + 1; },
  intro: (c) => {
    if (done(c)) return c.found.capitalBack ? [] : (c.found.capitalBack = 1, [[null, 'The square is full of Veyr\'s violet now. Nobody looks at the well-head.']]);
    if (c.found.capitalIn > 1) return [];
    return [
      // the haircut (DIRECTION.md, the fourth pass: joy in Act III), told on arrival rather than taking a camp from Merrin
      ...(c.w.has('maud') ? [
        [null, 'Maud cut everybody\'s hair last night. If they were going to the capital, they weren\'t going looking like the march.'],
        ...(c.w.has('garran') ? [[null, 'Garran said he would keep his. Maud told him to sit down. He sat down.']] : []),
        ...(c.w.has('ansel') ? [[null, 'Ansel asked for a tonsure, as a joke. He got one. It has stopped being a joke.']] : []),
      ] : []),
      [null, 'The capital of Avarre, at night. The Regent\'s palace has stood empty for twelve years. Its lamps are lit.'],
      [null, 'In the middle of the square, an old well-head with an iron grille. The grille is open.'],
      ['tamsin', 'That stone is older than the city. They built the capital round it and never once looked down.'],
      ['wren', 'Somebody has.'],
    ];
  },
  farewell: (c) => (done(c) ? (c.flags.square ? (c.flags.genealogist ? (c.flags.citythatleft ? (c.flags.processional ? (c.flags.beforethecrown ? (c.flags.shaft ? null : {
    yes: 'go down the shaft', no: 'go back out to the road first', away: true,
    lines: [[null, 'Below the banners, the well goes on down. Far down, lamps; far up, the Star.']],
  }) : {
    yes: 'go down past the processional way', no: 'go back out to the road first', away: true,
    lines: [[null, 'Past the kings in stone, below the squared stone, the stair goes on down into rough rock.']],
  }) : {
    yes: 'go on down the processional way', no: 'go back out to the road first', away: true,
    lines: [[null, 'Under the city that left, the stair goes on down between figures in stone.']],
  }) : {
    yes: 'go down past the cellars', no: 'go back out to the road first', away: true,
    lines: [[null, 'Under the cellars, past the charter halls, the stair goes on down into older stone.']],
  }) : {
    yes: 'go down into the royal cellars', no: 'go back out to the road first', away: true,
    lines: [[null, 'The palace gate stands open. Below it, the cellar stair, and smoke coming up it.']],
  }) : {
    yes: 'go into the square for Seraphine', no: 'go back out to the road first', away: true,
    lines: [[null, 'The crowd is thickest by the palace steps. Seraphine is still on them, in chains.']],
  }) : {
    yes: 'go down the well-stair tonight', no: 'go back out to the road first', away: true,
    lines: [[null, 'The stair goes down inside the well-head, round and round. Far below, somebody is hammering at stone.']],
  }),
  npcs: [
    // the palace armoury (shop.js ARMOURY): silver, and the quick weapons, for the late chapters
    { id: 'armourer', name: 'Wenna Coyle, of the palace armoury', npc: true, at: [16, 8], flip: true, draw: person('warden', INK), lines: () => [
      [null, 'By the palace railings, a woman in a Guard\'s old coat has the armoury doors propped open with a halberd.'],
    ], after: (c) => c.shop && c.shop('capital') },
    { id: 'thale', name: 'Thale', npc: true, at: [11, 6], draw: thaleFigure, when: (c) => !!c.flags.exile && !done(c), lines: (c) => (c.found.tbHour ? [
      ['oswin', 'Until the Star\'s light reaches the bottom of the well. Not a minute after.'],
    ] : [
      [null, 'Thale is sitting on the well-head with his stick across his knees, as if he had never left.'],
      ['oswin', 'I sealed the crown into the seat of the Throne myself, twelve years ago. They have found it.'],
      ['oswin', 'The seal holds until the Star stands over the well. Longer than they think. I made it so.'],
    ]), after: (c) => { c.found.tbHour = 1; } },
    { id: 'clerk', name: 'the night clerk', npc: true, at: HUB.rolls, draw: person('arcanist', INK), when: (c) => !done(c), lines: (c) => (c.found.tbSurvey ? [
      [null, '"The survey goes back on its shelf by morning," says the clerk. "Or I do."'],
    ] : [
      [null, 'The night clerk of the Rolls-house, in the lit doorway. "The Rolls are shut, except to the College."'],
      ...(joined(c.save, MERRIN) ? [
        ['merrin', 'Master Merrin Lisle, of the College. The survey of the halls under the square, please.'],
        [null, 'The clerk brings it out on a board, and holds the lamp while Wren copies it.'],
      ] : [[null, '"No seal, no roll. Come back with a master of the College."']]),
    ]).concat(unread(c.save).length ? finishLines(c.save) : []), after: (c) => { if (joined(c.save, MERRIN)) { c.found.tbSurvey = 1; finish(c.save); } } },
    { id: 'novice', name: 'a Starward novice', npc: true, at: HUB.chapel, draw: person('mender', STAR), when: (c) => !done(c), lines: (c) => (c.found.tbChapel ? [
      [null, 'The novice is praying, very fast, with her eyes open.'],
    ] : [
      [null, 'A novice of Starward on the chapel step, in a cloak too thin for the night.'],
      [null, '"The Precentor went down the well tonight with the white coats. He blessed their hammers."'],
      ...(c.w.has('ansel') ? [
        ['ansel', 'Then he will hear a brother of his own church. Tell me his house-word, sister.'],
        [null, 'She tells him.'],
      ] : []),
    ]), after: (c) => { if (c.w.has('ansel')) c.found.tbChapel = 1; } },
  ],
  things: [
    { id: 'gate', name: 'the palace gate', at: [[9, 2], [10, 2]], lines: (c) => [
      [null, 'The palace gate is barred and chained. Somebody has lit both its lamps tonight, and trimmed the wicks.'],
      ...(joined(c.save, MERRIN) ? [['merrin', 'Lamplighters\' marks on the post. The same hand as the lantern roads.']] : []),
    ] },
    // the official history, on the palace front; and the Guard's, under it (docs/HISTORY.md)
    { id: 'relief', name: 'a carving on the palace front', at: [[4, 2], [5, 2]], lines: (c) => [
      [null, 'A relief on the palace front: the first king and a marshal of the East at a table, hands clasped.'],
      [null, 'Cut under it: THE REBELLION OF THE EAST, PUT DOWN.'],
      ...(c.w.has('tamsin') ? [['tamsin', 'It\'s a handshake.']] : []),
      ...rec(c, 'relief'),
    ] },
    { id: 'bill', name: 'a bill on the palace front', at: [[6, 2], [7, 2]], lines: (c) => [
      [null, 'A fresh bill, pasted over an older one. The Regent\'s seal.'],
      [null, '"The Veyrian woman in the Chancellor\'s train is no princess, but an impostor with a painted hand."'],
      ...rec(c, 'regentsbill'),
    ] },
    { id: 'memorial', name: "the Guard's memorial", at: [[13, 2], [14, 2]], lines: (c) => [
      [null, 'The Guard\'s memorial: a column of names by the palace steps. Under the oldest names, an older line.'],
      [null, 'WHO GOES DOWN? NONE WHILE WE STAND.'],
      ...(c.w.has('garran') ? [
        ['garran', 'We were taught "Who goes there?" ...Who goes down. Down where?'],
        ...rec(c, 'firstoath'),
        ...(c.save.record && (c.save.record.backtodoor || c.save.record.chainkey) ? [ // only what he has seen himself
          ['garran', [c.save.record.backtodoor && 'Backs to a door.', c.save.record.chainkey && 'A key nobody could use.'].filter(Boolean).join(' ')],
          [null, 'He takes out his old badge and looks at the back of it, where nothing is written.'],
        ] : []),
      ] : []),
    ] },
    { id: 'well', name: 'the well-head', at: [[9, 6], [10, 6]], lines: () => [
      [null, 'Gold in the joints of the stone, and a ring of blue tile round it. Down the shaft, very far, a little light.'],
    ] },
  ],
};

// ---------------------------------------------------------------- the battle, with what every region gave
const OFFICERS = {
  chronicle: ['The Keeper of the Rolls', [['tamsin', 'Keeper. Your fire-page and your fever-page: same ink, both written before.'], ['The Keeper of the Rolls', '...I only wrote what I was given.']]],
  letter: ['The Captain of the Walls', [['wren', 'Captain. Wenna Tarle saw you on the wall at Avel. She says you wept.'], ['The Captain of the Walls', 'I did. I\'m done weeping. Which way?']]],
  scripture: ['The Precentor of Starward', [['ansel', 'Precentor. Your page is dated a week before the fire. The Star didn\'t tell you that.'], ['The Precentor of Starward', '...No. A man in grey did.']]],
};
/** Rook, with the census roll from Avel and no chronicle */
const CENSUS = [['rook', 'Keeper. Your census has forty-six villages. We counted forty-seven, and your hand struck one out.'], ['The Keeper of the Rolls', '...I only wrote what I was given.']];
/** Ansel, with only the novice's house-word and no page */
const CHAPEL = [['ansel', 'Precentor. Your novice gave me the house-word: "Light kept." Is this how you keep it?'], ['The Precentor of Starward', '...No. Not with hammers.']];
/** who carries the pages: Merrin if he's here, else Tamsin */
const VOICE = { Rook: 'rook', [MERRIN]: 'merrin', 'Tamsin Hale': 'tamsin', 'Brother Ansel': 'ansel' };
const reader = (save) => (joined(save, MERRIN) ? MERRIN : 'Tamsin Hale');

/** the chapter as written, plus every region's leverage and the hub's finds */
export function dress(ch, save) {
  const f = save.found || {}, lev = save.leverage || {}, read = lev.accounts || [], sc = ch.scenario;
  let reinforce = [...(sc.reinforce || [])], red = ch.red.map((u) => ({ ...u })), intro = [...ch.intro], rules = { ...ch.rules }, clear = [], goal = ch.goal;
  // Avel: Calder may already be dead; then his provost holds the Throne
  if ((f.av || {}).calder === 'fell') {
    red[0] = { ...red[0], name: 'Provost Ilbert Dane', quote: 'The Inquisitor died at Avel. I can hold a chair.' };
    intro = intro.map(([w, t]) => (w === 'calder' ? ['Provost Ilbert Dane', t] : [w, t]));
    goal = goal.replace('Felling Calder', 'Felling his provost');
  }
  // the Hollowwood: Rook has been down already; or the survey from the Rolls-house
  if ((lev.scout && joined(save, 'Rook')) || f.tbSurvey) { clear = ['blue']; intro.push(f.tbSurvey ? ['tamsin', 'The survey says three halls and a dais. We know where they\'re standing.'] : ['rook', 'I went down an hour ago. Three halls and a dais. I know where they\'re standing.']); }
  if (lev.forestWay) { reinforce.push({ turn: 2, side: 'blue', tag: 'folk', at: TB.WATERWAY, note: 'Hollow Folk, up the old water-road, on the company\'s side!', units: [
    { cls: 'archer', name: 'Hollow Folk archer', look: 'folk', guest: true, level: 8, items: ['bow'] },
    { cls: 'archer', name: 'Hollow Folk archer', look: 'folk', guest: true, level: 8, items: ['bow'] }] });
    intro.push(['rook', 'The counters know a water-road under the city. They\'re sending two bows up it.']); }
  // Cassiel: the ledgers name who pays the sellswords, and the pay stops
  if (lev.ledgers) { reinforce = reinforce.filter((r) => r.tag !== 'paid'); intro.push(['tamsin', 'Bain\'s ledgers name the sellswords\' paymaster. Merrin wrote to his bank. Nobody gets paid tonight.']); }
  // the exile: Thale's hour
  if (f.tbHour) { rules.turnLimit += 2; goal = goal.replace('end of turn 13', `end of turn ${rules.turnLimit}`); }
  // Avel: each officer named by an account that has been read can be talked over (and the Precentor by Ansel, from the chapel)
  const talkers = [];
  for (const [k, [name, lines]] of Object.entries(OFFICERS)) {
    const census = k === 'chronicle' && read.includes('census') && joined(save, 'Rook'); // the Hollowwood's count, from Avel's shelf
    const by = read.includes(k) ? reader(save) : census ? 'Rook' : k === 'scripture' && f.tbChapel ? 'Brother Ansel' : null;
    if (!by) continue;
    const said = census && !read.includes(k) ? CENSUS : k === 'scripture' && !read.includes(k) ? CHAPEL : [[VOICE[by], lines[0][1]], lines[1]]; // whoever carries the page says it
    red = red.map((u) => (u.name === name ? { ...u, talk: { by, reach: 2, comes: true, lines: said } } : u));
    talkers.push(name.replace('The ', 'the '));
  }
  if (talkers.length) { intro.push(read.some((k) => OFFICERS[k]) || read.includes('census') ? [VOICE[reader(save)], talkers.length - (f.tbChapel && !read.includes('scripture') ? 1 : 0) === 1 ? 'I sent him his page tonight, and one line: come and hear the rest.' : 'I sent each of them their page tonight, and one line: come and hear the rest.'] : ['ansel', 'The novice took the house-word down to the Precentor. He\'ll come to hear it.']);
    intro.push([null, `(${talkers.join(', ')}: they will come to the company to listen. Talk them over.)`]); goal += ` ${talkers.length === 1 ? 'One officer' : 'Some officers'} can be talked over.`; }
  // going early is harder, not hopeless: the Hand's strength is set for a company that has been everywhere (four regions:
  // the chapter's level, 14), and a level lighter for each region still to do (docs/ACT_II_REVIEW.md: one level lighter
  // in all left a cautious company stuck; going early costs the company leverage and the regions' kit, not a wall)
  const foeLevel = ch.foeLevel - (REGIONS.length - Math.max(2, regionsDone(save)));
  return { ...ch, foeLevel, red, intro, goal, rules, scenario: { ...sc, reinforce, clear } };
}

/** what the battle left (found.throne) */
export function outcome(B, log, save) {
  const talked = Object.values(OFFICERS).map(([n]) => n).filter((n) => log.talked.includes(n));
  const res = { how: B.reason, turn: B.turn, talked };
  save.found = save.found || {}; save.found.throne = res;
  return res;
}
/** the crown, the regalia together, and the horns above */
export function afterLines(res, save) {
  const ring = !!save.flags.hollowwood, sceptre = !!save.flags.cassiel, all = ring && sceptre;
  const g = !lost(save, 'Sir Garran Vale');
  return [
    // docs/screenplay, Act II scene 7: the crown gets a room, and Garran finishes a sentence
    [null, 'Wren unwraps the crown the way one unwraps a loaf. She is left holding the cloak.'],
    ...(g ? [
      ['garran', 'She wore that in the cold months. She said it...'],
      [null, 'He stops, from habit. Wren waits.'],
      ['wren', 'Go on.'],
      ['garran', "She said it itched. She wore it anyway. It had been her mother's."],
    ] : []),
    [null, 'Wren folds the cloak. She does not put it in the pack with the crown. She puts it in her own.'],
    all ? [null, 'For the first time in twelve years the regalia lie together: the Hollow Ring, the sceptre, the crown.']
      : [null, `The crown goes into the packs with ${ring ? 'the Hollow Ring' : sceptre ? 'the sceptre' : 'nothing else of the regalia'}. ${ring || sceptre ? 'One piece is still out in the world.' : ''}`.trim()],
    ...(res.talked.length ? [[null, `${res.talked.length === 1 ? res.talked[0] : 'The officers'} ${res.talked.length === 1 ? 'goes' : 'go'} up the stair first, carrying ${res.talked.length === 1 ? 'a page' : 'their pages'}.`]] : []),
    ...(save.flags.exile ? [['oswin', 'I sealed it down there so nobody would sit too soon. Don\'t be the one who does.']] : []),
    [joined(save, 'Rook') ? 'rook' : 'garran', 'Horns. Up in the square. Veyrian horns.'],
    [null, 'At the top of the stair, Veyr\'s violet fills the square. The Chancellor has come himself.'],
    [null, 'Behind his horse, in chains: Seraphine.'],
    ...(((save.leverage || {}).accounts || []).includes('veyrian') ? [['merrin', 'Veyr\'s envoy at Avel left an hour before the gates were barred. I have the page. So does he, now.']] : []),
    [null, 'They have taken her gloves. Her hands are bound in front of her, where the whole square can see the left one.'],
    [null, "Wren's left hand has been in her pocket since Crownfall. She takes it out."],
    ['wren', 'Up.'],
  ];
}
/** home, written to */
export function letter(save) {
  return [
    [null, 'Before dawn Wren writes to Hollowmarch, on the back of a Regent\'s proclamation.'],
    ['wren', `Hessa. We have the crown. It was under the capital the whole time, in a chair.${save.flags.exile ? ' Thale put it there.' : ''}`],
    ['wren', 'There is a princess in chains in the square, with my face. We are going to get her.'],
  ];
}
