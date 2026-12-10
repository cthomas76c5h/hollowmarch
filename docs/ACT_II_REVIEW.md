# Act II review: two region orders (2026-12-10)

Act II is now built in full: the Hollowwood, Cassiel, Avel, Thale's exile, and the capital. This review plays it in two region orders, as planned (docs/ACT_II_PLAN.md, sections 6.5 and 7; capital decision 4).

- **Order A:** Hollowwood → Cassiel → Avel → exile → capital (everything).
- **Order B:** Avel → Cassiel → capital (the capital after only two regions; no Hollowwood, no exile).

## 1. The order wasn't free: fixed first

The plan says four regions in any order, but the build only allowed Hollowwood → Cassiel → Avel (my doing; flagged before). Fixed:
- **Gates lifted:** Cassiel and Avel open once the company leaves home, like the Hollowwood. Their bands (b9, b11) are on the road until their region is done.
- **The opening says so:** "The Hollowwood, the Morna packet on the strand and the Avel road east are all open now, in any order. Any two regions open the King's Road north, to the capital."
- **Recruits:** each fights in their own region before joining (Rook at the Hollowwood, Ysolde on the harbour mole, Merrin at the lamps), and anywhere else only once joined. Before this, Rook would have stood in Cassiel's battle without ever having met the company.

## 2. Measured

Four play styles × 2 seeds per order, full campaigns from the prologue. No forced wins in any run.

| | Order A | Order B |
|---|---|---|
| Complete | 8 / 8 | 8 / 8 (after the fixes in section 4) |
| Capital won first try | 5 of 8 (restrained needs 3–5) | 8 of 8 (foes 2 levels lighter) |
| Page errors | none | none |
| Lost for good | nobody | nobody |
| Act II time | 116–215 min | 61–108 min |
| Act II pages | 377–397 | 207–224 |
| Company level at the capital | 14–17 | 11–14 |

The longest order-A runs come from a restrained player losing the race at the capital several times (up to 107 minutes in that one chapter).

## 3. The plan's tests

| Test (plan, section 7) | Result |
|---|---|
| Pages per region ≤250 | pass: 49–103 |
| Time per region 45–60 min | short: 10–52 (accepted, sweep decision 4) |
| Act II about 4–5 hours | short: 1–3½ hours (accepted) |
| At least 3 finds with a battle effect per region, at least 1 reaching another region | pass |
| **Kit differs by at least 3 items between two orders** | **fail** (see 5.1) |
| Recruit fielded in their own region | pass (Rook, Ysolde, Merrin) |
| All four play styles, no forced wins, 2 orders | pass |

Cross-region leverage that the runs used:

| From | Reaches | Effect |
|---|---|---|
| The Hollowwood | Cassiel | Rook's quay watch; the forest way |
| The Hollowwood | the capital | Rook's scouting; the Hollow Folk archers |
| Cassiel | Avel | the ledgers name the paymaster |
| Cassiel | the capital | no sellswords; the hoard's coin |
| Avel | the capital | the read accounts; the survey via Merrin |
| Avel | the exile | Merrin's clue |
| The exile | the capital | Thale's hour |

## 4. Found and fixed

- **The early capital was a wall.** In order B the foes were tuned for a company that has done everything (level 14). One restrained run failed outright (6 losses), and two others took 3 tries. The Hand are now a level lighter for each region still to do (level 12 after two regions).
  - With that, order B won the capital first try in 8 of 8 runs, against 5 of 8 in order A. So going early isn't harder for the bots.
  - One level lighter in all (13) left a restrained run stuck again (6 losses).
  - So the cost of going early is kept in what the company lacks (leverage, the Hollow Ring, the exile), not in a wall.
- **The cautious sim player waited out the clock.** Its "hold" doctrine keeps everyone still for 5 turns, which in a 13-turn race is fatal and isn't what a player who read the goal would do. Races (battles lost on time: the capital, the harbour chain) are now exempt, as escorts already were. This is a change to the harness, not to the game.
- **Blind continuity read of order B:** 7 breaks and 18 minors; the minors were mostly Act I material the reader wasn't given. Fixed:
  - The Ashen Hand, their Inquisitor, and Calder were introduced only in the Hollowwood. The Hollow Folk child who opens Act II now names them.
  - Bain sneered at Wren's ring even when she had never been to the Hollowwood. The line is cut when she hasn't.
  - Merrin's chronicle reading put the king's fever "twelve years later" than the fire. It is eight (twenty years ago, twelve years ago).
  - "Veyr's grey" in the capital; Veyr's colour is violet.
  - Merrin said "each of them their page" for one page.
  - The letter and a camp talk came after "End of Act II". The act now ends on that line.

## 5. For the director

1. **Order changes the play, not the kit.** Doing the same regions in another order gives the same items. The only kit difference between A and B is what B skipped (the Hollow Ring, Rook's shortbow). Leverage does change battles by order (section 3), but the plan also asked for different rewards. **Recommendation:** one order-dependent reward per region: an item a region gives only if a particular other region came first. For example, Cassiel's strongroom yields something different if Merrin has read Avel's accounts. That's 4 items, built from existing finds.
2. **Merrin reads one account before the capital in every run** (one per rest, Avel decision a). So only the Keeper of the Rolls is ever on offer through a page; the bots save the chronicle and the Veyrian history, and burn the letter and the scripture. **Recommendation:** at the capital's Rolls-house, Merrin finishes whatever he hasn't read, there and then. It's in keeping, and it makes Avel's choice of what to save pay off at the act's end.
3. **The early capital is lighter by a level per region still to do** (built). Bots then find it no harder than the full route. **Recommendation:** accept. The price of going early is less leverage and less kit.
4. **Act II is now 1–3½ hours**, against the plan's 4–5 (a shorter act was accepted in sweep decision 4). **Next, after 1–2:** Act III, starting with *The Last Daylight* (Seraphine in chains in the square).
