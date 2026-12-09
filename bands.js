// The Grey Pennants are not one enemy. "Pennant" is what the march calls any armed band without a lord: deserters,
// toll-takers, the last of the king's road guard, men who sell children, families on carts with spears. Each band on the
// road is a group of people with a reason to be there, and most of them can be dealt with some other way than a fight.
// Every answer has a cost, and breaking a band does not automatically make its corner of the march better: some of
// them were the only thing standing between a village and something worse.
//
// A band: who they are (kind, title, leader), what the company sees when they meet, what it can do instead of fighting
// (options), who can talk the leader down in battle (talk), and what each outcome leaves behind (fates). The places
// and the camp read the fates (march.js, company.js); game.js applies them.
//
// Outcomes ("fates") a band can end in:
//   beaten   broken in battle                         gone from the road
//   fed      given food and sent home                  gone
//   sent     given food and sent on to Wennick         gone, and Wennick takes them in
//   spared   left to keep the village it guards        stays, and leaves the company alone
//   driven   ordered off the road it kept              gone, and the coast it guarded is open to raiders
//   joined   came over to the company                  gone; their sergeant fights with the company from then on
//   hired    paid in coin to hold the vale             gone; they come to Crownfall on the company's side
//
// Four bands are the principal encounters of Act I: Jory (b1), Tolley (b4), the Ferrier (b5), Marta (b6). Ide Carrow
// (b3) is optional and cannot be fought: a band nobody appointed, keeping a road nobody else would, and the company has
// to decide whether that is authority (docs/DIRECTION.md, decision 3).

export const GONE = new Set(['beaten', 'fed', 'sent', 'joined', 'driven', 'hired', 'turned']);
export const PEACE = new Set(['spared']);

/** id -> the band's people. Ids and places are in world.js (BANDS). */
export const PEOPLE = {
  b1: {
    kind: 'deserters', title: "Odo's foragers", size: 3,
    leader: { name: 'Jory Pask', cls: 'duelist' }, troops: ['archer', 'duelist'],
    meet: (c) => c.s === 0 ? [
      [null, "Three of Odo Brask's foragers, camped by the road. Thin, and not as fierce as their rag."],
      ['maud', "That one's Jory Pask. Weaver's son from the ford hamlet. He used to sell me thread."],
      ['wren', 'Then he knows where home is.'],
    ] : [
      [null, "What is left of Odo Brask's foragers, three of them. With Odo gone there is no pay, and nowhere to go."],
      ['garran', "They've nobody to pay them now. That makes them worse, not better."],
      ['maud', "Or hungrier. It's the same thing out here, mostly."],
    ],
    options: [{ label: 'give them food, send them home', cost: 2, fate: 'fed', lines: () => [
      ['wren', "Two days' meal. Take it home, Jory. Your mother still keeps the loom going."],
      [null, 'Jory Pask looks at the sack for a long time. Then he cuts the grey rag off his spear and leaves it in the road.'],
    ] }],
    talk: { by: 'Wren', wounded: true, fate: 'fed', lines: [['wren', "Jory! Go home. Nobody in the march is coming after you."], ['Jory Pask', "...You'd better be right."]] },
    // the road home from the fords, at dusk: the first fight the company can end without winning it
    ambush: {
      intro: [
        [null, "On the road home, in the dusk, three of Odo Brask's foragers step out of the hedge with their spears levelled. They were at the fords. They ran."],
        ['maud', "That's Jory Pask. Weaver's son from the ford hamlet. He used to sell me thread."],
        ['Jory Pask', "Your packs. Put them down. Don't make me, Maud. Please don't make me."],
        ['garran', "He's frightened, not cruel. A frightened man needs a reason to stop. Hurt him enough to hear you, Wren, and then give him one."],
      ],
      goal: 'Jory Pask is frightened, not cruel. Wound him, then bring Wren next to him and choose talk. Or rout the band.',
    },
    win: 'In their packs: a list of three farms and what each still owes Odo. The company burns the list.',
  },
  b3: {
    kind: 'protectors', title: "Ide Carrow's band", size: 4,
    leader: { name: 'Ide Carrow', cls: 'warden' }, troops: ['archer', 'duelist', 'archer'],
    peaceful: true, // nobody draws on Ide Carrow: she is a question, not a fight
    meet: () => [
      [null, "A band on the road to Greywater Point, under a grey rag. They don't chase. They wait."],
      [null, '"We keep this road," says their captain, a broad woman named Ide Carrow. "The Point pays us in fish. Nobody else ever kept it for them."'],
      ['maud', "She's telling the truth. My cousin married into the Point. They sleep easier with her on the road."],
      ['garran', 'By whose leave do you keep it?'],
      [null, '"The Point\'s," says Ide Carrow. "Whose leave do you march by?"'],
    ],
    options: [{ label: 'leave them to their road', cost: 0, fate: 'spared', lines: () => [
      ['wren', "Keep your road, then. Keep it well."],
      [null, 'Ide Carrow nods once, the way one captain nods to another.'],
    ] }, { label: 'order them off the road', cost: 0, fate: 'driven', lines: () => [
      ['garran', "This is the march's road. Nobody keeps it under a grey rag."],
      [null, 'Ide Carrow counts the company, slowly, her lips moving. Then she rolls up her rag.'],
      [null, '"Tell the Point it was your idea," she says. By dark her band is gone down the coast.'],
    ] }],
  },
  b4: {
    kind: 'royal', title: 'the old road guard', size: 5,
    leader: { name: 'Sergeant Bram Tolley', cls: 'warden', items: ['lance', 'javelin'] }, troops: ['warden', 'archer', 'rider', 'duelist'],
    meet: () => [
      [null, 'Five Pennants in good order, shields dressed, a rider at each end. Under the grey rag, the faded blue of the old King\'s road guard.'],
      ['garran', '...Bram Tolley. You held the Saltmere road for twenty years.'],
      [null, '"And then there was no king to hold it for, Garran Vale. A man has to eat."'],
    ],
    options: [{ label: 'Garran speaks to them', cost: 0, fate: 'joined', lines: () => [
      ['garran', "There's a march that needs its road held, Bram. It can't pay you much. It'll feed you."],
      ['garran', "And it won't ask you to do anything you'd be ashamed to tell the old king about."],
      [null, 'Bram Tolley looks at Wren for a long moment. Then he takes the rag off his shield.'],
      [null, '"We\'ll hold your road, Sir Garran. And we\'ll see about the rest."'],
    ] }],
    talk: { by: 'Sir Garran Vale', fate: 'joined', lines: [['garran', 'Bram! Look who you\'re fighting!'], ['Sergeant Bram Tolley', "...Hold! Shields down! That's Vale. Hold, damn you!"]] },
    win: "The road guard's last five lie in the grass. In the sergeant's pack: a king's warrant, twelve years old, folded very small.",
  },
  b5: {
    kind: 'predators', title: 'the Ferrier\'s band', size: 5,
    leader: { name: 'the Ferrier', cls: 'reaver', items: ['axe', 'handaxe'] }, troops: ['reaver', 'reaver', 'archer', 'rider'],
    meet: () => [
      [null, 'Grey rags in the old forest, and a cage-cart under the trees. There are children in it. Hollow Folk children.'],
      [null, 'The man they call the Ferrier carries people to the coast and sells them to whoever is buying.'],
      ['the Ferrier', "Hollowmarch. I've heard of you. You feed deserters and you talk to bandits."],
      ['the Ferrier', "Everybody sells somebody, girl. Your Crown sold the march for a tithe. Vantry sells the roads. I sell what nobody bothered to count."],
      ['wren', 'Open the cart.'],
      ['the Ferrier', 'Make me an offer.'],
      ['wren', 'No.'],
    ],
    options: [], // there is nothing to talk about
    // the fight is about the cart: it stands behind his line, and anyone who reaches it can open it
    cart: {
      at: [18, 8], title: 'The cage-cart',
      text: "Five Hollow Folk children, very quiet, the way children are when being quiet is all they have left. The lock is a cheap one. Nailed inside the cart is a tally-stick with an ash-grey handprint burned into it.",
      intro: [['garran', "The cart, Wren. If it goes, it goes to the coast, and nobody finds it again."], ['wren', 'Then somebody gets to the cart. Everyone else, keep him busy.']],
      goal: 'Fell the Ferrier, or rout the band. The cage-cart is behind his line: anyone who reaches it can open it. Wren commands: if Wren falls, the company falls back.',
      opened: [[null, 'By the time the Ferrier falls, the children are out of the cart and up a tree. They will not come down for anyone except Ansel, and then all at once.']],
      // not reached: the battle is still won, and the children are still gone. The march remembers (found.cartLost):
      // the reed-cutter's bank (march.js hand), the camp after (company.js ferrier), the court under the leaves (rooms.js)
      shut: [
        [null, "Before the Ferrier falls, his last man whips the cart's horse for the coast road. Garran goes after it alone, and is not back until dark."],
        [null, "He comes back with the cart's tailboard, which came off at the second bridge. The ash-grey tally is still nailed to it."],
        ['garran', "After the bridge the road is stone, and I lost the wheel marks. I'm sorry, Wren."],
        ['wren', "Don't be sorry. Remember the road."],
      ],
      won: 'The children go home up the forest road, and the Hollow Folk come down to meet them.',
    },
    win: "The Ferrier's band scatters into the trees.",
    foe: 'aggressive',
  },
  b6: {
    kind: 'displaced', title: 'the carts from Avel road', size: 5,
    leader: { name: 'Marta Quell', cls: 'rider' }, troops: ['duelist', 'archer', 'warden', 'duelist'],
    meet: () => [
      [null, 'A line of carts with spears on top. Pennants, with their families inside: grandmothers, babies, a crate of geese.'],
      [null, '"Our lord died in the eighth year," says Marta Quell, "and his heir sold the land out from under us. We take what we need to get through. We\'re sorry about it."'],
      ['ansel', "She means it. That doesn't make the farms they take from less hungry."],
    ],
    options: [{ label: 'give them food, send them to Wennick', cost: 3, fate: 'sent', lines: () => [
      ['wren', "Wennick has good land and nobody to work half of it. Go there. Tell the reeve the Hollowmarch company sent you."],
      ['maud', "That's three days of meal, Wren."],
      ['wren', "It's three days of meal or three weeks of them on the road."],
      [null, 'The carts turn east. The geese complain all the way.'],
    ] }],
    talk: { by: 'Brother Ansel', wounded: true, fate: 'sent', lines: [['ansel', 'Marta! Enough. There are children in those carts. Go to Wennick: they have land.'], ['Marta Quell', "...Wennick. All right. All right."]] },
    win: 'The band breaks. The carts scatter into the hills, families and all, and where they go now is anyone\'s guess.',
  },
  // The road from Greywater to Crownfall had nothing to decide (docs/DIRECTION.md, seventh pass: the longest stretch of
  // reading without a choice). Three answers, each readying the company for Crownfall a different way: fight them for a
  // Horseslayer against Veyr's riders; feed them, cheaply; or spend coin (Hob's currency) to have them fight beside you.
  b7: {
    kind: 'deserters', title: 'Veyrian deserters', size: 4,
    leader: { name: 'Petra Voss', cls: 'duelist', items: ['sword', 'vulnerary'] }, troops: ['archer', 'warden', 'rider'],
    meet: () => [
      [null, 'In a sheepfold below the road: four Veyrian soldiers, with the violet cut off their sleeves.'],
      ['Petra Voss', "Deserters. The princess hangs looters, and we looted. We know every sheep-track in this vale. Feed us and we go over the hills. Pay us, and we'll fight her beside you when she comes."],
      ['maud', 'Their own side?'],
      ['Petra Voss', 'Our side hangs us. That makes you our side, at the right price.'],
    ],
    options: [
      { label: 'give them food, let them go over the hills', cost: 2, fate: 'fed', lines: () => [
        [null, 'They eat standing up, and are gone by the sheep-tracks before the pot is cold.'],
        ['Petra Voss', "The riders come by the north pass. They always do. Watch it."]] },
      { label: 'pay them to fight beside you at Crownfall', coin: 400, fate: 'hired', lines: () => [
        ['Petra Voss', "Paid in advance. That's more than Veyr ever did. We'll come down behind your castle when it starts."],
        [null, '(At Crownfall, Petra Voss and her deserters will join the fight on the third turn.)']] },
    ],
    talk: { by: 'Corlis', wounded: true, fate: 'fed', lines: [['corlis', "Voss! I ran from the Pennants. Nobody hanged me for it. Go home."], ['Petra Voss', "...Home's further than you think. All right. All right."]] },
    win: 'The deserters break for the sheep-tracks. Among their kit is a Veyrian horse-lance: they knew what was coming over the pass.',
    coin: 150,
  },
};

/** the band's own name for a menu, and its people as an army */
export function bandArmy(id, level) {
  const P = PEOPLE[id], L = P.leader;
  const lead = { cls: L.cls, name: L.name, look: P.look || 'pennant', boost: { hp: 2, str: 1, ...(L.boost || {}) } };
  if (L.items) lead.items = L.items;
  if (P.talk) lead.talk = { by: P.talk.by, wounded: !!P.talk.wounded, lines: P.talk.lines };
  return { red: [lead, ...P.troops.map((cls) => ({ cls, look: P.look || 'pennant' }))], foeLevel: level + 1 + (P.level || 0), foe: P.foe || null };
}
