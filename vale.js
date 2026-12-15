// Crownfall (Chapter 3), as the march plays it: the end of Act I, and Seraphine's introduction.
// The sisters' alliance has to be earned through respect, not blood or a shared enemy, and neither sister is simply
// right (docs/STORY.md). So the chapter opens with a parley under truce, not a sighting across a battlefield: Seraphine
// argues the national cost of the Interregnum, Wren the local one. And it can end three ways, each one a different
// first meeting:
//   held    hold until the King's Star sets: she withdraws on her own schedule, and writes instead of coming
//   parley  wound her, then reach her with Wren through her guard: she stands her army down, and comes to talk
//   fell    strike her down: her guard carries her off alive, and an officer brings her words
// After the battle, at the fallen head of Crownfall, the sisters meet (or don't), and Garran learns who carried the
// other child out of Saltmere. Canon: a Veyrian woman who had served at the Avarran court (here, Agnet Fane); the
// childless king of Veyr raised her; Morvane always knew what she was.

export const VALE = {
  goal: "Hold out until the King's Star sets (survive 14 turns), or fell Princess Seraphine, or wound her: once she is losing she will come to meet Wren, and Wren can talk to her from two tiles away. If any Veyrian holds your castle through a whole phase, the vale is lost. Villages pay for your own reinforcements.",
  intro: [
    [null, "Crownfall Vale, the old border with Veyr. The King's Star casts shadows at noon."],
    [null, "Under a flag of truce, at the fallen head of Crownfall, the princess of Veyr comes to meet the captain of Hollowmarch."],
    ['wren', "Take your army home."],
    // Morvane, first named: sincere, and wrong about what a desperate yes is worth (DIRECTION.md, second pass)
    // docs/screenplay, Act I scene 8: the briefing is an exchange, and Wren sees the mark herself
    ['seraphine', 'Avarran lords have crossed this border thirty-three times since your king died.'],
    ['wren', 'Not one of them was me.'],
    ['seraphine', 'No.'],
    ['seraphine', 'Our Chancellor, Morvane, says a realm that cannot stop burning should be asked once what it wants.'],
    ['seraphine', 'And held to it.'],
    ['wren', 'Held by whom?'],
    [null, 'The wind takes her flag. She puts up her left hand to steady the staff, and the cuff of her glove rides back.'],
    [null, "A silver mark on the back of the princess's left hand. The same as the one on Wren's."],
    [null, "Wren's own left hand goes into her coat pocket, where the snare-wire is, and stays there."],
    ['seraphine', '...Who cuts your hair?'],
    ['wren', "Maud. With the sheep shears."],
    ['seraphine', 'Of course she does.'],
    ['seraphine', "Whatever you think you see, don't. Not here, in front of my soldiers."],
    ['seraphine', 'Veyr holds this vale while the Star is up. Hold it against me if you can.'],
    ['garran', "We hold till the Star sets. Their mages draw on it, and when it goes down they go home. Hold the villages: they pay for soldiers."],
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
      [null, "The King's Star touches the western hills, and the Veyrian fire gutters with it. The horns sound the withdrawal."],
      ['seraphine', 'You held. That is all you did, and it was enough. Fall back!'],
    ],
    fell: [
      [null, 'Princess Seraphine goes down among her pavilions. Her guard closes over her before anyone can reach her, and carries her off the field alive.'],
      ['seraphine', '(through her teeth) Fall back. All of you. Fall back!'],
    ],
  },
  winTail: [], // said by the march's own line after (game.js BATTLES.crownfall)
  /** the sisters, after: at the fallen head of Crownfall (a scene on the field, like a camp) */
  after: {
    parley: [
      [null, "Evening, at the fallen head of Crownfall. Seraphine comes alone, without her glove."],
      [null, 'She sits, and puts her left hand flat on her knee. Wren takes hers out of her pocket and sets it beside it.'],
      ['seraphine', "What does a march eat in the winter? Nobody in Veyr could tell me."],
      ['wren', 'Oats. Whatever the snares bring. I could show you a snare. It takes a morning.'],
      ['seraphine', "I've never had a morning."],
      ['seraphine', "The woman who carried me to Veyr was named Agnet Fane. She had been our mother's lady at your court. She died when I was nine. She never told me there were two of us."],
      ['garran', "(from the dark) ...Agnet Fane. I saw her on the back stair that night with a child wrapped in her cloak. I thought it was her own. I let her go."],
      ['seraphine', 'Then you let me go. Thank you, Sir Garran.'],
      ['wren', 'What does your Chancellor want with you?'],
      ['seraphine', 'He told me what I am when I was twelve.'],
      ['seraphine', "A princess with two kingdoms' blood is a door that opens both ways."],
      ['seraphine', 'He wants me in the Throne when the Star stands over it.'],
      ['wren', "Then we want the same thing. The Throne kept from the wrong people."],
      ['seraphine', "No. You want it kept from the wrong people. I want it kept from everyone. Especially me. Find the regalia before he does, sister. Or before I must."],
      ['seraphine', "And tell Maud the sheep shears are a crime."],
    ],
    held: [
      // docs/screenplay, Act I scene 15: Tamsin reads one word, and Wren chooses what the company hears
      [null, 'That night a Veyrian rider leaves a letter on the stone at the head of Crownfall.'],
      [null, 'It is addressed to the Captain of Hollowmarch. Tamsin has it open before Wren reaches her.'],
      ['tamsin', '(reading) "Sister."'],
      [null, 'She stops. She holds it out. Wren reads it standing. Then she reads it again, sitting down.'],
      ['wren', '"The woman who carried me to Veyr was Agnet Fane, our mother\'s lady."'],
      ['garran', '...Agnet Fane. I saw her on the back stair that night with a child wrapped in her cloak.'],
      ['garran', 'I thought it was her own.'],
      ['wren', 'Then you were both carrying one.'],
      ['wren', '"Find the regalia before he does, sister. Or before I must."'],
      ['tamsin', 'Before who does?'],
      ['wren', 'Her Chancellor. He wants her in the Throne Below when the Star is over it.'],
      [null, 'Tamsin puts out her hand for the letter, to copy it. Wren folds it and puts it inside her coat.'],
    ],
    fell: [
      [null, "Night, at the fallen head of Crownfall. Wren hasn't spoken since the pavilions."],
      ['wren', 'I put my sister on a stretcher.'],
      ['garran', "You didn't know."],
      ['wren', 'I knew. I saw her hand before it started.'],
      // docs/screenplay, Act I scene 16: the message in three pieces, with a glove in the middle that nobody explains
      [null, 'A Veyrian officer comes up the valley road under a white cloth, alone, carrying something small in both hands.'],
      [null, '"The princess lives. She says: well struck."'],
      [null, 'He holds it out. It is a glove, for a left hand. Wren takes it. She does not put it on.'],
      [null, '"She says the woman who carried her to Veyr was Agnet Fane, your mother\'s lady."'],
      ['garran', '...Agnet Fane. I saw her on the back stair that night with a child wrapped in her cloak.'],
      ['garran', 'I thought it was her own.'],
      [null, '"And she says: find the regalia before the Chancellor does. Or before she must."'],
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
    ['corlis', "Vantry's household horse never came back through the gate. Twenty riders, up the shepherds' road into Crownfall. I rode with Brask. I know where riders without a lord go."],
    ['garran', "Riders without a lord go home. And you rode with Brask: that's why I'll not split the company on your word."],
  ],
  // the morning of the parley: nobody on the company's side says anything about it
  smoke: [
    [null, "At the head of the vale, where the shepherds' road comes over, a thin smoke stands straight up in the still air."],
    ['corlis', '...The upper folds.'],
  ],
  // the road home, straight after the battle: he goes up to see, and comes back, and owns it
  own: [
    [null, 'The morning after, Garran rides up to the upper folds alone, and catches the company up on the road.'],
    ['garran', "Corlis. Nine of them. Vantry's horse, the night before the parley, as you said. They took the flock and fired the folds with the shepherds inside."],
    ['corlis', "...You didn't have to go and count."],
    ['garran', "I did. I never doubted your report; I doubted the rag you used to wear. It's a bad rule, and nine shepherds paid for it, not me. When you say riders, this company rides."],
  ],
};

/** the deserters the company paid on the vale road (bands.js b7): down a sheep-track behind the castle, on turn 3 */
export const HIRED = { turn: 3, side: 'blue', at: [1, 7], note: 'Petra Voss and her deserters come down a sheep-track behind the castle!', units: [
  { cls: 'duelist', name: 'Petra Voss', look: 'militia', guest: true, level: 5, items: ['sword', 'vulnerary'], boost: { hp: 2, skl: 2 } },
  { cls: 'archer', name: 'Deserter archer', look: 'militia', guest: true, level: 4 }, { cls: 'rider', name: 'Deserter rider', look: 'militia', guest: true, level: 4 }] };
/** Crownfall's columns, with the hired deserters last (game.js CHAPTER_STEPS.crownfall) */
export const withDeserters = (scenario) => ({ ...scenario, reinforce: [...(scenario.reinforce || []), HIRED] });
