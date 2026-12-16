# Character art direction: the named cast

Milestone (Dec 16): character-art consistency before playtesting. Every named character gets their own sprite at the standard of the director's class sheets, made the way Wren's was: the director generates a class-design sheet from a brief, I convert it faithfully. Combat mechanics, class definitions, balance, campaign content and the generic class art do not change.

**FROZEN (the director, Dec 16).** Character artwork is frozen as it stands: Wren and Garran complete, Maud and Corlis base forms, everyone else on the generic class art (art/fallback.js). The briefs and handoff prompts for Ansel, Tamsin, Maud's Marksman and Corlis's Ravager are ready for when the art resumes. Playtesting comes first.

**Scope (the director, Dec 16): finish the core company, then freeze the art and playtest Act I.** The core company is Wren, Garran, Maud, Corlis, Ansel and Tamsin, both forms. The secondary named cast keeps the generic class art (art/fallback.js) through the first playtests; they are not eight more art projects. Priorities: Ansel (ivory robes, understated religious imagery, a travelling healer, not institutional clergy), Tamsin (lavender robes, an oversized spellbook, a scholar rather than a battle mage), Maud promoted (an experienced longbow huntress), Corlis promoted (a distinctive, aggressive axe fighter).

Order: **Garran first, as the pilot.** His two designs are approved before any other sheet is generated; what the pilot teaches goes into this document. Then Maud, Corlis, Ansel and Tamsin (the most-seen company), then the rest of the named cast.

## The standard

- **Reference sheets:** `experiments/art/provided/class-design-wren.png` and `class-design-wren-promoted.png` (the format that worked), and the class sheets each character belongs to (`class-design-<class>.png`).
- **Scale:** humans stand about **28 pixels**, head to sole. Mounted figures keep their class sheet's proportions: Paladin 28×29, Keeper 30×33, Rider 33×30, Outrider 28×29. A named rider is the same horse size as a generic one.
- **Rendering:** a dark outline all round, 2–3 tones per material, light from the upper left, a three-quarter view facing right. Flat colour areas; no gradients, glow or painterly texture (they turn to noise at 28 px).
- **Readability first:** at native resolution a face is about 4 pixels. Identity is carried by the **silhouette, the hair or headgear shape, and one or two colour blocks**, never by embroidery. A detail smaller than two pixels does not exist in the game.

## Class first, person second

A named character must still read as their class at a glance: the mount, the weapon, the armour weight and the stance belong to the class sheet. What makes them themselves is layered on top:

1. **One silhouette mark** nobody else has (Wren: the ponytail and the asymmetric mantle).
2. **A personal palette** that replaces the class's generic company blue: two main colours and at most one accent.
3. **A posture** that says who they are standing still.

## Wren stays the protagonist

- Navy with a red mantle and gold is hers. No one else in the company pairs navy with a red cloak.
- No other named character has a long ponytail or a single-shoulder mantle.
- The rest of the cast is more muted in saturation than she is: they may be just as distinctive, but not as bright.
- (Her sheet supersedes the CHARACTERS.md sketch of short auburn hair: the director chose this design.)

## Promotion is a change in the person

**Each character's progression tells a different story** (the director, Dec 16): Wren's is accepting her inheritance; Garran's is redefining his oath; Maud's is from providing to standing guard; Corlis's is from hiding his face to showing it, turncoat to belonging; Ansel's (proposed) is from carrying a question in the dark to carrying a light; Tamsin's (proposed) is from reading the page to reading the field. No two characters may share the same kind of change. That difference is part of what gives Hollowmarch its own identity beyond its Fire Emblem inspirations.

Rank is never just more armour and more gold. Each promotion answers: **what has this person decided, and how does it show standing still?** The silhouette mark, the face and the personal palette stay, so the promoted figure is unmistakably the same person. One thing changes big enough to read at map scale (posture, a new object, a garment given up or taken on), and it comes from their story. The game's existing promotion language may support it (gold for rank, the company's Mist for belonging), but it is never the whole change.

## Sheet requirements (what the conversion needs)

Learned from Wren and Garran:

- **One large, clean hero figure of each form, facing right, in the idle pose, on a flat background.** This is what gets converted. It must be crisp (each art pixel a clear square, at least 4× scale), uncropped and unobstructed: no banner, label or effect touching it.
- The small animation frames are for animators and future use. At sheet scale they are too blurred to convert, so they never replace the hero figure.
- The same layout as Wren's sheets: identity block, frame studies (idle, move, attack, recovery, hit, defeat), animator references, turnaround, palette and materials, design notes.
- **Mounts are part of the character:** a named rider's horse keeps its coat, markings, proportions and saddle across both forms.
- **The pilot's lessons (Garran):** keep the same scale for both forms of a rider so the horse is identical; grey hair must not share a colour with ivory cloth, or the head becomes a pale blob; a shield needs a dark edge to separate it from a cloak behind it.
- **Devices are a few pixels:** any emblem (a shield's device, a badge) is designed to read at native size. If it needs more than 3–5 pixels, it's too elaborate.
- **Animations carry personality,** not only class: the same class action is performed differently by each person, and differently again after promotion.
- Silhouette and colours must survive being reduced to native size: check by squinting at the hero figure at 1×.

## Process

1. Brief (`docs/character-briefs/<name>.md`): identity, body, silhouette, palette, both forms, animation, negatives, prompts.
2. The director generates both sheets from the prompts.
3. I review the sheets at native size against the brief and say what will or won't survive conversion. The director approves or regenerates.
4. I convert both hero figures (`experiments/art/tools/wrenconv.py`: role-anchored colours, hand edits limited to eyes) and wire them in for battle, the rooms, the overworld, dialogue and the roster.

## Status

| Character | Forms | Brief | Sheets |
|---|---|---|---|
| Wren | Lord, promoted Lord | WREN_DESIGN_BRIEF.md | **approved, done** (art/wren.js) |
| Garran | Paladin, Keeper (his branch) | character-briefs/GARRAN.md | **approved, done** (art/garran.js: Paladin 24×31, Keeper 23×31, worn by class) |
| Maud | Archer, Marksman | character-briefs/MAUD.md | Archer **approved, done** (art/maud.js, 21×28); Marksman sheet awaited (prompt-2 in experiments/art/handoff/maud/) |
| Corlis | Reaver, Ravager | character-briefs/CORLIS.md | Reaver **done** (art/corlis.js, 17×28, wide-hat sheet); Ravager sheet awaited (prompt-2 in experiments/art/handoff/corlis/) |
| Ansel | Mender, Hierarch | character-briefs/ANSEL.md | brief written; awaiting approval (handoff: experiments/art/handoff/ansel/) |
| Tamsin | Arcanist, Magister | character-briefs/TAMSIN.md | brief written (handoff: experiments/art/handoff/tamsin/); generic art until then |
| the secondary cast | | | **generic class art through Act I playtesting** (art/fallback.js) |
