# Ricochet Foundry: design

## Overview

A one-screen arcade game for keyboard and mouse, touch and controller. The smith stands on a round casting
floor with four moulds around him. An ingot falls near him, a ring in its own shape closes on the floor under it, and
the player faces the mould of its colour and swings as the ring closes, or risks a ricochet for far more. Slag punishes
a careless swing. The hall is dark flagstone, brick and iron, lit by its own fires and one lamp over the casting floor;
only the metal, the moulds and the melt are bright, so the brightest things are always the ones that matter.

The kit (`src/platform`, read-only) owns the title, pause, settings, controls and end screens and the
read-outs. The game owns everything in `src/game`:

| File | What it holds |
| --- | --- |
| `index.ts` | `gameDefinition`; joins the parts, title demonstration, end of a run |
| `rules.ts` | `Run`: waves, swing, flight, score, speed, and `SHIFTS`, the three levels. No drawing, no sound |
| `aim.ts` | `Aim`: move or look to a direction and a mould |
| `metals.ts` | `METALS`: colour, shape, place and pitch of each metal; `SLAG` and its shapes |
| `foundry.ts`, `smith.ts`, `ingots.ts`, `sparks.ts` | the hall and its lights, the player, the metal, sparks and embers |
| `machines.ts` | the two trip hammers that keep the music's beat, and the cart of billets |
| `smoke.ts` | `Smoke`: haze from the melt, steam from a pour or a spill |
| `batch.ts` | `Batch`: joins what never moves into one mesh for each material |
| `shock.ts` | `Shocks`: rings of light that run out from a hit |
| `textures.ts` | every painted texture and the reflections |
| `view.ts` | `View`: fixed camera, fit to the view, haze, bloom, darker edges |
| `overlay.ts` | `Overlay`: what is drawn on the HUD canvas |
| `audio.ts` | `createSound`: furnace bed, the music in layers, effects heard from their side of the hall |

## Rules and tuning

**The loop.** Face the mould of the ingot's colour, swing as its ring closes.

- **Speed** goes up a step every 12 s and never stops: `heat = start + step x rise`. Fall speed is 3.35 x heat, and the
  pauses between ingots and waves shrink with it. Each step has a hooter, a flare and a message, and the read-out shows it.
  Progress is `1 - 1 / (1 + seconds / 60)`.
- **Steps on Easy:** single ingots, then pairs (12 s), slag (24 s), threes (36 s), then speed alone.
- **Swing** (primary): 10 points rough, 15 clean (within 0.13 s), 25 perfect (within 0.06 s), 10 more each when two of one colour
  are struck together.
- **Ricochet** (secondary), the risk: 75 points and two links of the chain, but only within 0.095 s of the ring closing. That window
  shrinks with the speed to the power 0.2 (0.083 s at 2x), so the bold move stays the harder one. A miss puts
  the shield out of use for 0.5 s, long enough to lose the ingot. A hit goes across the hall, off the far rim and home.
- **Slag**, the second target: grey, falls at 0.72 of the speed, fits no mould. Left alone it crumbles and costs nothing.
  A swing that meets it loses the chain and jams the shield for 0.45 s. A ricochet in its window smashes it for 40; one that misses the window
  with slag within 0.13 s of the shield jams as a swing does. It comes 0.33 s
  before or after an ingot in the same direction, or at the same moment behind the smith, so a clean way through always exists.
- **Chain:** one step for every 4 in a row, up to x8. A spill or slag resets it.
- **Streak bonus:** 16 in a row takes one ingot off the floor, or pays 200 x chain when the floor is clear.
- A missed ingot, or one sent to the wrong mould, stays on the floor. Three at once end the run. There is no win.

| Level | Starts at | Each step | Pairs, slag, threes from step | Points |
| --- | --- | --- | --- | --- |
| Easy | 1.0x | +0.10 | 1, 2, 3 | x1 |
| Hard | 1.25x | +0.12 | 0, 1, 2 | x1.5 |
| Max | 1.5x | +0.15 | 0, 0, 1 | x2 |

Each level keeps its own best score (`best-easy`, `best-hard`, `best-max`), since each pays differently. It is the score to beat during play and the
`Best on ...` line of the end card, and is written with `kit.store` when a run ends, is restarted or is left for the title (`bank` in `index.ts`).
The large "Best" on the end card is the kit's own: the highest of all levels, from finished runs only.

## Colors

Screens: `theme` in `index.ts`, accent `#ff9d3f`, ink `#f6ece1`, surface `#140d0a`. The kit's cards keep their own light palette.

| Metal | Text on the canvas (`css`) | Shape | Mould |
| --- | --- | --- | --- |
| Copper | `#ff9a4a` | disc | up |
| Cobalt | `#74b4ff` | square | right |
| Jade | `#6bea8c` | triangle | down |
| Rose | `#ff7fb4` | cross | left |

Slag is `#d5d2da` in text and has a ring broken into eight, where every metal's is whole.

The light each metal gives is its linear `r`, `g`, `b` in `METALS`, held down by `vivid` so that green does not bleach. A metal colour is used only for that metal. Red
(`#ff5b3d`) means an ingot on the floor, `#ff9a86` a lost chain, `#ffe7b0` the streak bonus. Canvas text is `#f6ece1`, one of those or a metal colour, outlined in `rgba(12, 8, 6, 0.85)`.

## Typography

The kit's cards use its embedded Rubik; the read-outs use the system sans. The game's canvas uses
`ui-sans-serif, system-ui, sans-serif`: 700 13px for the floor count, 800 18px for points, 800 20px for a perfect, a ricochet, slag or a bonus.

## Layout

The camera is fixed, 58 degrees above the floor. `View.stand` measures the moulds in screen pixels and moves the camera as close as it can
while they fit `kit.hud.layout().free`, 8px in. No kit size is copied.

- Wide: between the top row and the notice line.
- Upright phone: full width, above the swing button.
- Phone on its side: above the notice, or between the notice and the buttons, whichever gives the larger picture.
- Title and end screens: beside the card, or above it on an upright phone (the top 21.5% of the view).

The floor count sits under the objective. Everything on the canvas is clipped to the free area.

## Elevation & Depth

- **Light** (`foundry.ts`): one shadow-casting lamp nearly overhead, as bright at the roof as at the floor, so a falling ingot's shadow lands
  near its ring and its colour holds all the way down. A cold sky and a cold window fill the shadows. The furnaces, a pour and the three lowest ingots add their own light.
- **Shadow on the ground:** everything that stands also has a soft dark patch under it, which is what remains at low quality, where the kit turns shadows off.
- **Reflection:** the floor is slightly clear and hot metal is drawn a second time below it, fading out by 3.4 above the floor. Every lit surface reflects `hallReflections`.
- **Air:** haze starts behind the platform; smoke and embers rise from the melt; daylight falls through turning roof fans.
- **After the picture** (`view.ts`): drawn at the drawing buffer's own size, and given back to the graphics card when the quality changes; bloom, then corners and the top edge darkened so the read-outs stand clear of the fires. All of it is skipped at low quality.

## Materials

Every lit surface has its own roughness and a painted colour or heat texture with relief. The sheets are painted once in `textures.ts`.

| Sheet | Used on |
| --- | --- |
| `floorSurface` | the casting floor: plates of differing tone, bolts, worn lips, scorched rim, painted lanes |
| `flagSurface`, `brickSurface` | the hall floor; the furnaces |
| `plateSurface` | iron, steel, brass, cloth and leather, by colour, metalness and roughness |
| `hotTexture` | ingots, mould rims and pools, billets: bright middle, dull skin, flakes of scale |
| `crustTexture` | the flowing melt, and the cracks in slag |
| `fireTexture`, `fanTexture`, `puffTexture`, `glowTexture` | furnace mouths, daylight, smoke, glows |

## Sound

All of it is oscillators and noise, through one limiter into `kit.audio.out`.

- **Bed:** a furnace roar that breathes, and a low drone. Both open up as the speed rises, and stay under the menus.
- **Music:** sixteen steps to a bar, four bars, in D. 96 beats a minute at 1.0x, up to 172. Hammer, bass and clack from the start; a tune from
  step 1; hiss from 2; the tune in sixteenths from 3; a doubled hammer from 4; a high voice from 5. With two on the floor the bass warns.
- **Effects:** a clang in each metal's own pitch; a whistle as each ingot falls; a pour that climbs with the chain. They come from the side they happen on, and heavy ones push the music down.

## Shapes

Disc, square, triangle and cross (`outline` in `metals.ts`) are used for the ingot, its closing ring, the mould's
rim and the outline around the mould. The hall is round: rings, bolts and plates.

## Components

- **Closing ring** (`ingots.ts`): the outer band meets the size of the inner one when the ingot is at shield height. The inner mark is a thin line that
  turns thick and full for exactly as long as a ricochet connects (`onRing` in `rules.ts`, which the rules ask too), then almost goes out.
- **Slag mark** (`brokenBand`): the same closing ring in eight pieces, ash grey.
- **Shock ring** (`Shocks.go`): a hit, a pour, a spill, a speed step or a new best. Rings wider than 2.2 are left out with reduced motion.
- **Smith** (`smith.ts`): breathes, steps round as he turns, leans into a hit, slumps when the run is lost.
- **Shield** (`smith.ts`): bright steel that holds a hit's colour for a moment; a warm sweep for a swing, a full turn in cold white for a ricochet; it hangs while it is out of use.
- **Read-outs** (kit): objective with the score to beat; Score, Best, Chain, Speed; the Streak bonus meter; one short notice at a time.
- **Mould** (`foundry.ts`): its rim brightens and its lane lights when faced, its pool flares, steams and rises on a pour and sinks as it cools, it knocks on a wrong ingot.
- **Floor count** (`Overlay`): three places, filled red.
- **Points** (`Overlay.rise`): rise from the mould for 0.95 s; they stay still with reduced motion. Ingots that reach a mould together share one line
  ("Double +175"), and a new line takes the place of the last at the same spot.

## Do's and Don'ts

- Add a metal in `METALS` with its own outline; never tell two apart by colour alone. A fifth also needs `Aim` changed, which assumes quarter turns.
- Tune speed and timing in `rules.ts` only.
- Place anything new on the canvas from `layout().free`.
- Keep level names to about four letters: three of them must fit a 320 wide card.
- Add still scenery through `Batch`, with a `ground` patch under it. Keep smoke and props off the casting floor.
- Keep camera shake behind `kit.reducedMotion` (`View.knock`). The cart and the flywheels stand still with it too; what is timed for play goes on.

## Validation

Run on 2026-12-29, and again on 2026-12-30 for the rows that say "revision", in headless Chromium with software WebGL. "Real export" is the delivered `dist/`. "Test build" is the same source with the run
exposed to the test, so that a script can play it. Both ran on a clock the test steps, with drawing skipped between pictures, except where it says natural.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite), revision | passes, no findings, 17 files |
| `npx tsc --noEmit`, revision | no errors |
| Targets of the bloom, revision, screen ratio 2 | same as the drawing buffer: 780 x 1688, 1688 x 780 and 1686 x 948 (they were 1560 x 3376, 3376 x 1560 and 2221 x 1249), also after a resize |
| Quality High, Low, Medium, High, revision | each change frees both composer targets and all 11 of the bloom; 19 textures held at low, 32 at high (it was 54) |
| Four inputs, revision (test build, 1280 x 720; touch at 390 x 844) | keyboard, mouse, touch and simulated controller each poured 50 to 56 ingots in 68 s with 12 to 20 ricochets, lost when they let go, and played again with their score to beat |
| Real export, touch, 390 x 844 and 844 x 390, low quality, revision | run, pause, restart, lost; no request beyond the export; the one console message is three's note that `PCFSoftShadowMap`, which the kit asks for, is gone |
| Ricochet window against its mark, revision, every 20 ms from -140 to 140 | the mark is lit only inside the window. Early, a press about 40 ms before it lights still connects; late, one on its last frame may miss |
| Pairs, revision, 390 x 844, 58 s of the same drops | one line for each pair, "Double +175" for 70 and 105 |
| Best score, revision | kept after a restart from pause; Max starts without the best of Easy |
| Reduced motion, revision | the cart and its wheels move 0 in five seconds (5.4 without it) |
| Notices about slag, revision | at the three sizes the notice stays inside the room the kit keeps for it |
| Real export, 390 x 844, touch, reduced motion, Hard | run, pause, quality changed to low, medium and high while paused, turned sideways, resumed, lost; no console message, no missing file, no request beyond the export |
| Real export, 844 x 390, low quality, natural clock | run played out and ended; nothing left on the canvas behind the end card |
| Keyboard, mouse, touch, simulated controller (test build) | each scripted player poured 50 to 53 ingots in 70 s with ricochets and slag smashed or let fall, lost when it let go, and played again |
| Sound, natural clock (test build) | never silent: level 0.07 at the start, 0.08 at step 3, 0.09 at step 8, 0.04 on the end screen; highest peak 0.57 of full scale |
| Scene | 85,000 to 92,000 triangles and 180 to 200 draws a frame with shadows and bloom; 48,000 and 115 at low quality |
| Script per frame, real export, drawing stubbed | 0.4 ms |
| Pictures: title, play and end at 1280 x 720, 390 x 844 and 844 x 390; play at low quality | looked at: nothing overlaps the kit's pieces or is cut off |
| Contrast of canvas text and marks against their outline colour | computed: 6.5 to 1 (floor count) up to 17.1 to 1 |

Simulated players on `rules.ts` alone, from stage 2 (its rules and tuning are unchanged in stage 3), 300 runs each, seconds as 10th percentile / median / 90th. They differ in timing error, time to
decide, wrong colours and swings at slag. These are models, not people.

| Player | Easy | Hard | Max |
| --- | --- | --- | --- |
| New | 15 / 29 / 44 | 6 / 12 / 21 | 6 / 10 / 15 |
| Average | 35 / 75 / 107 | 17 / 42 / 69 | 10 / 20 / 39 |
| Good | 129 / 174 / 208 | 82 / 127 / 155 | 53 / 88 / 110 |
| Good, ricochets whenever there is room | 22 / 99 / 170 | 25 / 77 / 140 | 18 / 56 / 103 |

The last row is from before the revision. A second model, 150 runs each on the revised rules, compares the moves for a player who picks the right mould and errs only in
timing. Median seconds, and points in thousands:

| Timing error (standard deviation) | Level | Swings only | Half and half | Ricochets only | Ricochets only, before |
| --- | --- | --- | --- | --- | --- |
| 0.03 s | Easy | 389, 203 | 325, 294 | 286, 357 | 347, 495 |
| 0.03 s | Max | 234, 261 | 195, 383 | 169, 475 | 209, 670 |
| 0.045 s | Easy | 220, 62 | 139, 59 | 105, 51 | 127, 83 |
| 0.045 s | Max | 132, 80 | 83, 77 | 55, 62 | 106, 184 |
| 0.06 s | Easy | 135, 26 | 74, 13 | 50, 9 | 53, 11 |
| 0.06 s | Max | 64, 19 | 38, 16 | 23, 9 | 30, 20 |

So ricochets alone pay best only for a very exact player, who gives up about a quarter of the run for it.

A good player's median run on Easy ends at 2.4x with the speed still rising. The title screen's faultless player always failed too, at about 11 minutes.

### Review probe

`taste.mjs` on the real export at 320, 390 and 1440 wide: 14 of 16 checks pass. The two that fail are in the publisher's files: `share` (no favicon,
description, `og:title` or `og:image` in `index.html`) and `chrome` (the kit's card has a border and a shadow).

### Better Interface review

The core principles of the six domains were read and applied to what the game draws and says. The kit's own cards, buttons and read-outs are the publisher's.

| Domain | Coverage, finding and fix |
| --- | --- |
| Accessibility | Checked: every action by keyboard, mouse, touch and controller; metal told by shape as well as colour; reduced motion turns off the cart and flywheels (revision, `src/game/machines.ts`), shake, flares, wide rings and the turning daylight (`src/game/foundry.ts`, `flare` and `fans`). Not performed: screen reader, native zoom. |
| Layout | Checked at the three sizes. The floor count and points stay inside `layout().free`. No finding. |
| Writing | Revision, medium: a notice forbade swinging at slag though a ricochet scores on it; it now names both answers (`src/game/index.ts`, `SLAG_HINT`). The briefing named the ricochet before a player had swung once; it now gives the situation, the move and how it ends (`src/game/index.ts`, `briefing`). The ricochet is explained in play. |
| Typography | Checked: three canvas sizes in one family. No finding. |
| Colors | Medium: jade and any ingot near the lamp bleached towards white; `vivid` (`src/game/metals.ts`) and a lamp without falloff (`src/game/foundry.ts`, `key`) keep the colour. Medium: fires stood behind the read-outs on a phone on its side; the top edge is darkened (`src/game/view.ts`, `LENS`). |
| UI | Revision, medium: the ring looked closed after the ricochet's window had passed; its inner mark now shows the window (`src/game/ingots.ts`, `onRing`). Medium: two awards printed over each other; joined (`src/game/index.ts`, `showAwards`). Medium: a mirrored ingot far below a high one read as a second ingot; the mirror fades with height (`src/game/ingots.ts`, `seen`). Low: the swing's light washed out the floor at low quality; dimmed (`src/game/smith.ts`, `fan`). |

### Limitations

- No graphics card was available, so 30 frames a second at 1280 by 720 on a laptop was not measured. Software drawing on this machine gave about 5 at high quality at
  1280 x 720, and 47 at 844 x 390 at low quality. The kit lowers the resolution when the rate stays low.
- No person, real phone or real controller has played this version, and no one has listened to it: the sound was measured, not heard.
- `index.html` is the publisher's file and was not edited, so a shared link has no picture or description, and its title is "Game" until the kit sets the name on load.
- Letters in the kit's own read-outs are capitals with wide spacing, which the guide advises against; they are the publisher's.
- Without a host page the kit keeps the best score until the page is reloaded; the host page stores it for longer. The save message was not tested against a real host.
- In software Chromium the floor count sometimes stayed behind the end card at 844 x 390 (about one run in ten, before and after the revision), though the
  game had wiped the canvas last. Wiping it again or giving it a new buffer changed nothing, and stepped runs always end empty. It looks like a fault of that browser under load; it was not checked on a real phone.
- The kit misses a touch shorter than one frame.

To install, preview and rebuild, see `README.md`.
