// Crownfall (Chapter 3), as the march plays it: the end of Act I, and Seraphine's introduction.
// The sisters' alliance has to be earned through respect, not blood or a shared enemy, and neither sister is simply
// right (docs/STORY.md). So the chapter opens with a parley under truce, not a sighting across a battlefield: Seraphine
// argues the national cost of the Interregnum, Wren the local one. And it can end three ways, each one a different
// first meeting:
//   held    hold until the King's Star sets: she withdraws on her own schedule, and writes instead of coming
//   parley  wound her, then reach her with Wren through her guard: she stands her army down, and comes to talk
//   fell    strike her down: her guard carries her off alive, and an officer brings her words
// After the battle, at the fallen head of Crownfall, the sisters meet (or don't), and Garran learns who carried the
// other child out of Saltmere. Canon: a Veyrian woman who had served at the Avarran court (here, Mirren Fane); the
// childless king of Veyr raised her; Morvane always knew what she was.

export const VALE = {
  goal: "Hold out until the King's Star sets (survive 14 turns), or fell Princess Seraphine, or wound her: once she is losing she will come to meet Wren, and Wren can talk to her from two tiles away. If any Veyrian holds your castle through a whole phase, the vale is lost. Villages pay for your own reinforcements.",
  intro: [
    [null, "Crownfall Vale, the old border between Avarre and Veyr. The King's Star is bright enough now to cast shadows at noon."],
    [null, "Under a flag of truce, at the fallen head of Crownfall, the princess of Veyr comes to meet the captain of Hollowmarch. She brings two guards. Wren brings Garran and Tamsin."],
    ['seraphine', "You're the one the march calls Wren. You broke Odo Brask, and took Greywater with farmers. I wanted to see you."],
    ['wren', "You've seen me. Take your army home."],
    ['seraphine', "In twelve years without a king, Avarran lords have crossed this border forty-one times. I have the name of every Veyrian village they burned. You have one march."],
    ['wren', "And I keep it. Nobody else ever has."],
    // Morvane, first named: sincere, and wrong about what a desperate yes is worth (DIRECTION.md, second pass)
    ['seraphine', "My father's Chancellor taught me to keep that list. Morvane. He says a realm that cannot stop burning should be asked, once, what it wants, and then held to the answer."],
    ['wren', 'Held by whom?'],
    ['seraphine', "...Keep your march, then. Veyr will hold this vale every night the King's Star is up, so that no Avarran with a crown reaches the capital while it's overhead. Your march won't go hungry for it. We pay for what we take."],
    ['garran', 'The shepherds say so. It frightens them.'],
    ['seraphine', "...Who cuts your hair?"],
    ['wren', "Maud. With the shears she uses on the sheep."],
    ['seraphine', 'Of course she does.'],
    ['tamsin', 'Wren. Look at her hand.'],
    [null, "A silver mark on the back of the princess's left hand. The same as the one on Wren's."],
    ['seraphine', "Whatever you think you see, don't. Not here, in front of my soldiers. Hold the vale if you can."],
    [null, 'She pulls her glove on and walks back to her lines without looking round.'],
    ['garran', "We hold until the Star sets. Their mages draw on its light: when it goes down, they'll turn for home. Hold the villages, Wren. They'll pay for every soldier we can muster."],
    ['tamsin', "Or thin her guard and go and talk to her. She came to talk once. People who do that usually mean to again."],
  ],
  // on the princess herself: Wren can talk her down once she is losing (the engine ends the battle: a commander won over)
  // once she is losing she comes to meet Wren, and can be called to from two tiles: reaching her alive was the whole problem
  talk: { by: 'Wren', wounded: true, reach: 2, comes: true, lines: [
    ['wren', 'Seraphine! Enough. Look at the field.'],
    ['seraphine', "I am looking at it. Half of it is mine."],
    ['wren', "And half of them will die for a vale neither of us lives in."],
    ['seraphine', "...You'd say that to my face, with my guard round me?"],
    ['wren', 'I came through your guard to say it.'],
    ['seraphine', 'So you did. VANGUARD! Stand down! Hold where you are!'],
  ] },
  // the second problem (DIRECTION.md, twelfth pass): Vantry's lordless horse, the riders who went up the shepherds' road
  // after Greywater (RIDERS), come over the pass on the fifth turn and burn the vale's farms. Veyr doesn't: Seraphine
  // hangs her own for looting. The farms burn whether or not the company has been to them: guard them, or ride the
  // raiders down, while the vale is held or won.
  raiders: { turn: 5, side: 'red', at: [8, 0], note: "Vantry's lordless horse comes over the shepherds' road with torches! They're making for the farms!", units: [
    { cls: 'rider', look: 'vantry' }, { cls: 'rider', look: 'vantry' }, { cls: 'rider', look: 'vantry', items: ['lance', 'javelin'] }] },
  warned: "Vantry's horse, over the shepherds' road with torches, as Corlis said. They're making for the farms!",
  // the weather's rule (DIRECTION.md, fourteenth pass): meltwater off the Spine. As the Star climbs the river rises,
  // and the ford in the middle of the vale goes under: after that the vale has two crossings, both bridges. It cuts
  // both ways: Veyr's shortest road to the castle, and the company's shortest road to the princess. The Well-City weir
  // the company raised in the city with no name (rooms.js, the iron wheel) still holds water back: it buys two turns.
  flood: (weir) => ({ id: 'flood', turn: weir ? 8 : 6, side: 'blue', tiles: [[11, 6]], to: '~',
    note: weir ? 'The meltwater comes down at last, two turns late. The ford is gone: cross by the bridges.' : 'Meltwater off the Spine: the river rises, and the ford is gone. Cross by the bridges.' }),
  floodGoal: (weir) => ` The river is rising: the ford goes under on the ${weir ? 'eighth' : 'sixth'} turn.`,
  floodIntro: (weir) => (weir ? [
    ['maud', "River's the colour of milk. That's snow coming down off the Spine. By noon you'll not wade that ford."],
    ['garran', 'Not by noon. That weir we raised in the Hollow is holding half of it back. We have a little longer than Veyr thinks.'],
  ] : [
    ['maud', "River's the colour of milk. That's snow coming down off the Spine. By noon you'll not wade that ford."],
  ]),
  homes: [
    { at: [6, 1], title: "The shepherds' croft" },
    { at: [7, 7], title: 'The old watch house' },
    { at: [2, 10], title: 'A croft on the west road' },
    { at: [12, 10], title: "Ashby's lower farm" },
  ],
  homesGoal: " From the fifth turn, Vantry's riders will burn any farm they reach: four in the vale.",
  homesAfter: (n, of) => (n === of ? [[null, "Every farm in the vale is standing. Ashby sends up bread to the castle, still warm, and won't take coin for it."]]
    : n === 0 ? [[null, "Every farm in the vale is burned. The people of Ashby walk up to the castle in the evening with what they carried out, and nobody says anything about whose fault it was."]]
    : [[null, `${of - n === 1 ? 'One farm' : `${of - n} farms`} in the vale burned. Ashby takes the families in, the vale way: a door on its hinges for whoever needs it.`]]),
  /** B.reason -> how the battle ended */
  how: (reason) => (reason === 'talk' ? 'parley' : reason === 'survive' ? 'held' : 'fell'),
  /** what is said on the field as it ends */
  win: {
    parley: [
      [null, 'The Veyrian horns sound the halt. Across the vale, two armies lower their weapons and look at each other.'],
      ['seraphine', "You fight like someone who has never had a choice about it."],
      ['wren', 'I had one. I made it at the fords.'],
      ['seraphine', "Then let me make one. Veyr withdraws to the pass. Not because you've beaten me. Because you came through my guard to talk instead of to kill."],
    ],
    held: [
      [null, "The King's Star touches the western hills. The Veyrian mages draw their fire from it, and with it gone their fire gutters. The horns sound the withdrawal. Seraphine will not spend another night of the Star on this vale."],
      ['seraphine', 'You held. That is all you did, and it was enough. Fall back!'],
    ],
    fell: [
      [null, 'Princess Seraphine goes down among her pavilions. Her guard closes over her before anyone can reach her, and carries her off the field alive.'],
      ['seraphine', '(through her teeth) Fall back. All of you. Fall back!'],
    ],
  },
  winTail: [
    [null, 'The vanguard withdraws under violet banners. Above the vale, the King\'s Star burns, a little closer every night.'],
  ],
  /** the sisters, after: at the fallen head of Crownfall (a scene on the field, like a camp) */
  after: {
    parley: [
      [null, "Evening, at the fallen head of Crownfall. Seraphine comes alone, without her glove."],
      ['seraphine', "What does a march eat in the winter? Nobody in Veyr could tell me. They looked at me as if I'd asked what colour the wind is."],
      ['wren', 'Oats. Whatever the snares bring. Turnips, until you hate them.'],
      ['seraphine', "What's a snare?"],
      ['wren', '...I could show you. It takes a morning.'],
      ['seraphine', "I've never had a morning. Every day in Veyr, forty people tell me what I want before I want it."],
      ['seraphine', "The woman who carried me to Veyr was named Mirren Fane. She had been our mother's lady at your court. She died when I was nine. She never told me there were two of us."],
      ['garran', '(from the dark) ...Mirren Fane.'],
      ['garran', "I saw her on the back stair that night with something wrapped in a cloak over her shoulder. I thought she'd taken the silver. I let her go."],
      ['seraphine', 'Then you let me go. Thank you, Sir Garran.'],
      ['wren', 'What does your Chancellor want with you?'],
      ['seraphine', "Morvane has always known what I am. He told me when I was twelve: a princess with two kingdoms' blood is a door that opens both ways. He wants me in the Throne when the Star stands over it."],
      ['wren', "Then we want the same thing. The Throne kept from the wrong people."],
      ['seraphine', "No. You want it kept from the wrong people. I want it kept from everyone. Including you."],
      ['wren', '...Including you?'],
      ['seraphine', 'Especially me. Find the regalia before he does, sister. Or before I must.'],
      ['seraphine', "And tell Maud the sheep shears are a crime."],
    ],
    held: [
      [null, 'Night, at the fallen head of Crownfall. A Veyrian rider comes up the valley road under a white cloth, leaves a letter on the stone, and goes.'],
      ['tamsin', '(reading) "You held. That is all you did, and it was enough. Veyr\'s generals would like to know who taught a march to hold a line. I would like to know who cuts your hair, and I already do."'],
      ['tamsin', '"The woman who carried me to Veyr was Mirren Fane, our mother\'s lady. She never told me there were two of us. My father\'s Chancellor did. He wants me in the Throne Below when the Star is over it."'],
      ['tamsin', '"Find the regalia before he does, sister. Or before I must. S."'],
      ['garran', '...Mirren Fane. I saw her on the back stair that night with something wrapped in a cloak over her shoulder. I thought it was the silver.'],
      ['wren', 'It was the rest of the family silver, Garran.'],
    ],
    fell: [
      [null, "Night, at the fallen head of Crownfall. Wren hasn't spoken since the pavilions."],
      ['wren', 'I put my sister on a stretcher.'],
      ['garran', "You didn't know."],
      ['wren', 'I knew. Tamsin showed me her hand before it started.'],
      [null, 'A Veyrian officer comes up the valley road under a white cloth, alone.'],
      [null, '"The princess lives. She says: well struck. She says the woman who carried her to Veyr was Mirren Fane, your mother\'s lady. And she says: find the regalia before the Chancellor does. Or before she must."'],
      ['garran', "...Mirren Fane. I saw her on the back stair that night with something wrapped in a cloak. I thought she'd taken the silver."],
      ['wren', "Next time I'll talk first, Garran. Whatever it costs."],
    ],
  },
};

// Garran's conviction, and what it cost (DIRECTION.md, judgment pass 1: "Garran is too consistently wise"). He knows a
// soldier by the colours they wore: it is the one rule the old king left him that still worked. After Greywater, Corlis
// (a Pennant till the mill) warns that Vantry's horse went over into the vale; Garran will not split the company on a
// turncoat's word. The upper folds burn the night before the parley. Played only if both of them walked out of Greywater.
export const RIDERS = {
  warn: [
    [null, 'On the castle road, Corlis catches Garran by the stirrup.'],
    ['corlis', "Vantry's household horse never came back through the gate. Twenty riders. They went up the shepherds' road, into Crownfall."],
    ['garran', "Riders without a lord go home. We march together, on the vale road."],
    ['corlis', "I rode with Brask. I know where riders without a lord go."],
    ['garran', "You rode with Brask. That's why I'll not split the company on your word."],
  ],
  // the morning of the parley: nobody on the company's side says anything about it
  smoke: [
    [null, "At the head of the vale, where the shepherds' road comes over, a thin smoke stands straight up in the still air."],
    ['corlis', '...The upper folds.'],
    [null, 'Garran looks at it for a long time, and says nothing.'],
  ],
  // the road home, straight after the battle: he goes up to see, and comes back, and owns it
  own: [
    [null, 'The road off the vale, the morning after. Garran rode up to the upper folds alone at first light. He has only just caught up.'],
    ['garran', "Corlis. Nine of them. Vantry's horse, the night before the parley, as you said. They took the flock and fired the folds with the shepherds inside."],
    ['corlis', "...You didn't have to go and count."],
    ['garran', "I did. I never doubted your report. I doubted the rag you used to wear. Thirty years I've known a soldier by his colours. It was the one rule the old king left me that still worked."],
    ['corlis', "It worked on me. I'd have said the same."],
    ['garran', "Then it's a bad rule, and nine shepherds paid for it, not me. Take the first watch. When you say riders, this company rides."],
  ],
};
