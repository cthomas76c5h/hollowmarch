# Campaign state: an inventory (Dec 15)

First step of the director's "explicit campaign state" item (DIRECTION.md, the architecture review, P1). This is an inventory, not a redesign: the save format is unchanged. The next steps are validation and a migration mechanism, then explicit operations, one area at a time, before anything about the persisted format changes.

## How it was measured

These are static counts over the game's own modules. Builds, tests, tools and experiments are excluded.

A **writer** is a module that assigns, increments, pushes into or deletes from `save.<field>` directly.

**Undercounted:** writes made through another name are missed. The room and interior modules write through `c.found`, `ctx.save` and `s.flags`. `found` and `flags` have more writers than the table shows.

**The scale:** 21 modules write the save directly, across 25 top-level fields. The save starts as `fresh()` in game.js:197, and it carries no version number.

## Fields, grouped by the director's proposed domains

| Domain | Field | Reads | Direct writers |
|---|---|---|---|
| **progression** | `flags` (chapter done, how it went, the ending) | 159 | game.js, plus rooms through `c`/`ctx` |
| | `at` (map position), `steps`, `campAt` | 33 / 24 / 13 | game.js |
| | `bands` (the road's bands: fate per band) | 69 | game.js |
| | `mode` (casual / classic) | 8 | game.js |
| | `muster` (who goes) | 9 | game.js |
| | `cued` (art cues said) | 4 | progress.js |
| | `chron` (the chronicle of events) | 23 | game.js (via `commit`) |
| **army** | `roster` (levels, classes, items, stats per person) | 139 | progress.js, company.js, companyview.js, classic.js |
| | `joined` (who is in the company) | 47 | recruits.js |
| | `lost` (classic deaths) | 17 | classic.js |
| | `sworn` (promotions pinned) | 16 | companyview.js |
| | `record` (each person's battle record) | 59 | progress.js |
| **economy** | `coin` | 76 | game.js, shop.js, progress.js, morna.js, hollowfolk.js, lockhouse.js |
| | `packs` (the convoy) | 90 | game.js, shop.js, progress.js, rooms.js, hollowfolk.js, lockhouse.js |
| | `stores` (food), `supplied` | 63 / 16 | game.js, rooms.js |
| | `bought`, `lastBuy` | 16 / 3 | shop.js |
| | `got` (rewards already given) | 29 | game.js, progress.js, rooms.js |
| **relationships** | `bonds` (supports) | 9 | supports.js |
| | `talks` (camp talks heard) | 14 | company.js |
| | `leverage` (what the company holds over the capital) | 22 | charter.js, morna.js, hollowfolk.js, capital.js, exile.js, recruits.js |
| **world and discoveries** | `found` (everything discovered, carried or changed, per place) | 170 | 11 modules: game.js, charter.js, morna.js, hollowfolk.js, capital.js, exile.js, square.js, shaft.js, processional.js, genealogist.js, explore.js; plus rooms through `c.found` |
| | `seen` (pages and places seen) | 18 | game.js, rooms.js |
| | `heardIn` (lines heard in rooms) | 2 | interior.js |
| | `mapped` | — | set in `fresh()` |

## What the inventory says

1. **`found` is the problem field.** It mixes three kinds of state under one bag, written by 11+ modules with no common shape:
   - discoveries (`lamp`, `glass`, `echo`, `slate`);
   - persistent consequences (`ledgers`, `valeFarms`, `av.burned`);
   - transient battle hand-offs (`councilShare`).

   Its most-written keys are `ledgers` (6), `cityIn` (5), then a group of room keys at 4 each (`wick`, `weir`, `lamp`, `court`…).
2. **Shared ownership:**
   - **`coin` and `packs`** each have six writers. Every place that gives or takes money or items invents its own way of doing it. These are the first candidates for explicit operations (`earn`, `spend`, `stow`, `take`), several of which already exist in game.js and progress.js.
   - **`leverage`** has six writers. It is one concept, the capital's leverage, assembled by six chapters.
3. **Already well owned:**
   - single-writer fields: `bonds`, `talks`, `joined`, `lost`, `sworn`, `record`, `cued`, `bought`;
   - the game.js-only fields: `mode`, `muster`, `bands`, `at`, `campAt`.
4. **No version and no validation.** A migration mechanism needs a `version` first, then a validator that runs on load.

## Proposed order (nothing done yet beyond this inventory)

1. **Version and validation:**
   - add `version: 1` on load, defaulting old saves to 1;
   - add a `validateSave()` that reports unknown or ill-typed fields, without changing them;
   - test it against the saves the campaign sims write.
2. **Economy operations:**
   - route every `coin` and `packs` write through one module;
   - prove it with seeded-campaign equivalence (identical campaign JSON before and after, as for the chapter registry).
3. **Split `found` into three areas:**
   - `discoveries` (permanent knowledge);
   - `world` (consequences, per location: `world.avel.burned`);
   - transient hand-offs, which belong in the chapter's `conclude`, not the save.

   This one needs a migration. Avel can go first, alongside its canonical definition.
4. **`leverage` assembled from `world`** by one function, rather than written by six chapters.
