# Hollowmarch: the design bible

*Adopted 2026-12-14. The director: "This is the design bible, this is priority and takes precedence over all else." Where this file disagrees with DIRECTION.md, STORY.md, HISTORY.md or any review, this file wins.*

*The text below is the director's, with picture links and chart residue removed. It was written as a proposal ("if Hollowmarch were released as a Game Boy Advance Fire Emblem game") by someone who had read the three narrative manuscripts and not the game. The build status of each part is tracked in DIRECTION.md, not here.*

*Two limits on how it is built. Hollowmarch takes the genre's mechanics and structure; it keeps its own name, cast, maps and pixel art, and does not use another game's sprites, title or item names. Where the text below names another game's item (a crest, a seal, a named tome), the game uses an item of its own with the same job.*

---

## The vision

An **18-map campaign**, combining the military progression of *The Binding Blade*, the character-driven journey of *The Blazing Blade*, and the exploration, ancient history and promotion system of *The Sacred Stones*.

| Inspiration | What Hollowmarch should inherit |
|---|---|
| The Binding Blade | Territorial warfare, difficult recruitment, large battlefields, political factions |
| The Blazing Blade | Personal relationships, memorable enemies, varied objectives, gradual escalation |
| The Sacred Stones | Branching promotions, ancient mythology, regional exploration, optional encounters |

Hollowmarch should begin as a small-scale conflict involving bandits, villagers and an aging knight. By the end, the player should be commanding a multinational army, questioning the history of civilization and descending into places that predate the kingdoms themselves.

Unlike the current manuscript, the campaign should create circumstances in which **Wren's convictions are genuinely difficult to uphold.** It should be possible to do the right thing and lose people because of it.

The central characters and historical revelations are preserved. The military campaign is substantially restructured.

## 1. The campaign structure

- **Act I, The Step** (Prologue to Chapter 4): village defense, mercenaries, feudal lords and border warfare. Wren discovers her identity and meets Seraphine.
- **Act II, The Keepers** (Chapters 5 to 12): the company travels across kingdoms, recovers the regalia, recruits foreign soldiers and uncovers the crimes of the old monarchy.
- **Act III, The Seat** (Chapters 13 to Final): the rescue of Seraphine, the descent into the forgotten civilization and the struggle over the Throne Below.

| Campaign specification | Design target |
|---|---|
| Main battle maps | 18 |
| Optional Gaiden chapters | 4 |
| Recruitable characters | Approximately 26–30 |
| Classes | 24–30, including promotions |
| Deployment limit | 6 initially, 12–14 late game |
| Campaign length | 20–30 hours |
| Maximum level | 20 unpromoted + 20 promoted |
| Permanent death | Classic mode |
| Support system | C/B/A |
| Endings | 5 |
| World map | Limited exploration between chapters |

A relatively short, dense campaign, not a sprawling 30-chapter game with filler maps.

### Act I: The Step

The opening should feel like small battles before developing into territorial conflict. The player begins with a handful of ordinary people, not a royal army.

**Prologue: The Night of Falling Crowns.** Objective: escape to the middle pier. Playable: Garran, Ysolde and several temporary Royal Guards. Twelve years before the main campaign; Saltmere is burning, the king is dead and Garran is carrying the sleeping Wren. An escape map, not a rout map. Enemy reinforcements arrive from the palace. Fires gradually close streets. Garran must carry Wren to the ship while Ysolde holds the road. Visiting houses reveals information about Aldren, the queen's seal and the attackers. The player should feel that they are losing a kingdom, not winning a tutorial. Ending: Garran escapes; Ysolde's fate is unknown; twelve years pass.

**Chapter 1: Smoke at the Fords.**

| | |
|---|---|
| Objective | Rescue the civilians, then defeat Odo Brask |
| Map | River, mill, ferry-house, village cottages |
| Boss | Odo Brask, Brigand |
| Recruits | Wren, Maud, Ansel, Tobin |
| Reward | 2,000 gold, iron weapons, vulneraries |

The village hearing introduces Wren before the attack begins. She is the Lord unit, with no knowledge of her royal status. The player has to cross the river, fight raiders and evacuate Cobb's family before the cottages burn. Garran is the veteran: extremely useful early, with limited growth. No legendary weapons or grand ambitions yet. Just people whose mill is burning.

**Chapter 2: The King's Toll.**

| | |
|---|---|
| Objective | Seize the road checkpoint |
| Map | Forest roads, toll gates, abandoned farms |
| Boss | Vantry's tax captain |
| Recruits | Corlis, Tamsin |
| Reward | Hammer, fire tome, a gem to sell |

The company travels toward Greywater. Several villages are being taxed by Vantry's soldiers. Corlis begins as an enemy Fighter; Wren or Garran can recruit him, and his former comrades go on attacking him afterward. The player can take a short route through the heavily defended checkpoint or a longer route through the woods, exposing additional villages to raiders. The first moral dilemma is expressed through positioning and time, not dialogue.

**Chapter 3: The Counterfeit Crown.**

| | |
|---|---|
| Objective | Seize Greywater's throne |
| Boss | Lord Mercer Vantry, General |
| Recruit | Edda Dunmore, Knight |
| Reward | A knight's promotion item, Silver Lance |
| Map gimmick | Drawbridge, armored defenders, archers on walls |

The first genuinely difficult map. Tamsin can persuade Dunmore to abandon Vantry, but that only opens the bridge. Vantry's household soldiers remain loyal. The player must fight through the courtyard and defeat Vantry himself. His defense makes him hard to damage without the Hammer, magic or Wren's effectiveness against armor. Afterward his counterfeit crown splits. Garran reveals Wren's identity. Wren reveals that she already knew. Garran tells her about the second cradle. The first major narrative turning point.

**Chapter 4: Two Banners at Crownfall.**

| | |
|---|---|
| Objective | Survive 12 turns, defeat Seraphine, or negotiate |
| Boss | Princess Seraphine, Veyrian Princess |
| Enemy composition | Cavaliers, mages, knights, flying riders |
| Reward | Route-dependent |
| Map gimmick | Rising river, powerful enemy magic while the Star shines |

Hollowmarch's first signature chapter. Seraphine commands a professional army that significantly outclasses Wren's company. The player's choices:

- **Hold the ford:** defend for twelve turns until the Star sets.
- **Break the army:** fight through the Veyrian forces and defeat Seraphine.
- **Reach the princess:** escort Wren through the enemy formation and start a conversation.

Each outcome changes the relationship between the sisters. Negotiation is not automatically the easiest route: reaching Seraphine without killing her or exposing Wren to lethal attacks should be extremely difficult.

### Act II: The Keepers

The game opens up after Crownfall. The player gains a world map, preparations, shops, supports and optional Gaiden chapters. Repeatable grinding is restricted: optional battles introduce locations, characters and resources without trivializing the main campaign's difficulty.

**Chapter 5: The Forty-Seventh Village.**

| | |
|---|---|
| Objective | Protect the counting-house for 10 turns |
| Boss | Ashen Hand officer, Bishop |
| Recruit | Rook, Scout |
| Reward | An archer's promotion item, the Iron Ring |

The forest people are not on the official census. The Ashen Hand intends to erase them. The village is scattered among forest tiles, making mounted units less effective; Rook has superior movement in forests. Enemy units try to destroy buildings, not simply kill the player. The Iron Ring is recovered afterward. It remains a quest artifact, not a combat accessory.

**Chapter 6: Under the Leaves.**

| | |
|---|---|
| Objective | Escort civilians to the western exit |
| Map | Fog of war, dense forest, narrow trails |
| Enemy | Ashen Hand pursuit force |
| Recruit | Optional Thief |
| Reward | Torch staff, door keys, a ranger's promotion item |

The refugees must abandon their village. This chapter should be much less comfortable than the manuscript. The player cannot cover every trail, and saving everyone requires excellent planning. Characters rescued in Chapter 5 appear here as green units. Buildings destroyed earlier affect the supplies and civilians available. The consequences of earlier battles carry forward.

**Chapter 7: The Price of Cassiel.**

| | |
|---|---|
| Objective | Reach Bain's vault |
| Boss | Mercenary captain, Hero |
| Recruits | Dace Orrin, a Morna pirate |
| Reward | Killing Edge, a stronger fire tome, a pirate's promotion item |
| Map gimmick | Hireable mercenary groups, shops, treasure houses |

Cassiel introduces Morna's mercantile culture. The player can spend gold to buy the neutrality of enemy mercenary squads; Corlis can negotiate with some of them. A real economic decision: paying soldiers now means fewer weapons, promotion items and healing staves later. Garran meets Kester and learns that Ysolde survived Saltmere.

**Chapter 8: The Sword in the Vault.**

| | |
|---|---|
| Objective | Recover the sceptre and raise the harbor chain |
| Boss | Veyrian naval commander |
| Recruit | Ysolde, Swordmaster |
| Reward | The Sceptre, a sword that strikes twice |
| Map gimmick | Simultaneous indoor and harbor objectives |

The first half of the map is breaching the vault; the second is holding the harbor against an approaching Veyrian force. Ysolde is a powerful prepromoted unit with excellent skill and speed but declining physical durability. She reunites with Garran. Their old relationship is visible in combat supports as well as dialogue: they have the experience to fight beside one another without needing orders.

**Chapter 9: The Burning of Avel.**

| | |
|---|---|
| Objective | Recover five historical records before the halls burn |
| Boss | Inquisitor Calder, Sage |
| Recruits | Merrin, a College mage |
| Reward | A ranged healing staff, a draining tome, historical evidence |
| Map gimmick | Spreading fire, timed treasure objectives |

The midpoint of the campaign. The player must divide the army to protect civilians, put out fires and recover records. Not every piece of evidence can be recovered automatically. Different surviving documents unlock different conversations, political options and historical interpretations. This chapter reveals that King Aldren, the apparently noble monarch Garran served, was responsible for terrible crimes. The story stops being about restoring a lost kingdom.

**Chapter 10: The Last Lamp.**

| | |
|---|---|
| Objective | Light and defend four College lamps |
| Map | Nighttime ruins |
| Boss | Ashen Hand champion |
| Recruits | Mireille Daune or Brannoc Tull; both possible under difficult conditions |
| Reward | A soldier's promotion item, a warding staff |

Each lamp expands the player's vision through the fog of war. Enemy forces try to put them out. Allied soldiers appear if the player signals both ends of the city. Merrin's role as a lamp-keeper becomes a gameplay mechanic. The battle ends with Avarran and Veyrian soldiers temporarily cooperating under the College's charter.

**Chapter 11: The Man at the Ferry.**

| | |
|---|---|
| Objective | Escort Thale to the southern road |
| Map | Mountain river, rope ferry, narrow paths |
| Recruit | Nell Ashe, Scout or Ranger |
| Reward | Boots (movement), a rescue staff |
| Map gimmick | Enemy pursuit, collapsing crossing |

Thale is not a combat unit. He must be protected. The enemy does not need to defeat Wren's army; it only needs to kill the former chamberlain before he reveals what happened to Aldren. Rook can cut the ferry rope, delaying pursuit. Afterward Thale reveals that he interrupted Aldren's attempt to activate the Throne, killing his own king in the process. One of the most consequential revelations of the game.

**Chapter 12: Who Goes Down?**

| | |
|---|---|
| Objective | Seize the ancient seat |
| Boss | Calder, High Inquisitor |
| Recruits | Captain Penn, optional Starward cleric |
| Reward | The true Crown, a promotion item anyone can use |
| Map gimmick | Locked corridors, keys, defensive formations |

The company enters the capital and confronts the Ashen Hand beneath the palace. Earlier actions determine which enemy commanders can be recruited or persuaded to stand aside. If Wenna Tarle's evidence was lost in Avel, certain commanders remain hostile. Calder does not surrender. He believes that suppressing dangerous knowledge is necessary for civilization's survival. The Crown is recovered, completing the regalia. But when the company returns to the surface, Veyr has occupied the capital. Seraphine is in chains.

### Act III: The Seat

The last act changes the visual and mechanical identity of the game. Familiar forests and castles disappear. The maps become larger, stranger and increasingly ancient.

**Chapter 13: A Princess in Chains.**

| | |
|---|---|
| Objective | Free Seraphine and escape the capital |
| Enemy | Veyrian Royal Guard |
| Recruits | Seraphine, Kester |
| Reward | A royal promotion item |
| Map gimmick | Urban warfare, prisoners, multiple exits |

The culmination of the first twelve. Characters recruited earlier can persuade old comrades. The player who earned allies throughout the campaign gains additional paths through the city. The player who did not must fight. Seraphine begins as a green prisoner unit; once released, she joins. Her supports with Wren become available, including the cheese, snare and childhood scenes.

**Chapter 14: The City That Left.**

| | |
|---|---|
| Objective | Reach the eastern gate |
| Enemy | Ashen Hand remnants and Veyrian soldiers |
| Reward | Ancient weapons, historical tablets |
| Map gimmick | Exploration, hidden chambers, destructible paths |

Relatively quiet. Not every house contains treasure; some contain evidence of the civilization that abandoned the city. The schoolroom, bakery, sixth bowl and quay are discoverable locations, and individual characters have unique interactions with them: Rook recognizes the knotted cord, Garran the posture of the stone figures, Merrin the child's slate, Wren and Seraphine the water-stair. Exploring the ruins is an optional risk: the enemy is moving deeper underground while the player investigates.

**Chapter 15: The Emperors' Road.**

| | |
|---|---|
| Objective | Break through the rearguard |
| Enemy | Veyrian elites |
| Reward | Ancient sword, a strong healing staff |
| Map gimmick | Stone rulers, narrow defensive positions |

A stronger supernatural presence than the manuscript contains. The stone rulers occasionally turn toward units carrying the regalia. Ancient defensive mechanisms respond to movement and attack indiscriminately. Certain statues can be approached without hostility by following inscriptions discovered in the underground city. Others are hostile regardless. The player begins to understand that the forgotten civilization had abilities its descendants cannot explain.

**Chapter 16: Before the Crown.**

| | |
|---|---|
| Objective | Reach the well and prevent the ritual from beginning |
| Boss | Veyrian Royal Commander |
| Map | Burial mounds, ancient assembly rings, forge, well |
| Reward | Final regalia abilities |
| Map gimmick | Rotating ancient mechanisms, dangerous magical terrain |

The company discovers the transition from the early communal meeting places to the imperial seat. Contradictory historical evidence is introduced deliberately: some early civilizations feared the Throne; others apparently believed it had saved them from something worse. The player should enter the final chapter uncertain whether destroying it is the correct decision.

**Final Chapter: The Last Answer.** Objective: stop Morvane's ritual. Three interacting battlefields: the ancient well, the assembly floor and the Throne itself. The Star's light advances across the battlefield while the player disables ritual conduits and confronts Morvane. Morvane does not become a dragon or a demon. The Throne itself is the supernatural threat. As the Star's light advances:

- enemy units begin sharing defensive bonuses;
- certain tiles restrict movement or combat options;
- ancient guardians activate;
- Morvane becomes increasingly difficult to reach;
- the player risks losing control of individual units near the Throne.

Seraphine must reach Morvane to challenge him personally, after the player has created the military conditions for it. Even then, Morvane should not necessarily surrender. After the battle, the surviving characters, recovered evidence and the player's decisions determine the available answers.

## 2. The playable characters

Characters are recognizable through their classes, silhouettes and mechanical behavior.

### The original company

- **Wren, March Lord.** Sword, then sword and bow on promotion. Fast, accurate and evasive; modest strength and defense. She can place snares on eligible terrain; enemies passing through lose movement.
- **Garran, Paladin.** Sword, lance. Excellent starting statistics, mediocre growths, high build and rescue capacity. He protects Wren early; eventually she must be able to protect him.
- **Maud, Archer.** Bow; promotes to Sniper or Ranger. High skill, strength and reliability, average speed. The dependable ranged unit.
- **Brother Ansel, Priest.** Staff; promotes to Bishop or Sage. Excellent resistance and healing, very poor physical durability. His background unlocks interactions with Starward officials and Ashen Hand defectors.
- **Tobin, Fighter.** Axe; promotes to Warrior or Hero. High HP and strength, unreliable skill. An ordinary drover who can unexpectedly become one of the company's strongest.
- **Tamsin, Mage.** Promotes to Sage or Mage Knight. High magic and skill, limited HP. Reads inscriptions, uncovers hidden doors and identifies ancient objects during battle.
- **Corlis, Mercenary.** Sword; promotes to Hero or Ranger. Balanced offense and good build. A former enemy who becomes one of the most dependable frontline units.

### The expanding roster

| Character | Joins | Base class | Promotions |
|---|---|---|---|
| Edda Dunmore | 3 | Knight | General / Great Knight |
| Rook | 5 | Scout | Ranger / Pathfinder |
| Kit Sallow | 6, optional | Myrmidon | Swordmaster / Assassin |
| Dace Orrin | 7 | Knight | General / Great Knight |
| Morna pirate recruit | 7 | Pirate | Berserker / Warrior |
| Ysolde Marr | 8 | Swordmaster | already promoted |
| Odile Pennywort | 8, optional | Cleric | Bishop / Valkyrie |
| College mage recruit | 9 | Shaman | Druid / Summoner |
| Merrin Lisle | 9 | Lampkeeper | Lightkeeper / Bishop |
| Mireille Daune | 10 | Cavalier | Paladin / Great Knight |
| Brannoc Tull | 10 | Soldier | Halberdier / General |
| Nell Ashe | 11 | Thief | Rogue / Assassin |
| Captain Penn | 12 | Great Knight | already promoted |
| Starward novice | 12 | Cleric | Bishop / Valkyrie |
| Seraphine | 13 | Princess | Royal Guardian |
| Kester | 13 | Hero | already promoted |

Add three or four original recruits, including at least one flying rider and a second mounted unit, for tactical variety. Not everyone needs an important role in the central story: ordinary characters with personal aspirations reveal different parts of the world through their supports.

## 3. Classes and promotions

Branching promotions, with few redundant options.

| Base | Promotes to |
|---|---|
| Mercenary | Hero / Ranger |
| Knight | General / Great Knight |
| Mage | Sage / Mage Knight |
| Priest | Bishop / Sage |
| Scout | Pathfinder / Ranger |
| Myrmidon | Swordmaster / Assassin |
| Pirate | Berserker / Warrior |

The most important original classes:

| Class | Distinguishing mechanic |
|---|---|
| March Lord | Sword combat, snares, terrain manipulation |
| Pathfinder | Excellent forest movement and wider fog-of-war vision |
| Lampkeeper | Staff support, illumination and magical terrain interaction |
| Halberdier | Fast infantry lance user with good formation bonuses |
| Lightkeeper | Light magic, staves and suppression of hostile magical terrain |
| Royal Guardian | Sword, lance and resistance to the Throne's influence |

No unique class or skill tree for every character. The player understands what a Knight does immediately. Individuality comes from statistics, availability, supports, weapon ranks and growth rates.

### Proposed base statistics

| Unit | Lv. | HP | Str/Mag | Skl | Spd | Lck | Def | Res |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Wren | 1 | 18 | 5 | 8 | 9 | 6 | 4 | 2 |
| Garran | 3* | 33 | 13 | 13 | 10 | 8 | 12 | 6 |
| Maud | 3 | 22 | 7 | 9 | 6 | 5 | 5 | 2 |
| Ansel | 1 | 18 | 4 | 5 | 5 | 7 | 2 | 8 |
| Tobin | 2 | 25 | 8 | 4 | 5 | 5 | 5 | 0 |
| Tamsin | 3 | 19 | 7 | 8 | 7 | 4 | 2 | 6 |
| Corlis | 5 | 26 | 9 | 10 | 9 | 4 | 7 | 1 |
| Dunmore | 6 | 28 | 10 | 6 | 4 | 5 | 13 | 2 |
| Rook | 5 | 22 | 6 | 10 | 12 | 7 | 4 | 3 |
| Ysolde | 5* | 34 | 14 | 20 | 18 | 7 | 9 | 7 |
| Seraphine | 4* | 32 | 15 | 17 | 16 | 12 | 13 | 11 |

\* Promoted. Illustrative values that need testing.

Garran begins powerful. Wren grows into leadership. Maud is reliable but unspectacular. Tobin may become exceptional or fall behind. Ysolde provides immediate offensive strength. Seraphine arrives late enough to help players whose armies have suffered losses.

## 4. Weapons and equipment

The weapon triangle stays: swords beat axes, axes beat lances, lances beat swords. **Weapon durability is essential.** It makes the mercantile themes of Cassiel and Greywater mechanically relevant.

| Weapon | Rank | Might | Hit | Uses |
|---|---|---:|---:|---:|
| Iron Sword | E | 5 | 90 | 46 |
| Steel Sword | D | 8 | 75 | 30 |
| Killing Edge | C | 9 | 80 | 20 |
| Silver Sword | A | 13 | 80 | 20 |
| Iron Lance | E | 7 | 80 | 45 |
| Javelin | E | 6 | 65 | 20 |
| Horseslayer | D | 8 | 70 | 16 |
| Iron Axe | E | 8 | 75 | 45 |
| Hand Axe | E | 7 | 60 | 20 |
| Hammer | D | 10 | 60 | 20 |
| Iron Bow | E | 6 | 85 | 45 |
| Longbow | D | 5 | 65 | 20 |
| Fire | E | 5 | 90 | 40 |
| Thunder | D | 8 | 80 | 30 |
| Lightning | E | 4 | 95 | 35 |
| Flux | E | 7 | 80 | 35 |

### Personal weapons

- **Hedgeblade (Wren).** 45 uses. A light sword effective against cavalry and armored enemies. A practical weapon Garran maintained, not a royal heirloom.
- **Vale Lance (Garran).** 25 uses. High accuracy, good durability and defensive bonuses. His old Royal Guard weapon.
- **Last Watch (Ysolde).** 20 uses. High critical chance. The sword she recovers from Bain's vault.
- **Violet Thorn (Seraphine).** 30 uses. An accurate royal lance with resistance bonuses, effective against magical enemies.
- **College Lamp (Merrin).** 20 uses. Reveals hidden terrain, dispels magical darkness and gives limited healing.

The Crown, Sceptre and Ring never become ordinary legendary weapons. They are more interesting as objects everyone wants and nobody understands completely.

## 5. Support conversations

Much of the existing dialogue works better as unlockable supports than as mandatory scenes.

| Pairing | Support theme |
|---|---|
| Wren × Garran | Childhood, fatherhood and obligation |
| Wren × Seraphine | Envy, upbringing and sisterhood |
| Garran × Ysolde | Survivor's guilt and military loyalty |
| Garran × Thale | The crimes committed by their generation |
| Maud × Seraphine | Learning to live without servants |
| Corlis × Rook | Trust between outsiders |
| Corlis × Dunmore | Mercenaries versus professional soldiers |
| Tamsin × Merrin | Historical evidence versus human memory |
| Ansel × Merrin | Faith and institutional responsibility |
| Tobin × Maud | Village gossip, livestock and homesickness |
| Seraphine × Ysolde | The mother neither properly knew |
| Dunmore × Mireille | Soldiers of opposing kingdoms |

The cheese scene is Wren and Seraphine's C support, the snare lesson their B, and their final discussion of their possible futures their A. This keeps the main campaign from being overburdened with intimate scenes and rewards players who deploy characters together. The most important relationship scenes stay mandatory: the main story must make sense if the player never unlocks an A support.

## 6. Optional Gaiden chapters

Smaller, distinctive maps, not grinding.

| Chapter | Title | Unlock condition |
|---|---|---|
| 3x | The Coin Without a Face | Recover Vantry's tax rolls |
| 6x | Beneath the Sunken Hand | Evacuate the forest counters |
| 8x | The Wreck of the Morning Star | Speak to Kester and investigate the harbor |
| 11x | The King's Empty Tomb | Recover particular records from Avel |

These are where Hollowmarch explores the stranger parts of its mythology: ancient coins without faces, a submerged imperial monument, royal graves that have never held bodies, evidence contradicting the College's accepted history. They should create more questions than answers.

## 7. How the endings work

No morality meter. Endings arise from the resources, relationships and knowledge the player has accumulated.

| Ending | Conditions |
|---|---|
| The Asked Queen | Wren activates the Throne herself |
| The Unasked Realm | Destroy the regalia |
| The Sister's Answer | Seraphine survives and chooses to activate the Throne |
| The Buried Question | Seal the Throne without activating it |
| The Realm Answers | Discover how to consult the realm before activating the Throne, and establish a viable network of regional participants |

The Realm Answers requires more than a dialogue option. It might require revisiting three regions during the Star's season, protecting local hearings and resolving disputes among factions. Not everyone will support Wren. Some will demand the monarchy back. Others will refuse to take part. Seraphine's choice is not decided by support points: supports make the relationship more meaningful, and do not turn her sacrifice into a collectible.

## 8. Art direction

Each faction immediately distinguishable.

| Faction | Look |
|---|---|
| Hollowmarch | Moss green, brown leather, simple iron weapons, practical clothing |
| Avarre | Oxblood red, tarnished gold, heavy stone fortifications, old heraldry |
| Veyr | Violet, polished steel, ceremonial armor, disciplined cavalry and magic |
| Morna | Sea green, bronze, coastal architecture, mercenary equipment |
| Ashen Hand | Bone-white robes, dark iron, religious insignia, austere architecture |
| The Well-Cities | Deep blue stone, gold joints, geometric monuments, unsettling symmetry |

The ancient civilization should look radically different from the medieval kingdoms above it. The player should recognize that they are no longer exploring a ruined version of Avarre. They are discovering a different world.

## 9. Difficulty and campaign progression

Difficulty rises across the campaign with a dip every few chapters.

| Progression | Early game | Midgame | Late game |
|---|---|---|---|
| Enemy levels | 1–7 | 8–17 | Promoted |
| Map size | 15×15 | 22×22 | 28×28 |
| Army size | 5–8 | 9–11 | 12–14 |
| Common weapons | Iron | Steel, effective | Silver, brave, killer |
| Economy | Scarcity | Expansion | Specialized equipment |
| Primary challenge | Survival | Managing multiple objectives | Coordinated combined-arms tactics |

Every few chapters there is a lower-intensity map, so players can train weaker units, try new recruits and grow attached. A campaign that only becomes more exhausting is not more interesting.

## 10. How this improves the story

**The player's army becomes the story.** You remember the underleveled Knight who saved a chapter, the Archer who became your strongest unit, the character you lost because you miscounted an enemy's range.

The current narrative is written around a relatively intact company. That leaves storytelling potential unused.

- Reaching the abandoned bakery in Act III without Maud, because she died protecting civilians at Avel. Someone else has to bake the bread.
- Garran falling at Crownfall. Wren goes on without the answer she wanted from him.
- Corlis surviving long enough to destroy the Crown, having begun as a man who burned villages for money.
- Wren sacrificing experienced soldiers to reach Seraphine without killing her.

For indispensable characters such as Garran and Seraphine, the game needs carefully designed defeat, retreat and alternative narrative states. Ordinary recruits have real permadeath. The principal cast does not all get plot armor.

## 11. What to learn from

| Game | Lesson |
|---|---|
| The Binding Blade | An army must feel like a military force moving through real territories. |
| The Blazing Blade | Characters should become memorable before the stakes become enormous. |
| The Sacred Stones | Ancient history should gradually intrude upon a familiar medieval world. |
| Final Fantasy Tactics | Political institutions should contain conflicting legitimate interests. |
| Dark Souls | Exploring ruins should change your understanding of reality. |
| Tactics Ogre | There should be decisions for which no outcome feels entirely satisfactory. |

Maps are memorable when they establish distinct situations, not different arrangements of enemies. Hollowmarch's four strongest candidates: Crownfall, the Burning of Avel, the rescue of Seraphine and the descent beneath the capital.

## The finished game

It begins with an old knight carrying a child out of a burning city. It ends with that child commanding an army of farmers, mercenaries, scholars, priests, foreign soldiers and the remnants of the Royal Guard. They are not united by blood, nationality or inherited obligation. They are united because of things the player did over eighteen chapters.

Some of them won't return home. Some will become people you never expected.

The princess may become queen, surrender the crown, lose her sister or establish an entirely different political order.

And if Garran survives the campaign, he will be waiting on the step.
