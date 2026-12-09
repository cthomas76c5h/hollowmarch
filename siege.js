// The siege of Greywater (Chapter 2), as the march plays it. Vantry's drawbridge is up when the company arrives.
// Three ways in, each a different kind of siege, and the march remembers which one the company took:
//   the sluice    an imperial sluice-gate on the sea wall drains the moat; the company wades the mud under the archers
//   the turncoat  Captain Edda Dunmore holds the bridge foot, paid in Vantry's coin; Tamsin shows her what is stamped
//                 on the back of it, and she signals the gate (Northampton, 1460: the defences opened from inside)
//   the sortie    wait him out: on the seventh turn Vantry lowers the bridge himself to send his riders out
// Meanwhile Vantry's new coin hires Pennants, who come up the road behind the company.
// Coordinates are the Greywater field's (greywater.js); the chapter's text and army are campaign.js's.

const BRIDGE = [15, 6];
// the moat's south arm and its west arm: what the sluice drains (the sea end stays sea)
const MOAT = [...Array.from({ length: 8 }, (_, k) => [11 + k, 6]), ...Array.from({ length: 6 }, (_, k) => [11, k])];

// the low fields south of the road, between the company's camp and the moat: what the rain turns to mud
const MUD = [[7, 8], [8, 8], [9, 8], [10, 8], [13, 8], [14, 8], [15, 8], [4, 9], [5, 9], [7, 9], [8, 9], [10, 9], [11, 9], [13, 9], [14, 9], [15, 9],
  [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [14, 10], [15, 10]];

export const SIEGE = {
  turnLimit: 30, // a shut gate costs time: six more turns than the open-field chapter had
  goal: "Fell Lord Mercer Vantry, or hold his keep through a whole enemy phase. The drawbridge is up: open the sluice by the sea, win over the captain at the bridge foot (Tamsin), or wait for Vantry to come out. Within 2 tiles of Vantry his soldiers are paid, and fight harder (a coin over their heads): draw them off him. From the third turn it rains: the low fields south of the road go to mud, and bows hit less often, theirs and yours.",
  intro: [
    [null, 'Greywater, in the rain. The drawbridge is up, and the moat is the width of a river.'],
    ['maud', "There's an old sluice on the sea wall. My cousin's man says the moat used to drain out through it."],
    ['tamsin', "And the captain at the bridge foot is Edda Dunmore, Old Guard, paid in Vantry's coin. I wonder if she's ever turned one over."],
    ['garran', "His men crowd round him like gulls round a herring boat. Near him, they're paid. Away from him, they're men in the rain."],
  ],
  visits: [
    { at: [18, 7], title: 'The sluice-gate', text: "An iron wheel in the sea wall, older than the castle and older than the wall. Its housing is fitted without mortar, a bright line in every joint; round it is the plain squared stone of the Empire, with an eagle on the keystone. It turns, slowly. Somewhere under the bridge a gate opens to the sea, and the moat begins to run out.",
      shift: { id: 'sluice', tiles: MOAT, to: 's', note: 'The moat runs out to the sea. Wade the mud to the gate!' } },
    { at: [16, 7], title: 'The gate-stone', item: 'vulnerary', text: 'Cut over the bridge foot: LORD MERCER VANTRY, REX AVARIAE. The College would tell you Avarre has two Rs. The mason who cut it was paid in the new coin. Someone has left a flask in the niche below, for whoever reads it.' },
  ],
  // a fourth way in, for whoever carries the Lamplighter's Lantern (the city with no name): only the lantern shows it
  postern: { at: [10, 3], hidden: true, title: 'A postern under the ivy', text: "The lantern shows a line of stepping stones just under the moat, and a low door in the wall above them: a postern, bricked up by somebody in a hurry. The bricks come out by hand.",
    shift: { id: 'postern', tiles: [[11, 3], [12, 3]], to: 's', note: 'The postern is open: wade the stepping stones into the courtyard! (No horse will take it.)' } },
  // the second problem (DIRECTION.md, twelfth pass): the counting-house in the courtyard, with the old coin not yet
  // melted and the clerk who kept the rolls. Vantry has it fired on the tenth turn: whoever gets inside first saves it.
  // The quick ways in (the turncoat, the sluice) leave time; waiting for the sortie barely does.
  counting: { at: [13, 3], title: 'The counting-house', cry: true, until: 10,
    lost: "Smoke from the courtyard: Vantry's men have fired the counting-house, with the rolls and the old coin in it.",
    text: "Pim Asher, Vantry's clerk, has barred himself in with the tax rolls and three chests of the old coin, kings' faces and all, that never reached the furnace. \"He said burn it,\" says the clerk. \"I can't read a thing I've burned.\"" },
  countingGoal: ' The counting-house in the courtyard holds the old coin and the rolls: Vantry will fire it on the tenth turn. Get someone inside first.',
  countingIntro: [
    ['tamsin', "And the counting-house, in the courtyard. Every tax he's taken is on a roll in there. If he loses, he burns it. Men like Vantry always do."],
  ],
  countingAfter: {
    saved: [[null, "Pim Asher hands Tamsin the rolls of Greywater, every tenant's name and every coin taken. The tenants come up to the counting-house all evening, to hear their own names read out."]],
    burned: [[null, "The counting-house is a shell. The tenants stand around it in the rain. What Vantry took from whom is ash now, and every one of them is sure it was more."]],
  },
  // the captain at the bridge foot (the red army's ninth, campaign.js): Old Guard, paid in melted kings
  turncoat: { cls: 'duelist', name: 'Captain Edda Dunmore', look: 'vantry', items: ['sword', 'javelin'], boost: { hp: 3, skl: 2 },
    talk: { by: 'Tamsin Hale', lines: [
      ['tamsin', 'Captain Dunmore! Your pay. Turn a coin over.'],
      ['Captain Edda Dunmore', "...There's a king on the back of it. An old one."],
      ['tamsin', "Six of them, if you melt enough. He's paying you in the treasury's ashes. Whose soldier are you?"],
      ['Captain Edda Dunmore', "Not his. Not any more. GATE! It's Dunmore! Lower the bridge!"],
    ], shift: { id: 'turncoat', tiles: [BRIDGE], to: '=', note: 'Dunmore signals the gate. The drawbridge comes down!' } } },
  // the weather's rule (DIRECTION.md, fourteenth pass): the rain sets in on the third turn. The low fields south of the
  // road go to mud (the roads stay hard), and every bowstring on the field goes slack: Vantry's wall archers and Maud
  // alike. Mud alone made the siege harder for the company and nothing else (sims, level 4: 30 wins in 60 dry, 17 in
  // the mud); the wet strings make the rain a change of plan for both sides, not a penalty for one.
  shifts: [{ id: 'sortie', turn: 7, side: 'red', tiles: [BRIDGE], to: '=', note: "Vantry's household riders sally from the gate!" },
    { id: 'rain', turn: 3, side: 'blue', tiles: MUD, to: 'm', wet: true, note: 'The rain sets in. The low fields go to mud, and every bowstring on the field goes slack.' },
    // a siege can't simply stall (docs/ACT_I_REVIEW_5.md): on the twentieth turn Vantry's money is gone. Nobody near him is
    // paid any more, and he leaves the keep alone to finish it himself; his garrison keeps its posts. A patient company gets its battle.
    { id: 'purse', turn: 20, side: 'red', tiles: [BRIDGE], to: '=', unpay: 'red', rouse: ['Lord Mercer Vantry'], note: "Vantry's coffers are empty. Nobody near him is paid any more, and he comes down from the keep to finish it himself!" }],
  reinforce: [
    { turn: 4, side: 'red', at: [0, 8], note: "Grey Pennants on the road behind you, paid in Vantry's new coin.", units: [
      { cls: 'reaver', look: 'pennant' }, { cls: 'archer', look: 'pennant' }] },
    { turn: 7, side: 'red', at: [15, 4], units: [{ cls: 'rider', look: 'vantry' }, { cls: 'rider', look: 'vantry' }] },
  ],
  /** how the company got in, from the battle's shifts (first one wins): 'sluice' | 'turncoat' | 'sortie' */
  how: (shifts) => shifts.find((id) => ['sluice', 'turncoat', 'postern', 'sortie'].includes(id)) || 'sortie',
  after: {
    sluice: [[null, "They'll tell it in the march as the day Hollowmarch walked through Vantry's moat. Most of the company is still getting the mud out of its boots."]],
    turncoat: [[null, "Captain Dunmore stands apart from both armies with Vantry's coin in her open hand. Neither army is sure yet what to call her."]],
    postern: [[null, "Greywater cannot work out how Hollowmarch got into the courtyard. Vantry's steward swears the postern was bricked up in his grandfather's time. It was. Badly."]],
    sortie: [[null, 'Vantry opened his own gate in the end. Garran says most sieges end that way: somebody inside gets tired of waiting.']],
  },
};
