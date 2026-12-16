# Make a chapter-start save for a playtest build: take a campaign snapshot (tools/campaign.py --snapshot=<chapter>, which
# saves the game as that battle begins) and forget everything the player did in the chapter's place, so a tester walks in
# from the road and sees it all fresh. The rest of the march (roster, levels, kit, coin, earlier choices) is kept as played.
# Run: python -I tools/make_start.py <snapshot.save.json> <place> <out.json>      e.g.  ... mixed-1-avel.save.json avel starts/avel.json
import sys, json
PREFIX = {'avel': 'av'}  # the place's own `found` keys (charter.js writes avIn, avBar, avTull, avTruce, avCistern, avKnot)
src, place, out = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(src, encoding='utf-8'))
p = PREFIX[place]
d['found'] = {k: v for k, v in d['found'].items() if not (k.startswith(p) and k[len(p):][:1].isupper())}
d['seen'] = {k: v for k, v in d['seen'].items() if k != place}
d['heardIn'] = {k: v for k, v in d.get('heardIn', {}).items() if not k.startswith(place + ':')}
d['heard'] = {k: v for k, v in d.get('heard', {}).items() if k != place}
d['v'] = 1
json.dump(d, open(out, 'w', encoding='utf-8'))
print(out, 'at', d['at'], 'flags', sorted(d['flags']))
