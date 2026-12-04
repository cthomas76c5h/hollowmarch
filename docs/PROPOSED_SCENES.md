# Act I: proposed scenes for authorial review

Every scene written or rewritten for Act I since the first review, listed in one place for the final pass. Each one is in the game now and can be removed or rewritten without touching the rules of play.

- Each scene's frames are in `storybeats/`. Folder numbers change whenever the archive is regenerated, so find a scene by its name; `storybeats/README.md` gives the current index.
- **Status:** *approved* means approved in concept by the director. *Provisional* means the director asked for changes and these are the changes. *New* means it has not been reviewed.

## Hollowmarch, the walkable village (`rooms.js`, from line 520)

| Scene | Where | Status | Note |
|---|---|---|---|
| Hearing day (Maud stops Wren leaving before noon) | rooms.js `stay`, line 636 | approved | |
| Garran's step ("Speak plainly at the hearing, and short") | rooms.js, line 658 | approved | |
| The tally post (every claim on the march, one notch a demand) | rooms.js `post`, line 694 | approved | After the hearing, its own line is added in ink. |
| The sealed hall (Lord Aubric's seal; "Who mends it?" / "Everybody. In case.") | rooms.js `hall`, line 700 | approved, strongly | |
| The hearing (the boundary-stone dispute under the wisteria) | rooms.js, from line 596 | approved | Lord Aubric is named twice and kept small, as asked. |
| Hollowmarch on each return | march.js `hollowmarch`, line 35 | new | A return now shows only lines not heard there before (overworld.js `news`). |

## The road (`bands.js`)

| Scene | Where | Status | Note |
|---|---|---|---|
| Jory's ambush on the road home | bands.js b1 `ambush`, line 46 | approved | |
| The Ferrier: his confrontation ("Everybody sells somebody, girl…") | bands.js b5 `meet` | **new** | The directive asked for it. |
| The Ferrier: the cage-cart, opened in time | bands.js b5 `cart.opened`, line 108 | **new** | The children are up a tree before he falls. The ash-grey handprint tally is found inside the cart. |
| The Ferrier: the cage-cart, not reached | bands.js b5 `cart.shut` | **rewritten (fourth pass)** | The battle is still won and the children are lost. Garran loses the wheel marks where the road turns to stone and brings back the tailboard with the tally. Neither cart outcome is in `storybeats/`; read them in the source. |
| What the march remembers of the lost cart | march.js `hand` (the reed bank), company.js `ferrier` (Garran and Ansel), rooms.js court intro (five places laid) | **new (fourth pass)** | The reed bank: five places cut back to the mud, and no twist of reed. Camp: Garran will ask in every port, Ansel in every chapel. The court: bread at five empty places, and the door opens anyway. |

## The march (`march.js`)

| Scene | Where | Status | Note |
|---|---|---|---|
| The gibbet | march.js `gibbet`, line 171 | **provisional, rewritten** | The board reads "FOR THREE HENS TAKEN AT ASHBY. VEYR HAS PAID. S." See the questions below. |
| The boundary stone (Avarre's lion on one face, Veyr's star on the other, over something older) | march.js `boundary`, line 184 | approved | |
| The mill, burnt and then turning | march.js `mill`, line 99 | new | Corlis raises the wheel, and the mill is turning on a later visit. |
| The Ashby reeve ("So we voted") | march.js, line 127 | new | |

## Camp and the aftermath of battles (`company.js`)

| Scene | Where | Status | Note |
|---|---|---|---|
| The guard (Corlis after saving Maud) | company.js `guard`, line 178 | new | |
| The wheel (Corlis's blistered hands) | company.js `wheel`, line 188 | new | |
| Mended: one scene each for Wren, Garran, Maud, Tamsin, Corlis, Tobin and Nan | company.js `MENDED` | new | Each person has their own way of being hurt, and no two share a joke. |
| Fell: Garran won't be carried, Maud in a rabbit hole, Ansel gives instructions, Tamsin's notes, Corlis's boots, Tobin's horses, Nan's door | company.js `FELL` | new | |

## The battles

| Scene | Where | Status | Note |
|---|---|---|---|
| Garran's warning at the fords ("Let them come across to us; nobody fights well in wet boots") | rules/campaign.js, line 173 | **new, a balance line** | This is the only hint that waiting wins the fords (Review 3, section 2). If it is cut, that information is gone. |
| Greywater's scouting lines (the sluice, Captain Edda Dunmore) | siege.js, from line 16 | new | |
| Crownfall: Seraphine names Morvane | vale.js, lines 22 and 82 | approved (second pass) | Sincere, and wrong about what a desperate yes is worth. |
| Crownfall: the sisters at the fallen head | crownfall.js, line 124 | approved | |

## Items and rank (`progress.js`, `companyview.js`)

| Scene | Where | Status | Note |
|---|---|---|---|
| Promotion lines for Wren, Garran, Maud, Ansel, Tamsin and Corlis | progress.js `promotionLines`, line 99 | new | Garran: "I took mine off the night Aldren died." / "Then this one isn't his. It's ours." |
| The Old Guard insignia, and where the three come from | progress.js `GIFTS` (line 114) and `SPOILS` (line 162) | approved | One comes from Greywater, one from Tolley's guard whichever way they are met, and one from Wennick if Marta's carts were sent there. |
| The Veyrian Mercy, sworn to one hand | companyview.js `SWORN`, line 12 | **provisional** | Its might is now 4 (steel is 5). Taking it from the packs swears it, and it can't be given back. **Canonical (fourth pass):** the Act II reward that gave Wren a second Mercy has been removed. Seraphine's "Take this" in the sanctuary chapter still needs rewriting when Act II thaws. |
| Item notes, the record entries and the gifts of the march | progress.js `KIT`, `RECORD` and `GIFTS` | new | The record entries are written as things the world knew first. |

## The ensemble trial (`recruits.js`, sixth pass)

Three new companions. All of them are new and need the director's reading. Each has a meeting, a fall, a mending, last words (classic), a grave (classic) and one camp conversation with someone other than Wren.

| Scene | Where | Status | Note |
|---|---|---|---|
| Kit Sallow on the Hill of Lost Hats (gives Maud back her father's hat) | recruits.js `MEETINGS.kit` | **new** | Any time after the fords. The lovable rogue: exaggerates, steals, entertaining when wrong. |
| Odile Pennywort at Wennick ("the only honest calendar in the march") | recruits.js `MEETINGS.odile`, `odileGone` | **new** | Only between the fords and Greywater; afterwards the reeve says where she went. The eccentric: lichen, not kings. |
| Captain Edda Dunmore takes off Vantry's colours | recruits.js `MEETINGS.dunmore` | **new** | Only if Tamsin won her over at the bridge. The professional who chose. |
| Kit and Tobin (the purse and the knife) | recruits.js `CAMP` | **new** | Comedy. |
| Odile and Tamsin (a stone turned round and cut fresh) | recruits.js `CAMP` | **new** | The lens: institutions recut to look old. Makes no claim about any particular stone in canon. |
| Dunmore and Garran ("never asked who the king was. Only where.") | recruits.js `CAMP` | **new** | |
| Falls, mendings, last words and graves for all three | recruits.js `FELL`, `MENDED`, `LAST`, `GRAVES` | **new** | Kit's grave reuses Maud's father's hat. |
| Kit's find after a won battle | recruits.js `kitFinds`, game.js `remember` | **new** | One line and 40 coin, only if he fought and is standing. |

## The vale road (`bands.js` b7)

| Scene | Where | Status | Note |
|---|---|---|---|
| Petra Voss and the deserters in the sheepfold | bands.js b7 `meet`, `options`, `talk`, `win` | **new** | Kept short on purpose: this stretch already had the most reading without a choice. Corlis talks her down ("Nobody hanged me for it. Go home."). |

## Questions for the author

1. **The gibbet.** Is "accountable, and therefore more dangerous" the right thing for Veyrian authority to say? Or should the board show Veyr's law reaching a man who never crossed into Veyr, which would make it about reach rather than accountability?
2. **The cart (settled in the fourth pass: a lasting consequence).** Do the three reminders (reed bank, camp, court) carry it without over-explaining? Should Act II pick up Garran's search in the ports?
3. **The Mercy (settled: one sword, Act I's).** When Act II thaws, what does Seraphine recognise in it?
4. **Garran's line at the fords.** Is it in his voice? It does a balance job, so cut it only with care.
