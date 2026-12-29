# Ricochet Foundry: design

## Overview

A one-screen arcade game for keyboard and mouse, touch and controller. The smith stands on a round casting
floor with four moulds around him. An ingot falls near him, a ring in its own shape closes on the floor under it, and
the player faces the mould of its colour and swings as the ring closes, or risks a ricochet for far more. Slag punishes
a careless swing. The hall is dark brick and iron;
only the metal, the moulds and the melt are bright, so the brightest things are always the ones that matter.

The kit (`src/platform`, read-only) owns the title, pause, settings, controls and end screens and the
read-outs. The game owns everything in `src/game`:

| File | What it holds |
| --- | --- |
| `index.ts` | `gameDefinition`; joins the parts, title demonstration, end of a run |
| `rules.ts` | `Run`: waves, swing, flight, score, speed, and `SHIFTS`, the three levels. No drawing, no sound |
| `aim.ts` | `Aim`: move or look to a direction and a mould |
| `metals.ts` | `METALS`: colour, shape, place and pitch of each metal; `SLAG` and its shapes |
| `foundry.ts`, `smith.ts`, `ingots.ts`, `sparks.ts` | the hall, the player, the metal, sparks and embers |
| `shock.ts` | `Shocks`: rings of light that run out from a hit |
| `textures.ts` | every painted texture and the reflections |
| `view.ts` | `View`: fixed camera, fit to the view, haze, bloom |
| `overlay.ts` | `Overlay`: what is drawn on the HUD canvas |
| `audio.ts` | `createSound`: furnace bed, trip hammer, effects |

## Rules and tuning

**The loop.** Face the mould of the ingot's colour, swing as its ring closes.

- **Speed** goes up a step every 12 s and never stops: `heat = start + step x rise`. Fall speed is 3.35 x heat, and the
  pauses between ingots and waves shrink with it. Each step has a hooter, a flare and a message, and the read-out shows it.
  Progress is `1 - 1 / (1 + seconds / 60)`.
- **Steps on Easy:** single ingots, then pairs (12 s), slag (24 s), threes (36 s), then speed alone.
- **Swing** (primary): 10 points rough, 15 clean (within 0.13 s), 25 perfect (within 0.06 s), 10 more each when two of one colour
  are struck together.
- **Ricochet** (secondary), the risk: 75 points and two links of the chain, but only within 0.095 s of the ring closing. A miss puts
  the shield out of use for 0.5 s, long enough to lose the ingot. A hit goes across the hall, off the far rim and home.
- **Slag**, the second target: grey, falls at 0.72 of the speed, fits no mould. Left alone it crumbles and costs nothing.
  A swing that meets it loses the chain and jams the shield for 0.45 s. A ricochet smashes it for 40. It comes 0.33 s
  before or after an ingot in the same direction, or at the same moment behind the smith, so a clean way through always exists.
- **Chain:** one step for every 4 in a row, up to x8. A spill or slag resets it.
- **Streak bonus:** 16 in a row takes one ingot off the floor, or pays 200 x chain when the floor is clear.
- A missed ingot, or one sent to the wrong mould, stays on the floor. Three at once end the run. There is no win.

| Level | Starts at | Each step | Pairs, slag, threes from step | Points |
| --- | --- | --- | --- | --- |
| Easy | 1.0x | +0.10 | 1, 2, 3 | x1 |
| Hard | 1.25x | +0.12 | 0, 1, 2 | x1.5 |
| Max | 1.5x | +0.15 | 0, 0, 1 | x2 |

One best score covers all three levels, as on the kit's own end screen; the points factor makes them comparable.
It is written with `kit.store` when a run ends.

## Colors

Screens: `theme` in `index.ts`, accent `#ff9d3f`, ink `#f6ece1`, surface `#140d0a`. The kit's cards keep their own light palette.

| Metal | Text on the canvas (`css`) | Shape | Mould |
| --- | --- | --- | --- |
| Copper | `#ff9a4a` | disc | up |
| Cobalt | `#74b4ff` | square | right |
| Jade | `#6bea8c` | triangle | down |
| Rose | `#ff7fb4` | cross | left |

Slag is `#d5d2da` in text and has a ring broken into eight, where every metal's is whole.

The light each metal gives is its linear `r`, `g`, `b` in `METALS`. A metal colour is used only for that metal. Red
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

One shadow-casting light from nearly overhead, so a falling ingot's shadow lands near its ring. The floor is slightly
clear and hot metal is drawn a second time below it, which is the reflection. Haze starts behind the platform. Bloom is skipped at low quality.

## Shapes

Disc, square, triangle and cross (`outline` in `metals.ts`) are used for the ingot, its closing ring, the mould's
rim and the outline around the mould. The hall is round: rings, bolts and plates.

## Components

- **Closing ring** (`ingots.ts`): the outer band meets the size of the inner one when the ingot is at shield height.
- **Slag mark** (`brokenBand`): the same closing ring in eight pieces, ash grey.
- **Shock ring** (`Shocks.go`): a hit, a pour, a spill, a speed step or a new best. Rings wider than 2.2 are left out with reduced motion.
- **Shield** (`smith.ts`): a warm sweep for a swing, a full turn in cold white for a ricochet; it hangs while it is out of use.
- **Read-outs** (kit): objective with the score to beat; Score, Best, Chain, Speed; the Streak bonus meter; one short notice at a time.
- **Mould** (`foundry.ts`): its rim brightens and its lane lights when faced, its pool flares on a pour, it knocks on a wrong ingot.
- **Floor count** (`Overlay`): three places, filled red.
- **Points** (`Overlay.rise`): rise from the mould for 0.95 s; they stay still with reduced motion.

## Do's and Don'ts

- Add a metal in `METALS` with its own outline; never tell two apart by colour alone. A fifth also needs `Aim` changed, which assumes quarter turns.
- Tune speed and timing in `rules.ts` only.
- Place anything new on the canvas from `layout().free`.
- Keep level names to about four letters: three of them must fit a 320 wide card.
- Keep camera shake behind `kit.reducedMotion` (`View.knock`).

## Validation

Run on 2026-12-30. "Real export" is the built `dist/`. "Test build" is the same source built with a switch that skips
drawing between pictures, because WebGL here is drawn in software at a few frames a second.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passes, no findings, 14 files |
| `npx tsc --noEmit` | no errors |
| Real export, 240 x 160, low quality | run played and ended, Play again started at 0 with the best kept beside the score, sound running, no console errors, no missing files |
| Keyboard, in the test build | a scripted player poured ingots by swing and ricochet; the run ended when it stopped; Play again answered a key 15 ms after the click; the best was kept and beating it was announced |
| Mouse, touch stick and buttons, simulated controller (test build) | each turns the smith; both actions act |
| Levels (test build, 320 wide, reduced motion) | speeds start at 1.0, 1.25 and 1.5; left alone, the runs end after about 8, 6 and 6 s; no overflow |
| Slag and streak (test build) | sixteen in a row cleared an ingot, then paid a bonus on a clear floor; a ricochet smashed slag; a swing into slag cost the chain and no ingot |
| Pause and resume; phone turned sideways during a run (test build) | run held and carried on; no errors |
| Pictures at 390 x 844, 844 x 390 and 1280 x 720, end screen at 320 x 568 | looked at: nothing overlaps or runs off |

Simulated players on `rules.ts` alone, 300 runs each, seconds as 10th percentile / median / 90th. They differ in timing error, time to
decide, wrong colours and swings at slag. These are models, not people.

| Player | Easy | Hard | Max |
| --- | --- | --- | --- |
| New | 15 / 29 / 44 | 6 / 12 / 21 | 6 / 10 / 15 |
| Average | 35 / 75 / 107 | 17 / 42 / 69 | 10 / 20 / 39 |
| Good | 129 / 174 / 208 | 82 / 127 / 155 | 53 / 88 / 110 |
| Good, ricochets whenever there is room | 22 / 99 / 170 | 25 / 77 / 140 | 18 / 56 / 103 |

A good player's median run on Easy ends at 2.4x with the speed still rising. The title screen's faultless player always failed too, at about 11 minutes.

### Review probe

`taste.mjs` on the test build with the 3D picture left undrawn (the page around it is the same): 14 of 16 checks pass at 320, 390 and 1440 wide. The two that fail
are in the publisher's files: `share` (no favicon, description, `og:title` or `og:image` in `index.html`) and `chrome` (the kit's card has a border and a shadow).

### Better Interface review

| Domain | Finding and fix |
| --- | --- |
| Accessibility | Slag differs from metal by more than its grey: a broken ring and a tumbling lump (`src/game/metals.ts`, `brokenBand`). Wide light rings, flares and the ricochet's spin are off with reduced motion (`shock.ts`, `foundry.ts`, `smith.ts`). |
| Layout | Longer level names ran 20px past the card at 320 wide: shortened (`src/game/rules.ts:52`). The taller card hid the jade mould at 390: the picture stands higher (`src/game/view.ts:86`). |
| Writing | "Floor clear" on the meter read as a state: it is now "Streak bonus". A missed ricochet says why, "Off the ring" (`src/game/index.ts:134`). |
| Typography | The canvas keeps its three sizes. No finding left. |
| Colors | Pale slag looked like hot metal: darkened (`src/game/ingots.ts`). |
| UI | A miss had no answer: the shield scrapes, and hangs after a missed ricochet. No finding left. |

### Limitations

- The frame rate was not measured on a real graphics card. No person, real phone or real controller has played this version.
- `index.html` is the publisher's file and was not edited, so a shared link has no picture or description, and its title is "Game" until the kit sets the name on load.
- Letters in the kit's own read-outs are capitals with wide spacing, which the guide advises against; they are the publisher's.
- Without a host page the kit keeps the best score until the page is reloaded; the host page stores it for longer. The save message was not tested against a real host.
- The kit misses a touch shorter than one frame; the touch check held each button for 120 ms.

To install and rebuild, see `README.md`. `npx vite preview` serves the built `dist/`.
