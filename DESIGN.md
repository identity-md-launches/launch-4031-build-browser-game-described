# Ricochet Foundry: design

## Overview

A one-screen arcade game for keyboard and mouse, touch and controller. The smith stands on a round casting
floor with four moulds around him. An ingot falls near him, a ring in its own shape closes on the floor under it, and
the player faces the mould of its colour and swings as the ring closes. The hall is dark brick and iron;
only the metal, the moulds and the melt are bright, so the brightest things are always the ones that matter.

The kit (`src/platform`, read-only) owns the title, pause, settings, controls and end screens and the
read-outs. The game owns everything in `src/game`:

| File | What it holds |
| --- | --- |
| `index.ts` | `gameDefinition`; joins the parts, title demonstration, end of a run |
| `rules.ts` | `Run`: waves, swing, flight, score, speed. No drawing, no sound |
| `aim.ts` | `Aim`: move or look to a direction and a mould |
| `metals.ts` | `METALS`: colour, shape, place and pitch of each metal |
| `foundry.ts`, `smith.ts`, `ingots.ts`, `sparks.ts` | the hall, the player, the metal, sparks and embers |
| `textures.ts` | every painted texture and the reflections |
| `view.ts` | `View`: fixed camera, fit to the view, haze, bloom |
| `overlay.ts` | `Overlay`: what is drawn on the HUD canvas |
| `audio.ts` | `createSound`: furnace bed, trip hammer, effects |

## Rules and tuning

- Speed factor `heat = 1 + seconds / 60`, without a limit. Fall speed is 3.7 x heat; the pauses between ingots and waves shrink with it.
  Progress is `1 - 1 / heat`. Pairs start at 14 s, threes at 40 s.
- Points: 10 rough, 15 clean (within 0.13 s), 25 perfect (within 0.06 s), 10 more each when two of one colour are struck together,
  times the chain: one step for every 4 pours in a row, up to x8. An ingot on the floor resets the chain.
- A missed ingot, or one sent to the wrong mould, stays on the floor. The third ends the run. There is no win.

## Colors

Screens: `theme` in `index.ts`, accent `#ff9d3f`, ink `#f6ece1`, surface `#140d0a`. The kit's cards keep their own light palette.

| Metal | Text on the canvas (`css`) | Shape | Mould |
| --- | --- | --- | --- |
| Copper | `#ff9a4a` | disc | up |
| Cobalt | `#74b4ff` | square | right |
| Jade | `#6bea8c` | triangle | down |
| Rose | `#ff7fb4` | cross | left |

The light each metal gives is its linear `r`, `g`, `b` in `METALS`. A metal colour is used only for that metal. Red
(`#ff5b3d`) means an ingot on the floor. Canvas text is `#f6ece1` or a metal colour, outlined in `rgba(12, 8, 6, 0.85)`.

## Typography

The kit's cards use its embedded Rubik; the read-outs use the system sans. The game's canvas uses
`ui-sans-serif, system-ui, sans-serif`: 700 13px for the floor count, 800 18px for points, 800 20px for a perfect.

## Layout

The camera is fixed, 58 degrees above the floor. `View.stand` measures the moulds in screen pixels and moves the camera as close as it can
while they fit `kit.hud.layout().free`, 8px in. No kit size is copied.

- Wide: between the top row and the notice line.
- Upright phone: full width, above the swing button.
- Phone on its side: above the notice, or between the notice and the buttons, whichever gives the larger picture.
- Title and end screens: beside the card, or above it on an upright phone.

The floor count sits under the objective. Everything on the canvas is clipped to the free area.

## Elevation & Depth

One shadow-casting light from nearly overhead, so a falling ingot's shadow lands near its ring. The floor is slightly
clear and hot metal is drawn a second time below it, which is the reflection. Haze starts behind the platform. Bloom is skipped at low quality.

## Shapes

Disc, square, triangle and cross (`outline` in `metals.ts`) are used for the ingot, its closing ring, the mould's
rim and the outline around the mould. The hall is round: rings, bolts and plates.

## Components

- **Closing ring** (`ingots.ts`): the outer band meets the size of the inner one when the ingot is at shield height.
- **Mould** (`foundry.ts`): its rim brightens and its lane lights when faced, its pool flares on a pour, it knocks on a wrong ingot.
- **Floor count** (`Overlay`): three places, filled red.
- **Points** (`Overlay.rise`): rise from the mould for 0.95 s; they stay still with reduced motion.

## Do's and Don'ts

- Add a metal in `METALS` with its own outline; never tell two apart by colour alone. A fifth also needs `Aim` changed, which assumes quarter turns.
- Tune speed and timing in `rules.ts` only.
- Place anything new on the canvas from `layout().free`.
- Keep camera shake behind `kit.reducedMotion` (`View.knock`).

## Validation

Run on 2026-12-29 against the built `dist/`.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passes, no findings |
| `npx tsc --noEmit` | no errors |
| Keyboard, mouse drag, touch, simulated controller, in headless Chromium | each poured 17 or 18 ingots in 25 s, scored about 1,200, failed when left alone, reached the end screen, restarted at 0 and kept the best score; no console errors |
| Player who does nothing | run lost at about 6.5 s, end screen a second later |
| Player who sends every ingot to the wrong mould | run lost in 8 to 10 s |
| 200 simulated runs per skill level (`rules.ts` alone) | median run: novice 23 s, average 45 s, good 77 s, expert 110 s. 50 near-perfect players all failed, the last at 263 s. Progress never fell |
| Low quality, reduced motion, 320 wide, then turned to 667 x 375 during a run; pause and resume | no errors, no overflow, score kept |
| Title and end screens at 320, 390 and 1440 wide | no sideways scroll; Play on the first screen; every button 44px tall; at most 5 text sizes; lowest text contrast 4.66:1 against the card |
| Sound | output running and never silent over 9 s of play |

### Better Interface review

| Domain | Finding and fix |
| --- | --- |
| Accessibility | Colour was the only cue in the first sketch: every metal has its own shape. Two keys held together no longer flip between moulds (`src/game/aim.ts:57`). |
| Layout | The title card hid the game: the picture now stands beside or above it (`src/game/view.ts:86`). The floor count showed through the end card: it is wiped (`src/game/index.ts:139`). |
| Writing | One verb for the action (swing) and one name for each thing, on every screen. No finding left. |
| Typography | Canvas text kept to three sizes, 13px or more. No finding left. |
| Colors | Lamps bleached the ingots white: their own surface is now dark under the glow (`src/game/ingots.ts:92`). The melt outshone the moulds: it has a dark crust (`src/game/foundry.ts:32`). |
| UI | An ingot froze in the air on the end screen: it burns out (`src/game/rules.ts:217`). A chain label covered the smith: removed, the counter shows it (`src/game/index.ts:104`). |

### Limitations

- The frame rate was not measured: the browser here draws WebGL in software. No real phone, controller or captured mouse was used; those inputs were simulated events.
- The review probe (`taste.mjs`) did not finish: its first screenshot timed out on software WebGL, so none of its sixteen checks has a result. The measurements above come from a separate script.
- `index.html` is the publisher's file and was not edited. It has no favicon, description, `og:title` or `og:image`, and its title is "Game" until the kit sets the game's name on load.
- Letters in the kit's own read-outs are capitals with wide spacing, which the guide advises against; they are the publisher's.

To install, preview and rebuild, see `README.md`.
