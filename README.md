# Hollowmarch

A grid tactics RPG that runs in the browser. Act I is playable: an open world, a home village, roaming bands, three chapter battles, levels, promotions, a quartermaster, and a classic (permadeath) or casual mode. Everything, art included, is painted in code; there are no image or sound files.

## Run it

```
python -m http.server 8091        # from this folder; then open http://127.0.0.1:8091/
npm test                          # the rules engine's tests (node --test test/)
```

Any static server works. ES modules need http, not `file://`.

Keys: arrows (or WASD) move, z confirms, x goes back. M turns all sound off and on; N turns just the music off and on. Both choices are remembered. Sound and music start at your first key press or click.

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
