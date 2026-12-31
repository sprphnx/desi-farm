# DESI Farm — Anda Pakdo!

## Phase 1 game plan

**Status** — Ready for review. Artwork and implementation await approval.

A desi farmer stands between four hens with a woven bamboo basket. Each hen has its own ramp. Watch for the next egg, select the hen that laid it and keep the basket in position until the egg arrives. Every catch earns one point. The first cracked egg ends the run.

## Decisions to confirm at approval

The original plan and the radio buttons listed two sets of options in different orders. This draft uses the original meanings of 4C and 6C.

| Choice | Working assumption | Alternative from the form |
| --- | --- | --- |
| 4C · Screen layout | Support landscape and portrait, designing landscape first | Landscape only |
| 6C · Language | English controls with playful Hinglish messages | Hindi |

The plan assumes DESI Farm has no existing brand assets. Phase 1 will establish the visual identity for the suite.

## How a round works

1. **Start.** Select Play. The farmer starts in a neutral pose with no ramp selected. A brief prompt explains how to catch the first egg.
2. **Watch.** One of four hens stirs and clucks, then lays an egg. Each hen has an equal chance on every turn. Consecutive eggs can come from the same hen.
3. **Choose.** Tap or click the hen or its quadrant. The farmer turns and raises or lowers the basket to match that ramp. A highlight marks the selected hen.
4. **Correct.** Change the selection as often as needed before the egg reaches the end of the ramp. The last selection before arrival determines the outcome. The farmer's animation adds no input delay.
5. **Catch.** If the basket matches the ramp at arrival, the egg lands in it. Show +1, play a catch sound and update the score once. Clear the selection for the next egg.
6. **Miss.** If the wrong ramp is selected or no selection was made, the egg falls and cracks. Freeze the score, show the farmer's reaction and open the results screen.

Only one egg is active at a time. For example, if the upper-left hen lays an egg and the player taps lower right, they can still earn the point by tapping upper left before the egg reaches the ramp's edge.

## Playfield and controls

Two wooden ramps on each side slope inward toward the farmer. Their ends align with four distinct basket positions. Keep the entire egg path visible in every supported layout.

| Hen | Basket position | Keyboard |
| --- | --- | --- |
| Upper left | Left, raised | Q |
| Upper right | Right, raised | E |
| Lower left | Left, lowered | A |
| Lower right | Right, lowered | D |

- **Touch and mouse** — A single tap or click selects a position. No holding or dragging is required. Pause and sound controls sit outside the selection areas.
- **Keyboard** — Space starts or retries a run. Escape pauses or resumes. M toggles sound.
- **Pause** — Freeze the egg and all gameplay timers. Pause automatically when the browser tab loses visibility. Require an explicit resume so the player can get ready.
- **Portrait layout** — Move the score and controls above the playfield. Keep the same four spatial positions and adjust ramp lengths without changing travel time.

## Scoring and pace

Start each run at zero. The score is the number of eggs caught. Keep the best score on the current device across visits. A retry resets the score, basket and speed.

The proposed timing targets below measure travel from egg release to the ramp edge. Interpolate smoothly between targets and cap the speed at 100 points. Keep the warning cue brief and consistent. Tune these values after testing on touchscreens and keyboards.

| Eggs caught | Travel time |
| ---: | ---: |
| 0 | 2.50 s |
| 10 | 2.00 s |
| 20 | 1.60 s |
| 35 | 1.30 s |
| 50 | 1.00 s |
| 75 | 0.85 s |
| 100+ | 0.70 s |

## Screens and feedback

| Screen | Content and actions |
| --- | --- |
| Home | DESI Farm logo, Anda Pakdo! title, farmer and hens, best score, Play, How to Play and sound toggle |
| How to Play | Demonstrate a catch and a corrected selection. Explain that one cracked egg ends the run. |
| Gameplay | Four hens, ramps, farmer, basket, score, best score, pause and sound controls |
| Pause | Resume or return home. Confirm before abandoning a live run. |
| Game over | “Anda toot gaya!”, final score, best score, new record celebration when earned, Play Again and Home |

## Art and sound

Use expressive 2D cartoon illustrations and warm colours. Give the farmer a colourful pagdi, white kurta and dhoti, a prominent moustache and a woven basket. Draw an idle pose, four catching poses and reactions for success and failure.

Give the hens distinct silhouettes and feather colours. Frame the courtyard with a tiled roof, fields and trees. Keep background movement subtle and the egg easy to see against every ramp. Use movement and a visible selection marker so the game remains playable without sound or colour cues.

Pair the laying animation with a cluck, a catch with a soft basket sound and a miss with a crack. Add a short record celebration and light original folk-inspired background music. Remember the mute setting across visits.

## Proposed build sequence

| Milestone | Deliverable | Review check |
| --- | --- | --- |
| 1. Visual concept | DESI Farm wordmark, title treatment, character sketches and playfield mockups | Review readability and basket positions before producing final art |
| 2. Playable prototype | Browser game using Phaser 3, TypeScript and Vite with temporary graphics | Catch, correct and miss eggs using touch, mouse and keyboard |
| 3. Complete game loop | Random turns, speed progression, score storage, menus, pause and retry | Verify timing and state resets across repeated runs |
| 4. Art and audio | Illustrated scenery, character animation, sound and music | Check that every cue remains clear at maximum speed and with sound muted |
| 5. Release testing | Tested browser build and short setup instructions | Pass the checks below on desktop and mobile |

Keep branding, sound preferences and common controls separate from the egg-catching rules so future DESI Farm games can reuse them. The suite portal is outside Phase 1.

## Acceptance checklist

- [ ] All four hens can lay eggs, including consecutive turns from the same hen. Eggs never overlap.
- [ ] Each input selects the corresponding basket position. A correct last-moment change succeeds even while the farmer is animating.
- [ ] A catch adds exactly one point. Repeated taps cannot add extra points.
- [ ] A wrong or absent selection at arrival produces one cracked egg and ends the run. Late input cannot reverse a miss.
- [ ] Travel time decreases with score, stays equal across ramps and never drops below the agreed minimum.
- [ ] Pausing or hiding the tab preserves the egg's position and remaining travel time.
- [ ] Retry restores the initial pace and clears the previous selection. Best score and sound preference survive a reload.
- [ ] All supported layouts keep hens, ramps, basket and controls visible without scrolling. Resizing preserves the current run.
- [ ] A first-time player can learn the controls and complete a catch with sound muted.

## Deferred beyond Phase 1

Bonus eggs, simultaneous eggs, extra lives, unlockable outfits, additional environments, daily challenges, accounts, online leaderboards, shared currency and the DESI Farm portal remain outside this release.

## Approval

Confirm the two working assumptions above and approve the scope before artwork or development begins. The first deliverable after approval is the visual concept for review.
