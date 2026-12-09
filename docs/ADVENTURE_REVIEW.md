# Hollowmarch as an adventure: a newcomer's review (2026-12-09)

*In answer to the Adventure Experience Directive (DIRECTION.md, 2026-12-09).*

**Method:** the game read as a player who knows nothing of its lore.

**Evidence:** one full simulated campaign from the playthrough harness (`mixed`, seed 1, through the Hollowwood: 9 battles, 691 steps, every page logged) and the game's own data (`world.js`, `progress.js`, `bands.js`, `explore.js`, `shop.js`).

**Caveat:** the simulations can say what a player reads, finds and fights. They can't say whether it delights anyone. Where this review judges feeling, it's my judgement, marked as such.

## The short answer

**The toy box is mostly already built. What's missing is the dungeon master.**

Hollowmarch already has most of the directive's archetypes:
- **Peculiar treasure that changes decisions:** the Lamplighter's Lantern shows hidden ways and caches; the Old Marching Horn calls old friends into a battle; the Boathook drags foes; the Veyrian Mercy can't kill; Armorslayer and Horseslayer.
- **Impossible places:** the city with no name; the Hill of Lost Hats; the bell in the shallows; a staircase under an oak.
- **Unexpected friendships that come back:** Jory, Ide Carrow and Marta Quell all answer the horn.
- **Bands met on the road** with three or four answers each.
- **Recruits found off the road:** Kit, Odile, Dunmore.

What's missing is the thing a DM does first:
- **put three hooks in front of the players;**
- **get them out of the village quickly;**
- **make each companion a reason to choose an expedition.**

A newcomer meets the world in the order the story needs. They don't meet it in the order curiosity wants.

## The scorecard

| Question | Today | Evidence |
|---|---|---|
| **What am I looking forward to?** | **Weak.** The next battle is the only named destination. | **No rumour system.** Nobody in the game points the player at a place. The blank map's margins imagine things, but don't promise them. |
| **Do I want to leave the road?** | **Possible, but unprompted.** | 7 hidden places and 5 secret ways exist. A newcomer finds them by wandering. The simulated player finds them all only because the route was written by hand to visit them. |
| **Am I excited about loot?** | **Strong.** | The run collected 16 items. Most change decisions, not just damage: the lantern, horn, pavise, boathook, mercy and the slayers. |
| **Do I care about recruiting?** | **Mixed.** | Kit, Odile and Dunmore are good finds with personalities. But the whole company walks the map together, so **no companion is a reason to choose one expedition over another**. The nearest thing is the finds that need Tamsin present. Outside battle, only Rook (woodwise) does something nobody else can. |
| **Do I have unfinished business?** | **Some.** | Places change on revisit: the mill turns, the ring of mushrooms gives honey. Bands remember how they were treated. |
| **Does home feel like home?** | **Mostly.** | Hollowmarch is walkable and changes after each chapter. Hob's stock grows. Camp talks (14 in the run) are often the warmest writing in the game. Nothing at home **sends** the company anywhere. |
| **Did anything surprise me?** | **Yes, off the road.** | The hats, the goat's track, the please-stones, the guardians who stand down if you light their wicks. The surprises are real but hidden. |
| **Would I play without the main story?** | **Not yet.** | Once the hidden places are found and the bands settled, the map has nothing left to offer between battles. |

## Where the first half hour goes

The prologue segment, before the first free step on the map, is about **2,300 words across 37 scenes, plus three battles**:
1. the Saltmere escape;
2. the Twin Fords;
3. Jory's ambush on the road home.

The longest scene before the first free step is **the hearing: 20 pages, 269 words, about the march's legal standing**.

That is the novelist's order: politics, then situation, then freedom. **It's the clearest single example of what the directive is about.**

The walkable Hollowmarch before it is a different matter. Oswy, Dav, Ellin, the children playing at hearings and the tally post are optional and player-paced. That part already works the way a DM would want.

## What I'd build: one optional adventure, from existing parts

The directive asks for **one excellent 20–30 minute optional adventure**: preparation, exploration, a meaningful encounter, a tangible reward and a reason to go again. My proposal follows the directive's own example closely, because the game already has nearly every piece it needs.

### "The Lock-Keeper's Key" (proposed)

*Proposed. Nothing here is canon until approved.*

**Where:** a stone doorway in the cliffs above the strand, between Greywater point and the bell in the shallows. Offered **between the Twin Fords and Greywater**.

| Minutes | Beat | Built from |
|---|---|---|
| 0–4 | **Home: three leads, not one.** At Hollowmarch, three people each give a different hook. A pedlar sells a suspicious map (coin) with a doorway inked on the coast. Dav's boy has found a bronze toothed wheel in the river silt. Oswy says the Greywater smugglers have stopped using the coast road, and asks why. Each lead puts a mark on the map. Only the map leads here; **the other two point at places that already exist and are hard to find** (the bell in the shallows; the Sunken Hand). | Interior people, map marks from the existing fog and seen-places system |
| 4–12 | **Discovery: an impossible place.** Behind the doorway is an old lock-house of the well-city age: a stair that goes down farther than the cliff is tall, and water running *uphill* in a stone channel. **Who you brought matters:** Tamsin reads the gauge; Maud sees fresh boot-prints; **the lantern, if carried, shows a sealed side room** with a peculiar treasure in it. | An Interior room like the Hollowwood's, with `c.w.has()` people and the lantern's reveal |
| 12–22 | **Encounter: the smugglers at the far door.** A Greywater lock-keeper's daughter and her crew run coin under Vantry's tolls by the old water-road. You can: fight them on a tight waterside field; pay them (stores or coin); let Maud or Corlis talk; or **show them the bronze wheel** (the part their water-gate has been missing for a generation), and they listen. | A band, as bands.js already does (options, talk, fight), using an existing camp field |
| 22–26 | **Reward: a recruit with a life, and a key.** The lock-keeper joins. In battle she's a warden with the Boathook, dragging foes off bridges and banks: a tactical job no one else does. **Out of battle she opens water-gates.** At Greywater that's a **new way into the siege**, beside the Survey's road and Tamsin's word with Dunmore. | The recruit system; a new siege approach on the Survey's pattern (`SURVEY`, `surveyMap`) |
| 26–30 | **Home again, and anticipation.** At camp she challenges Garran to dice, and loses on purpose until he notices: the directive's own example of a game that shows someone's past. The map gains the water-road, and **a second lock-house further down the coast, marked on her family's chart, that won't open yet**. | A camp talk (recruits.js CAMP) and a map mark |

**It answers every question in the location checklist:**
- you go there because of a rumour you chose;
- you're curious because of the impossible stair;
- what you do there is discovery, then a negotiation;
- you meet the lock-keeper;
- you acquire a recruit and maybe the side-room treasure;
- it unlocks a new way into Greywater;
- you'll come back for the second lock;
- it's distinct because of water-gates and a dragging fighter.

**It advances four of the five kinds of progression:**
- company (a recruit);
- equipment (the side room);
- exploration (two new places);
- relationships (the dice with Garran).

**New systems needed: none.**
- Three people at home with map marks.
- One Interior room.
- One band with the existing kinds of answer.
- One recruit entry.
- One siege approach on an existing pattern.
- One camp talk.

**The new code is the rumours** (a person at home who marks a place on the map). They're small, and once they exist every region can use them.

**The opening, separately:** the hearing could be cut down or made optional, so the first free step comes sooner. That's a change to signed-off Act I canon, so I'd ask before touching it, and judge it after the adventure.

## Parked

**Cassiel** (Act II, chapters 6–7) stays where it stands. It is:
- playable from the strand once the Hollowwood is done;
- covered by unit tests (115 pass);
- painted in its own palette.

Its balance simulations are **unfinished**. One battle each ran and finished; the full multi-seed run never did.

Its hub was already built the DM's way (the moneychanger, the unpaid watch and Pell are situations, not exposition). Its lessons can come back when chapters do.

## Built: The Lock-Keeper's Key (2026-12-09, approved by the director)

**What a player meets, in order:**

1. **Home, after the Twin Fords: three leads.**
   - **A pedlar** has arrived (new): "everything on this barrel I found this morning". He sells a map from a gull's nest for 60 coin, with a door inked in the strand cliffs.
   - **Dav Rook's boy** brings a bronze wheel with forty-one teeth out of the river silt. It goes into the packs.
   - **Oswy** has heard two things: a bell at low tide where there isn't one, and smugglers who've stopped using the coast road.
   - Each lead pins a **red cross on the map**, listed under "leads" in the margin until the place is found. Only the map leads to the lock-house. The other two point at existing secrets most players never find: the Please Stones and the drowned bell.
2. **The cliff door.** Without the map, the cliff is only cliff. With it, a door stands a hand's width open.
3. **The lock-house:**
   - a stair that goes further down than the cliff is tall;
   - a hall of well-city stone with water running uphill;
   - a brass gauge with forty-one marks;
   - an oiled lamp-hook, and fresh boot-prints.

   **Who came matters:**
   - Maud reads the prints: five people, cases of wine or coin.
   - Tamsin reads the gauge, once she's walking with the company (after Greywater). She notices it's missing a wheel the size of Dav's boy's.
   - **The Lamplighter's Lantern** finds a sealed room with a bronze tide-key in it. Without the lantern, the wall's joints only glow, which hints there's more.
4. **The far door: Tansy Marrow and her smugglers on the water-stair.** Five answers:
   - **show her the wheel:** she joins, and her crew will come up Greywater's sluice on the second turn of the siege, if Greywater hasn't fallen yet;
   - **Maud talks to her:** she joins;
   - **pay 40 coin for passage:** she doesn't join, but says to come back if you find the wheel, and she's there next time;
   - **fight:** Maud can talk her down once she's losing; beaten, the smugglers scatter;
   - **go back up the stair.**
5. **Tansy Marrow joins:**
   - in battle, a warden with the Boathook, who drags foes off their ground;
   - outside battle, **she opens the water-road**: a causeway under the shallows, drawn on the map, out to a rock in the sea.
6. **The second lock-house,** at the end of the water-road:
   - **with the tide-key, it opens on the Tide-Pike:** a new lance that reaches two tiles and drags its target over whatever lies between (a ditch, a moat, a wall);
   - without the key, you can see something long and hooked through a slot in the door, and come back with the lantern.
7. **Camp:** Tansy loses to Garran at dice on purpose until he notices.
   - Her grandmother kept the water-stair. The night Saltmere burned, a ship with no lights put a big man ashore there, with something small asleep under his cloak.
   - Garran: "...It was raining." "It was."

**Checked in the real build:** each step was driven through the game's own screens by `$TEMP/hm/lockrun.py`, through both the wheel answer and Maud's.
- Leads set: coin spent, wheel in the packs.
- The lock-house: the lantern gives the key.
- The far door: offers its five answers.
- Joining: Tansy joins, and the water-road becomes walkable.
- The second lock: gives the Tide-Pike and takes the key.

**Map and screenshots:** the map's pins show and read clearly.
- `lk2-map.png`: the map with its pins.
- `lk2-lock.png`: the lock-house.
- `lk2-door.png`: the encounter.
- `lk1-lock2.png`: the second lock-house on the overworld.

**Fight and Greywater, simulated** (a company at level 4 before Greywater, 12 seeds × 3 styles):
- At level 2 (the band arrives at level 5 against a company at 4), the smugglers' fight was won 36 of 36:
  - cautious: 6.0 turns, nobody down;
  - tactician: 5.7 turns, 0.9 of the company down on average;
  - aggressive: 4.0 turns, nobody down.
- The AI never talks Tansy down; it has no policy for Maud's talk. Fighting is the costly way to meet her, and the cost is real only for a player who spreads out.
- Tansy's crew arrive at Greywater's sluice on turn 2.

**Tests:** 116 pass. New: the Tide-Pike drags over water at range 2.

**New in the code:**
- `lockhouse.js` (rumours, room, painting, encounter text, second lock);
- `game.js lockEncounter` and `lock2Here`;
- leads and pins, the water-road pass and map drawings in `explore.js`;
- two places and one map tile in `world.js`;
- three items in `rules/engine.js` (the wheel, the tide-key, the Tide-Pike);
- Tansy in `recruits.js` and `tools/build_company_art.py`.
- **No new systems** beyond leads, which any region can now use.

**Length:** about 2,450 words across all its branches; one path reads perhaps half that. With walking, and a fight if chosen, I'd estimate 15–25 minutes. **That is an estimate, not a measurement.**

### Judged against the directive's scorecard (my judgement, not a playtest)

| Question | This adventure |
|---|---|
| What am I looking forward to? | Three pinned leads, a wheel nobody can explain, a locked door in the sea. |
| Do I want to leave the road? | Every lead is off the road, and two point at secrets that already existed. |
| Am I excited about loot? | The Tide-Pike changes what a lance-user can do: pull an archer off a wall across a moat. |
| Do I care about recruiting? | Tansy is someone you get to by deciding (wheel, Maud, coin or a fight). Her outside-battle role is real: no water-road without her. |
| Unfinished business? | Paying for passage leaves her waiting. No lantern means a locked second lock. |
| Does home feel like home? | Home sends you somewhere for the first time. |
| Did anything surprise me? | Water running uphill; the pedlar; the night the ship came in. |
| Without the main story? | Yes: none of it needs the story to make sense. The story is there for whoever stays: the forty-one teeth, and the Hollow Ring kept for forty-one years. |

### For the director

**Decided (2026-12-09):** the director accepted the recommendations on 1–3: the canon stays, the teeth stay unexplained, the lantern gate stays. Item 4 stands.

1. **Proposed canon in Tansy's camp talk:** the ship from Saltmere put Garran and Wren ashore at the water-stair, and a lock-keeper led them up the cliff. STORY.md doesn't say where the ship landed; this fills the gap. **Keep it, or cut it?**
2. **The forty-one teeth** echo the Hollow Folk keeping the ring for forty-one years. It's left as evidence, never explained. **Is that a thread to keep, or a coincidence to remove?**
3. **The second lock opens only with the lantern's key.** A player who never finds the lantern sees the Tide-Pike through a slot and can't reach it. That's intended as a reason to come back, but it is a door some players will never open.
4. **Still to do:**
   - ~~an automated playthrough route that takes the adventure~~ done: see "The adventure in a full campaign" below;
   - a playtest by a person. **Only a person can say whether it is fun.**

### The adventure in a full campaign (2026-12-09)

**The route.** `tools/route.py` gains `with_adventure`. After Hollowmarch (the map) and the city (the lantern), it adds a detour on the strand road: the cliff door at 16,35, then the water-road to the second lock at 27,38. Both `tools/playthrough.py` and `tools/campaign.py` take an `--adventure` flag; without it, the baseline route is unchanged. The harness now answers a menu a room opens (the pedlar's map), but only if the doctrine names an answer. The baseline `mixed` run, seed 1, gives the same 691 steps and the same results as before.

**Mixed player, seed 1, with and without the adventure:**

| | Baseline | With the adventure |
|---|---|---|
| Completed, forced | yes, 0 | yes, 0 |
| Steps | 691 | 701 |
| Choices outside battle | 22 | 26 |
| Pages read | 993 | 1,060 (+67) |
| Longest walk between choices | 123 steps | 103 steps |
| People fielded | 13 | 14 (Tansy, in 2 battles) |
| Greywater | 12 turns, 4 down | 15 turns, 4 down |
| Average level at the end | 8.33 | 9.17 |

Every beat fired: the map was bought (60 coin), the cog was shown, Tansy joined, the tide-key came from behind the sealed wall, the Tide-Pike from the second lock, and her crew arrived at Greywater.

**What the run shows:**
- **The adventure costs about 65 pages for 4 choices.** The join alone is 13–14 pages: the wheel scene, the join, her crew's promise. That is the scene most worth cutting.
  - **Cut (2026-12-09):** the join is now 5 pages before the level-ups: the wheel in 2 (or Maud in 2), the card and muster note in 2, and one combined note for the Boathook, the water-road and the crew. Before, it was about 11. The meeting before the choice went from 8 pages to 5 with Maud, or 3 without her. Cut: the lineage of lock-keepers (her grandmother's story now lives only in the camp talk) and the 'married my cousin's man's brother' joke.
  - The lock-house intro went from 7 pages to 3: the door, the stair that's deeper than the cliff, the water running uphill, and Garran. Cut: the counted steps, the mortarless joints (still visible in the painting), and Wren's oiled lamp-hook (the boot-prints in the silt still say somebody has been here).
  - **Every other scene was cut too:**

    | Scene | Pages before | Pages after | Cut |
    |---|---|---|---|
    | Pedlar | 6 | 3 | the inventory on the barrel; the ink joke |
    | Buying the map | 5 | 2 | Wren and Maud's exchange about the cliff |
    | Dav's wheel | 6 | 3 | the mill guess; "heavier than bronze should be" |
    | Oswy's bell | 6 | 2 | the smugglers' better road |
    | Maud reads the prints | 2+ | 1 | |
    | Sealed room (with the lantern) | 5 | 2 | Wren's lamp-hook line |
    | Second lock (with the key) | 9 | 4 | "my grandmother would have given her other leg" |
    | Second lock (no key) | 4 | 3 | |

    Every scene is now 1–4 pages, except the 5-page meeting. The map marks, the item notes and the forty-one teeth are all kept.
- **The crew don't make Greywater faster.** The battle ran 15 turns against 12. They're company, not a shortcut. Whether that feels like a reward is a question for a person.
- **Tansy is fielded only twice.** The muster keeps choosing the same six people.
- **Fixed:** going back into the lock-house repeated its 7-page intro, because the intro was read before the visit was counted.
- **Not fixed:** every crossing of the strand at 16,35 asks "go down the cliff stair / not now" again, as Hollowmarch's gate does. The simulated player answered yes and went back in once.

