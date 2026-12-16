# Wren: character design brief (for her spritesheet)

Wren is the character the player looks at most, and she must read as the protagonist at map scale: a silhouette and colours that stand out from the ground, and personality even standing still.

**Dec 16: done.** The director supplied both class-design sheets (`experiments/art/provided/class-design-wren.png`, `class-design-wren-promoted.png`); `art/wren.js` is converted from their large figures (base 17×28, promoted 29×28) and replaces the Duelist/Blademaster stand-in and her old 24×24 figures everywhere: battle, rooms, overworld, dialogue, roster. The animation rows on the sheets are not used yet (the game draws idle + breath only). The brief below is kept as the reference for any later revision.

## Who she is, as the design should say it

- A young woman raised in the wilderness by a disgraced knight, Sir Garran. She sets snares, travels light and fights the way a knight taught her.
- Unknown even to herself, she is a princess. Her twin, Seraphine, has her face and hair, worn long under a silver circlet.
- The design carries that contradiction: practical first, with nobility showing through without ornament.

## The root problem (Dec 16 review)

The failure is not rendering; it is class fantasy. A Wren drawn as "a girl with a sword and a cape" reads as a generic anime adventurer, a support party member, a rogue. She must read as the **lord**: the unit the camera cares about, recognisable from silhouette alone, with bearing and authority even before she owns them. In the rules her classes are Duelist and Blademaster; in the art she is neither. She is a bespoke lord.

## Unpromoted: the hidden heir, a field lord

Raised practically, not yet royal, but visibly special. Keywords: hidden heir, field-bred nobility, practical elegance, youthful resolve, a mobile sword lord.

- **Silhouette:** recognisable filled in black at 22×28, through one or two iconic traits: a short **asymmetrical mantle** over one shoulder (it moves in walk and attack), a strong **hair shape** with a ribbon or clasp, an elegant straight sword.
- **Posture:** upright and composed, youthful and alert. Not crouched, not hunched.
- **Hair:** her signature, the first thing you recognise. Its colour must match Seraphine's, since they are twins.
- **Clothes:** a fitted tunic with a noble trim, light armour at shoulder or forearm, travel boots, a practical belt with a snare-cord or pouch.
- **Nobility as quality, not ornament:** the mantle's clasp, the straight back, the well-kept blade.
- **Animation:** quick, precise, youthful. The idle has a little restlessness in the hair or mantle.

## Promoted: the heir commander

The same person, matured: she has accepted command. This must not read as "version 2 with extra trim". Keywords: ascended heir, battlefield commander, restrained regalia, elegant command presence.

- **Broader silhouette:** a full commander's mantle (now the company's colour, hemmed gold), structured shoulders or a gorget, a slightly longer and finer sword.
- **The same face and hair shape;** the costume becomes more formal while staying fit for the field. Restrained heraldry, a touch of gold for rank.
- **Animation:** composed, efficient, decisive. The idle stands still with confidence where the base form fidgets.
- A princess who chose the road.

## What she is not

Not a generic duelist, mercenary, thief or rogue; not a samurai or blademaster; not a heavily armoured knight or generic paladin; not a cute civilian adventurer; not a fantasy princess in a dress; not oversexualised.

## Colours

- Stands apart from the sage, brown, stone and purple of the maps.
- Muted field colours plus **one warm accent that is hers alone**.
- Not the generic company blue, or not only (the promoted mantle may take the company's colour, with her accent kept).
- Reference: Lyn (agility, hair, stance), Eirika (elegance, colours), Hector (weight). Each says who they are standing still. Someone should want to draw fan art of her.

## Process (art department workflow)

1. **Concept sheet first:** one page, unpromoted and promoted side by side, solving only silhouette, costume, palette and identity. The director approves it before any frames.
2. **Sprite sheets second:** one per form, in the format below, matching the approved concept.

## The sheet (what the game can take in)

- **Format:** the same as the Duelist sheet the director supplied (`experiments/art/provided/class-design-duelist-anim.png`): one figure, **facing right**, feet on a shared baseline, rows for **idle, walk, attack, hurt and death**. The game draws no front or back views; turnarounds may sit on the concept sheet but are not needed on the sprite sheets.
- **Scale:** 28-row humans (DIRECTION.md): base form about 22×28, promoted form up to about 28×28 (the mantle). Draw it large if you like, but it must still read when reduced to that size: flat colour areas, few tones, no soft gradients or painterly texture, which turn to noise in conversion.
- **Background:** flat or transparent, with nothing overlapping the figure.
- **Conversion:** I convert it faithfully with ingest.py, with no redesign, then wire it in for battle and walking. The temporary Duelist and Blademaster mapping in sprites.js comes out.

## Prompts for the image model

**Stage 1, concept sheet**

> A clean professional character-design reference sheet for Wren, the protagonist lord of a Fire Emblem-style tactics game, in restrained 16-bit pixel art. Show her two forms side by side, the same young woman in both. Left, unpromoted, the hidden heir raised in the wilderness: upright and alert, a short asymmetrical mantle over one shoulder, a distinctive hairstyle with a ribbon or clasp, a fitted tunic with noble trim, light shoulder or forearm armour, travel boots, a belt with a pouch, an elegant straight sword; practical elegance with nobility shown through quality, not ornament. Right, promoted, the heir commander: the same face and hair shape, a broader and more authoritative silhouette, a full commander's mantle hemmed in gold, structured shoulders, restrained heraldry, a longer finer sword, calm and decisive. Muted field colours with one warm accent colour unique to her. Include a silhouette of each form filled in black, and a small palette block. She must not look like a generic anime adventurer, rogue, mercenary, samurai, armoured knight or princess in a dress.

**Stage 2, sprite sheet (once a concept is approved; one per form, attach the approved concept)**

> A pixel-art battle sprite sheet of [unpromoted / promoted] Wren exactly as in the attached concept, in the same layout as the attached Duelist animation sheet: one figure facing right, feet on a shared baseline, in rows of idle, walk, attack, hurt and death frames, on a flat background with no overlaps. Flat colour areas and few tones, readable when reduced to 22×28 pixels [promoted: 28×28]. Her [unpromoted: attack is quick and precise, her idle a little restless in the hair and mantle / promoted: attack is clean and decisive, her idle still and confident].
