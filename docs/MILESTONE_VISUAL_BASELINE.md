# Milestone: battlefield visual cohesion baseline (Dec 15)

Checkpoint commit a9210ee. This is the fallback point before the exploration work: the tactical presentation as it stands is considered stable.

## Stable (don't reopen without a reason)

- **Scale:** 20 px tiles, a 400×225 camera, sprites at 80%.
- **Fields:** every battle in Acts I–III is on its expanded map (docs/EXPANSION.md). The originals are kept as `<id>16` for regression checks.
- **Interface:**
  - smaller panels;
  - minimap marks for objectives, bridges, exits, the commander and reinforcements;
  - the survey camera (`v`);
  - an opening sweep: what's at stake first, then the briefing;
  - reinforcements warned two turns ahead.
- **Shared art kits:**
  - woodkit.js: the Fords meadow, copses, hills, field trees and woodland;
  - art/kit20.js: buildings, roads, camp props and yard props;
  - deeplight.js: underground light, stone by stone.
- **Outdoor standard:** Twin Fords. Greywater, Crownfall and the band camps are on it.
- **Bespoke places:** Avel (kit-built, day and night) and the King's Star.
- **Balance:** frozen until a human plays, apart from one change the user made: the King's Star turn limit is 13.
- **Tests:** 332 pass.

## The principle going forward: shared kit, local identity

Ground, vegetation and roads are shared. Each place keeps one or two signatures of its own:

| Place | Signature |
|---|---|
| Twin Fords | Agricultural and contested |
| Greywater | Rain-heavy and fortified |
| Crownfall | Politically central, ceremonial (still to be given more than cleanliness) |
| Band camps | Provisional and human |
| Saltmere | Coastal town |
| The ferry | Cold mountain valley |
| The Village and the Way | Woodland |
| Cassiel, the Harbour, the Square | Towns |
| The underground | Each its own light |

## Known open items

- **Greywater:** the outer landscape near the fort may be too open. Its approach routes need character.
- **Crownfall:** needs an identity beyond "cleaner".
- **The Throne Below:** wall faces and elevation.
- **The cellars:** signs of occupation.
- **The King's Star:** restrained additions (inscriptions, fragments, light changing over the battle).
- **Avel Sanctuary:** sims fell after the redesign. Deferred to a human playtest.
- **Walkable vs impassable wood:** needs a terrain decision.
- **Cavalry art:** waits on the user.

## Next

The exploration pilot: Avel's walk-around on the battle map (docs/EXPLORATION_PLAN.md, steps 1–2). One location only. Review the pipeline's pain points before migrating anything else.
