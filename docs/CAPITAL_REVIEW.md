# The capital (*The Throne Below*): build review (2026-12-10)

Act II's last chapter, built to docs/ACT_II_PLAN.md section 4: "a race against the Star, with leverage from every region visited". It replaces the archive's `throne` chapter, in which Thale was the boss; Thale is now an ally (the exile).

## What was built

**The way in.** The King's Road at the north edge of the map (28,0) opens once any two of the four regions are done (`capital.js` `open()`).

**The hub: the square above, at night** (painted in throne.js). The Regent's palace stands empty with its lamps still lit, and an old well-head of gold-jointed stone sits in the middle. Three people there each work through what a region gave:

| Person | Needs | Effect in the battle |
|---|---|---|
| Thale, at the well-head | the exile done | the seat holds 2 turns longer (turn limit 13 → 15) |
| The Rolls-house night clerk | Merrin (Avel) | the survey of the halls: the company sees the whole map |
| A Starward novice | Ansel | the Precentor will come to Ansel and can be talked over |

**The battle** (20×11 map, rules/tbmap.js). The Ashen Hand's sappers are breaking open the seat of the Throne, where Thale sealed the crown twelve years ago.
- **Goal:** Wren must take the Throne and hold it for a turn before the seat gives (turn 13).
- **No shortcut:** felling Calder ends nothing, and the Hand keep coming down the far vault stairs, so killing every enemy doesn't finish it early either.
- **The halls are dark.** Fog is on for the company only; the Hand can't see either.

**Leverage from every region** (`dress()`):

| Region | What it gave | Effect |
|---|---|---|
| The Hollowwood | Rook's scouting | the company sees the whole map (the Hand stay blind) |
| The Hollowwood | the counters, if saved | two Hollow Folk archers up the old water-road on turn 2 |
| Cassiel | Bain's ledgers | the paid sellswords (turn 6) never come |
| Cassiel | the hoard | coin, as before |
| Avel | each account Merrin has read (Keeper, Captain, Precentor) | that officer comes to whoever carries the page and can be talked over. This is the second problem, chosen in battle |
| The exile | Thale's hour | the seat holds 2 turns longer |

If Calder died at Avel, his provost holds the Throne instead.

**After the battle:**
- The crown is in the broken seat. The regalia lie together, as far as the company has them.
- Horns sound above: the Chancellor is in the square, with Seraphine in chains.
- *End of Act II.* A letter home.

**Answerer strand (evidence only):** three torn pages in the vaults, and the Star's light straight down the old well.

## Engine changes (small, general)

- **`scenario.clear`:** a side that has scouted the ground sees through the fog, while its enemy stays blind. Before this, lifting the fog gave the Hand full sight, and the bots did *worse* with the find than without it.
- **Healers can now talk** in the AI. Before, the AI never let a healer talk. Ansel is the only healer anyone waits to hear: the capital's Precentor, and two Act I bands (b5, b8). Bots now settle those bands the way a player would.
- **Merrin's readings move to priority 8.5,** above the Act I talk still queued at 8. In the campaigns they had never happened at all, because the readings kept losing to that talk. It is still one reading per rest (Avel decision a).

## Measured

**Probe:** the battle alone, Avel-end roster.

| Variant | Wins |
|---|---|
| Nothing | 20 of 36 (56%) |
| Every region's leverage plus the hub | 18 of 18 |
| Officers talked over only | 21 of 36, about the same as nothing (see decision 2) |

The first version was won 17 of 18 with nothing, by felling Calder on turn 7. Hence the race.

**Sweep:** 4 play styles × 2 seeds, the whole campaign through the capital.
- 8 of 8 complete, 0 forced, no page errors, nobody lost for good.
- The capital is won by seizing the Throne (6) or by rout once the waves ran out (2), on turns 6–14.
- 2 of 8 lost the first try to the clock and won the second.
- Every run found Thale's hour, the survey and the chapel.

**Time:**
- **Capital:** 10–39 min, 49–57 pages.
- **Act II as now built:** 115–161 min (about 2–2¾ hours), 370–385 pages. The earlier sweep, before the exile and the capital, measured 86–122 min and about 250 pages.

The sim route now rests twice on the walk round by the ford, as a player would. Without those rests Merrin never reads.

## For the director

1. **The second problem is the officers, not Seraphine.** The plan's line was "Seraphine, held in the capital (leads into Act III)". I put her at the end instead: she arrives in chains as the Chancellor reaches the square, the hook for Act III's first battle (*The Last Daylight*, already "free Seraphine from her chains"). The choice inside the battle is which officers to turn. Recommendation: accept.
2. **Turning officers doesn't change the bots' win rate.** The bots lose on time, not in fights. For a player, three fewer enemies and three more allies is a real help. Recommendation: accept, and watch it in the Act II review.
3. **The capital is on the north edge, the King's Road.** The world had no capital. Recommendation: accept; it's a single tile and easily moved.
4. **Next: the full Act II review**, with two region orders (exile decision 3). That includes reaching the capital after only two regions, the case the leverage is built for.
