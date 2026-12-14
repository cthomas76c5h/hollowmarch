# Hollowmarch

A grid tactics RPG that runs in the browser. Act I is playable: an open world, a home village, roaming bands, three chapter battles, levels, promotions, a quartermaster, and a classic (permadeath) or casual mode. Everything, art included, is painted in code; there are no image or sound files.

## Run it

```
python -m http.server 8091        # from this folder; then open http://127.0.0.1:8091/
npm test                          # the rules engine's tests (node --test test/)
```

Any static server works. ES modules need http, not `file://`.

Keys: arrows (or WASD) move, z confirms, x goes back. M turns all sound off and on; N turns just the music off and on. Both choices are remembered. Sound and music start at your first key press or click.

On the battlefield the camera moves like a map. The mouse wheel zooms about the pointer. Drag with any button, or one finger, to pan. Pinch with two fingers, or on a trackpad, to zoom. A press only counts as a click if it didn't drag, so moving the camera never selects or attacks. Keys: + and − zoom, 0 shows the whole field, C centres on the cursor or the selected unit, shift+arrows look around, Tab (shift+Tab) jumps to the next unit still to act, T shows every enemy's reach at once, and E turns edge scrolling on or off (off by default, remembered). The camera respects reduced motion (the calm setting).

In a battle: when attacking, left and right choose the weapon, and up and down choose the target. The forecast gives the chance to kill and the chance to die, and says why: the weapon triangle, effectiveness, speed and doubling, weight, terrain, and no counter at range. "Trade" in the action menu gives, takes or swaps items with an ally next to you. It costs nothing, and the unit can still attack or wait afterwards. The battle saves itself at every quiet moment of your phase; after closing the tab, "resume the battle" on the title screen picks it up where you left it. In the company screen, each promotion shows its stat gains, move, weapons and class feature before you confirm.

## Layout

| Path | What it is |
|---|---|
| `index.html`, `game.js` | the entry point and the screens it moves between |
| `rules/engine.js` | the battle rules, classes, items and AI |
| `rules/campaign.js` | the chapters and cast |
| `art/` | palette, font, sprites and scene painting (plain scripts that set `window.HM`) |
| `stage/` | battle presentation: camera, choreography, effects, sound |
| `overworld.js`, `world.js`, `interior.js`, `rooms.js` | the map, its places and the walkable interiors |
| `progress.js`, `companyview.js`, `levelpanel.js`, `shop.js`, `classic.js` | levels, promotions, items, the quartermaster, classic mode |
| `bands.js`, `siege.js`, `vale.js`, `company.js`, `march.js` | the road's encounters, the chapter variants, and camp talk |
| `test/` | engine tests |
| `tools/` | Playwright simulations and build scripts (need the server running on :8091) |
| `docs/` | the story bible, the director's decisions (`DIRECTION.md` wins any disagreement) and the Act I reviews |

## Tools

```
python -I tools/campaign.py <out> <aggressive|restrained|mixed> <seeds...> [--classic]   # whole Act I, no forced wins
python -I tools/routes.py [seeds] [--patient]                                            # each route through Greywater and Crownfall
python -I tools/build_playtest.py <name>                                                 # a frozen build in builds/<name>/
python -I tools/storybeats.py                                                             # storybeats/: every page of Act I dialogue as a picture (about 8 min; not committed)
```

They use Playwright (`pip install playwright && playwright install chromium`).
