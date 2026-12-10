// The march between battles: what each place says, and how it changes as Act I goes on.
//
// Nothing here explains the story. Each place shows one thing from the present (a tax, a peddler, an argument) and
// lets a thread of the past show through it: a ritual whose meaning is lost, a document that disagrees with itself,
// stone older than Avarre. The player should meet the mysteries long before learning they are the main story.
// (See docs/STORY.md, "Narrative design principles".)
//
// A place's lines depend on how far Act I has gone (the stage: 0 before the fords, 1 after, 2 after Greywater, 3 after
// Crownfall), on who walks with Wren (Tamsin and Corlis join at Greywater), and on what the company has done on the
// road (Pennant camps broken, who has grown). Its stage is part of what the map remembers as seen, so a place
// speaks again when it has something new to say.
import { absent } from './classic.js';

/** how far Act I has gone */
export function stageOf(flags) { return flags.crownfall ? 3 : flags.greywater ? 2 : flags.smoke ? 1 : 0; }

/** who walks with Wren on the road at this stage (speakers only) */
function walking(stage) { return new Set(['wren', 'garran', 'maud', 'ansel', ...(stage >= 2 ? ['tamsin', 'corlis'] : [])]); }

/** state: the save ({ flags, bands, roster }) -> { lines, key } for a place, or null if it has nothing of its own */
export function placeLines(id, state) {
  const s = stageOf(state.flags), gone = absent(state), w = new Set([...walking(s)].filter((k) => !gone.has(k)));
  const beaten = Object.values(state.bands || {}).filter((b) => b && b.beaten).length;
  const W = PLACES[id]; if (!W) return null;
  const bands = state.bands || {}, fate = (b) => (bands[b] && bands[b].fate) || null;
  const lines = W({ s, w, gone, beaten, fate, flags: state.flags || {}, roster: state.roster || {}, found: state.found || {} }).filter(Boolean);
  // a place changes its mind about what it says when the stage does, or when the road has changed it
  const key = `${s}${W.counts ? (beaten >= 2 ? '+' : '') : ''}${(W.watch || []).map((b) => (fate(b) ? `:${b}=${fate(b)}` : '')).join('')}`;
  return { lines, key };
}

const LEVEL = (roster, name) => (roster[name] && roster[name].level) || 1;

const PLACES = {
  // ---------------------------------------------------------------- home
  hollowmarch: ({ s, w, roster, fate, flags, gone }) => {
    const news = [
      fate('b1') === 'fed' ? [null, "Two of Jory Pask's foragers have turned up asking for harvest work. Maud has set them to the turnips, and counts the spoons."] : null,
      fate('b4') === 'joined' ? [null, "Bram Tolley's old guardsmen drill the militia on the green. The children have stopped playing Pennants and play road guard."] : null,
    ];
    if (s === 0) return [[null, 'Hollowmarch. The old wisteria hangs over the green. Everyone who can hold a spear has gone down to the fords.'], ...news];
    if (s === 1) {
      const grown = [['maud', 'Maud Fenner'], ['ansel', 'Brother Ansel']].filter(([, n]) => LEVEL(roster, n) >= 3);
      return [
        [null, 'Hollowmarch. The posts are manned again, and someone has hung fresh wisteria over the gate.'],
        ['maud', "Tobin wants to know if we're an army now. I told him armies get paid."],
        grown.some(([k]) => k === 'maud') ? ['ansel', "Maud took three of them at the fords from the high bank. The children have been playing at it all morning, with sticks."] : null,
        grown.some(([k]) => k === 'ansel') ? ['maud', "Ansel stitched up half the militia with one hand and blessed them with the other. He won't say where he learned it."] : null,
        ...news,
        ['wren', 'Garran. You said there was something you should have told me.'],
        ['garran', 'On the road. Not here. Not where they can hear.'],
      ];
    }
    if (s === 2) return [
      [null, 'Hollowmarch. Word has come up the road ahead of the company: Greywater has fallen, and Hollowmarch did it.'],
      [null, "While the company was away, raiders came down the north lane. The march held, but the Pasks' barn burned to the ground."],
      ['Dav Coldwell', 'You said the north lane would keep, Wren. You took the last of the spears down the Greywater road.'],
      ['wren', 'I said it would keep.'],
      [null, 'Dav Coldwell nods, and goes back to helping the Pasks. He does not say anything else, which is worse.'],
      // the fifteen scenes 6: wrong without being incompetent, and Maud has blankets to carry
      ...(w.has('maud') ? [
        [null, "Maud is carrying blankets from her mother's to the Pasks'. Wren takes half of them without being asked."],
        ['wren', 'I thought we had enough time.'],
        ['maud', "We didn't."],
        ['wren', 'I was trying to save both.'],
        ['maud', 'I know.'],
        ['wren', 'What would you have done?'],
        ['maud', "I don't know, Wren."],
        [null, "They walk on. The blankets smell of Maud's mother's cupboard."],
        ['wren', "Dav won't look at me."],
        ['maud', "He will at the thaw. He'll want someone to tell him where the hawthorn is."],
        ['maud', "Keep them out of the mud. They're the good ones."],
      ] : []),
      ...news,
      ['corlis', "Old Nan won't sell me eggs; she remembers my face from the mill. She gave me them instead. She says that's different."],
      [null, "Tobin's sister is marrying the cooper's boy on the green. For one afternoon nobody says the word Pennant."],
      ['tamsin', "Nobody here has asked who your mother was, Wren. Not one person. In the capital it's the first thing they'd ask."],
      ['wren', "In the capital nobody would know I can set a snare."],
    ];
    return [
      [null, 'Hollowmarch, the night before the company leaves for the capital. The King\'s Star is up before the sun has set.'],
      ...news,
      ({
        parley: [null, 'Word has it the captain of Hollowmarch walked through a Veyrian army and talked its princess out of a war. Nobody believes it.'],
        held: [null, 'Word has it Hollowmarch held Crownfall till the Star set. Tobin has told it four times tonight; the vale gets wider each time.'],
        fell: [null, "Word has it Wren struck down the princess of Veyr. The march is proud of it. Wren hasn't said a word."],
      })[flags.crownfallHow] || null,
      // scene 78: the hearing again, and nothing about her mother can settle it (DIRECTION.md, the eighth pass)
      [null, "Under the wisteria, one last hearing. Ellin Fenwick's boy Jem, sixteen, wants to march with the company. Ellin says no."],
      [null, '"You\'re the queen now, they say," says Dav Coldwell. "Say which, and it\'s said."'],
      ['wren', "If I say it because of my mother, it holds till I'm out of sight. Jem. Who keeps the watch on the fords when we've gone?"],
      [null, `Jem looks at the ring. Nobody answers. ${['Maud Fenner', 'Tobin the Drover'].filter((n) => !gone.has(n)).map((n) => `${n.split(' ')[0]} is going. `).join('')}The goat is going.`],
      ['wren', 'Then you keep it this winter. At the thaw, if you still want the road, your mother walks you to the gate. Does the green agree?'],
      [null, "Hands go up round the ring. Dav Coldwell's goes up first. Ellin's goes up last, and slowest, and stays up."],
      // the rest of the night is walked, not told: goodbyes on the green, and the leaving chosen at the gate (rooms.js FAREWELL)
      [null, 'The ring breaks up into a supper. People have come up the road for it who were never asked.'],
    ];
  },

  // ---------------------------------------------------------------- north of the river (open from the start)
  // A ritual whose meaning has been lost: the march still asks its questions out loud, into a shaft, and nobody
  // remembers why. (The Well-Cities, Act III.)
  'shrine-north': ({ w }) => [
    [null, 'The cliff shrine. A star is cut over the door. In the floor there is a round stone lid with an iron ring, worn bright by hands.'],
    [null, 'A rough stone seat faces the door, its back to the shaft, forced into finer floor. Something bright shows in the cracks.'],
    [null, 'By the door, a rag of red is knotted in a black copper socket.'],
    ['maud', "We tie a new rag on at midsummer. Red. For luck, Mother says. Whose luck, she doesn't say."],
    ['ansel', 'When the King\'s Star is up, the march folk lift the lid and say their question down into the dark. Then they put it back.'],
    ['ansel', "Nothing answers. They do it anyway, as their grandparents' grandparents did, the last time it came round."],
    ['ansel', 'My church says the Star once punished a city for asking. Veyr\'s says it heard one. I went to learn which. I came back alone.'],
    w.has('tamsin') ? ['tamsin', 'A lid over a shaft, a star over the door, and a rite nobody can explain. The College would give a Lamp for this floor.'] : null,
  ],
  'shrine-hill': ({ s, w }) => [
    [null, "A hill shrine. Offerings on the step: a twist of wool, a copper, a child's wooden sword."],
    ['maud', "You leave something you'd miss. Mother left her wedding ring, the spring the king died. You ask out loud, and never tell after."],
    [null, 'Tucked under the copper is a strip of bark with a tally scratched on it: a debt, paid off notch by notch. The last notch is fresh.'],
    // the fifteen scenes 8: the other church, as one old man with a leaking roof
    ...(s >= 1 && w.has('ansel') ? [
      [null, "Inside, an old priest in Veyr's violet, washed nearly grey, is setting a bucket under a drip. He sees Ansel's sun."],
      ['the priest', "You're Starward."],
      ['ansel', 'I am.'],
      ['the priest', "There's another bucket behind the door. The roof leaks in two places."],
      [null, 'Ansel fetches the bucket.'],
      ['the priest', 'Your church says the Star punished a city for asking. Do you believe that?'],
      ['ansel', 'Some mornings.'],
      ['the priest', 'And the others?'],
      ['ansel', 'The others are difficult.'],
      ['the priest', "Stay for supper. It's turnips. It is always turnips."],
    ] : []),
  ],

  // ---------------------------------------------------------------- the Greywater road (open once the fords are held)
  // Competing systems of taxation: three tallies on one door.
  mill: ({ s, w, found }) => found.millTurning ? [
    [null, 'The mill at the fords. The wheel is back on its axle and the stones are turning. A sack of grain hangs where the tallies were.'],
    [null, "The mill is empty. On the sack, in a child's hand: FOR WHOEVER IS HUNGRY. THE MILLER IS AT HIS SISTERS."],
  ] : [
    [null, 'The burnt mill. The wheel has come off its axle and lies in the race, rocking in the current, carrying nothing.'],
    [null, 'The race is a squared stone chamber far too big for one wheel, with numbered gate-slots and an iron ring to tie a boat to.'],
    [null, "Three tally-sticks are nailed to the door: the old royal tithe, Lord Vantry's levy, the Pennants' crown tax."],
    ['maud', 'The miller paid all three. Then the third lot burned him out for being late.'],
    s < 2 ? ['maud', "Now he pays nobody. That's what a burnt mill is for."] : null,
    w.has('tamsin') ? ['tamsin', 'Gate-slots, numbered gates, and a ring to tie a boat to. Somebody brought boats up the Hollow once. Big ones.'] : null,
    w.has('corlis') ? ['corlis', "I was here. I held their horses while they lit it. I'd like to tell you that was somebody else."] : null,
    w.has('corlis') ? ['wren', "Then put his wheel back up before we go."] : null,
    w.has('corlis') ? [null, 'It takes Corlis the rest of the afternoon, and the skin off both palms. Nobody helps him. He does not ask.'] : null,
  ],
  // Documents that disagree with themselves. (The night Aldren died, Act III, chapter 8.)
  lamp: ({ w }) => [
    [null, 'A Lamp safehouse: a cottage with a lamp in the window, and nobody home.'],
    [null, "Two proclamations of the king's death on the table. One says fever, the ninth night of spring; one the twelfth. Both sealed."],
    ['garran', 'It was the ninth.'],
    w.has('tamsin') ? ['tamsin', "Two seals, two dates, one dead king. The College keeps both copies. We don't get to choose which history is convenient."] : null,
  ],
  // A village that did well without royal protection, and remembers who made the road safe.
  'hamlet-east': ({ s, beaten, fate }) => [
    [null, 'Wennick. Good roofs, a full granary, no lord\'s banner. The watch-bell hangs from an eagle-cut stone, upside down.'],
    [null, '"Who keeps you?" Wren asks. The reeve shrugs. "We do. The second winter without a king, we stopped waiting for one."'],
    beaten >= 2 ? [null, '"We heard about the Pennant camps you broke on the road. The road\'s cheaper this year. Wennick remembers who made it so."'] : null,
    // what keeping yourselves costs: nobody above you to hand a hard thing to
    s >= 1 ? [null, 'A new gallows on the green. "A man killed his neighbour over a boundary stone," says the reeve. "No lord, no judge, so we voted."'] : null,
    fate('b6') === 'sent' ? [null, "Marta Quell's families are living in the long barn. The granary is not full any more."] : null,
    s >= 2 && fate('b6') !== 'sent' ? ['maud', "They shut their gate on the Ashby families the fever winter. A king would have made someone else decide. That's what kings are for."] : null,
    // the fifteen scenes 13: an outstanding matter (game.js notes it; the queen's spring answers it, endings.js)
    ...(s >= 2 ? [
      [null, 'A small girl plants herself in front of Wren. "My mother says you might be queen."'],
      ['wren', 'I might.'],
      [null, '"Can you make Thursdays against the law?"'],
      ['wren', 'Why Thursdays?'],
      [null, '"Washing."'],
      ['wren', "I'll consider it."],
    ] : []),
  ],
  // Architecture older than Avarre, and the Hollow Folk, who count what the census doesn't. (Chapter 4; the Empire.)
  hand: ({ fate, found }) => [
    [null, 'The Sunken Hand: a stone hand as tall as a house, older than any wall in Avarre, rising palm up out of the forest floor.'],
    ['garran', "There's one like it at Saltmere, half in the harbour. I never wondered what it was holding."],
    ['wren', "Nothing. It's waiting to be given something."],
    [null, 'Below the wrist, a Hollow Folk woman cutting reeds looks up at Wren. "You\'ve grown. The forest still counts you."'],
    fate('b5') === 'beaten' && !found.cartLost ? [null, "Three of the children from the cart are cutting reeds beside her. One leaves a twist of reed on Wren's boot."] : null,
    found.cartLost ? [null, 'Along the bank, five places have been cut back to the mud and left. Nobody is cutting reeds in them.'] : null,
  ],
  // Trade in counterfeit relics.
  'hamlet-coast': ({ s, fate }) => [
    [null, "Greywater Point. A peddler on the shingle sells the true crown of Avarre, the royal ring, and a splinter of the king's bed."],
    ['maud', "That's the third true crown I've seen this year."],
    [null, '"The other two were fakes," says the peddler.'],
    s >= 2 ? [null, "Today he also has a silver coin cut from Lord Vantry's crown, with a king's face stamped on the inside. That one, at least, is real."] : null,
    fate('b3') === 'driven' ? [null, "Since Ide Carrow's band left the road, boats come in by night from the south. The Point sleeps with its nets in the house."] : null,
    fate('b3') === 'driven' ? ['maud', "My cousin won't look at me."] : null,
    fate('b3') === 'spared' ? [null, "Ide Carrow's people are mending nets on the shingle. The Point calls them the road-watch now."] : null,
    [null, 'A blue rowing boat lies keel-up, its name in a script nobody can read. It washed in eleven years ago. They repaint it each spring.'],
  ],

  // A right that was painted over: the Crown once granted free passage here, and a self-made king sold it back as a
  // toll. Institutional memory (docs/DIRECTION.md, second pass): what the realm forgot it had. Proposed; for review.
  checkpoint: ({ s, w }) => [
    [null, "The Spine checkpoint, empty since Greywater fell. The chain's iron eye is worn far deeper than twelve years could wear it."],
    [null, 'The toll board, freshly painted: a copper a head, two for a cart, four for a coffin. Soldiers: nothing.'],
    ['maud', 'Four for a coffin. He charged the dead to go home.'],
    w.has('tamsin') ? ['tamsin', "Under the paint: 'By leave of the Crown, free passage to all who walk.' Somebody painted over a right and called it a toll."] : null,
    s >= 3 ? [null, 'The chain is down now. Someone from Ashby has hung it across their pig pen.'] : null,
  ],

  // ---------------------------------------------------------------- Crownfall vale (open once Greywater has fallen)
  // Veyr's law, seen from the Avarran side of the road: they hang their own. (Seraphine's people are not a horde.)
  gibbet: ({ s }) => s < 2 ? [
    [null, 'A bare rise over the vale road, with a good view both ways and an old post on top for nothing in particular.'],
  ] : s === 2 ? [
    // Veyrian authority answers for itself: whoever orders a sentence signs it, and what was taken is paid back
    [null, "A Veyrian hangs on the gibbet over the road. The board round his neck: FOR THREE HENS TAKEN AT ASHBY. VEYR HAS PAID. S."],
    ['garran', "Signed. In Veyr whoever orders a sentence puts her name to it, and pays for what was taken."],
  ] : [
    [null, 'The gibbet is empty. Someone from Ashby has buried the Veyrian at its foot, under a stone with nothing written on it.'],
  ],
  // The border is younger than the road (the empire before the kings; Act III, Before the Crown). Proposed; for review.
  boundary: ({ w }) => [
    [null, "A boundary stone beside a road gone to grass: Avarre's lion on one face, Veyr's star on the other, both over something older."],
    w.has('tamsin') ? ['tamsin', "Under both: an imperial eagle. It's no border stone. It's a mile-stone, from when the vale was the middle of one country."] : ['maud', "Somebody's lion is sitting on somebody's star. The sheep use it for scratching. That's the only treaty that's held."],
    w.has('tamsin') ? ['tamsin', "Whose vale? The road's. Everybody walked it. That's what a mile-stone is for: so everyone counts the same miles."] : null,
  ],
  // Veterans who remember the same war differently. (The Burning of Avel, chapter 5.)
  'hamlet-vale': ({ s, w, fate, found }) => [
    [null, 'Ashby. Two old soldiers outside the alehouse argue about the burning of Avel. "Veyr fired it." "Lightning." Both were there.'],
    w.has('tamsin') ? ['tamsin', "Write both down. One day someone will want the version that lost the argument."] : null,
    s >= 3 ? [null, 'Since the Veyrians came over the pass, they have found something new to disagree about: Crownfall.'] : null,
    s >= 3 && found.valeFarms != null && found.valeFarms < 4 ? [null, "The families from the burned farms sleep in the alehouse. The old soldiers have given them their bench, and argue standing."] : null,
    s >= 3 && found.valeFarms === 4 ? [null, "Every farm in the vale stands. A Mist pennant hangs over the alehouse door; the old soldiers argue whose idea it was."] : null,
    [null, "The hearth sits on three worn blue stones. Across the lane a widow hangs her husband's coat out for whoever needs it."],
  ],
};
PLACES['hamlet-east'].counts = true; // Wennick hears about the bands
// which bands' fates each place has something to say about
PLACES.hollowmarch.watch = ['b1', 'b4']; PLACES['hamlet-east'].watch = ['b6'];
PLACES.hand.watch = ['b5']; PLACES['hamlet-coast'].watch = ['b3']; 
