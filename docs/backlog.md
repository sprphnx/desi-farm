# DESI Farm backlog

**Last reviewed 31 December 2026 · Current release 2.2 · All future work proposed**

The first feedback on *Anda Pakdo!* was “fun pastime.” Keep it easy to start a short round. Give players a reason to try again, share a score or return tomorrow.

## How to use this backlog

1. Pick a feature by ID. The order below is a recommendation and can change with player feedback.
2. Draft a plan with the player experience, rules, mockups or sound previews where useful, and test cases. Resolve the open decisions with the owner.
3. **Wait for explicit approval of that feature before implementation.** Approving this backlog does not approve individual features.
4. Track progress as Proposed → Planned → Approved → In progress → Tested → Released. Keep IDs stable when priorities change. Record the release and commit when shipped.

## Current game

[Play DESI Farm](https://sprphnx.github.io/desi-farm/) · [Project guide](../README.md) · [Original Phase 1 plan](plans/anda-pakdo-phase-1.md)

| Released | What players can do |
| --- | --- |
| 1.0 | Catch eggs from four hens using touch, mouse or keyboard. Correct a choice before arrival. One miss ends the run. Pause, mute and save a personal best locally. |
| 2.1 | Catch golden eggs for 5 points. After five regular eggs, each block of 20 has one randomly placed golden egg. See separate counts on the results screen. |
| 2.2 | Follow the teal ring as eggs overlap. The basket stays in position. Up to two eggs roll after 20 catches, three after 60 and four after 100. |

Preserve these rules as **Classic** when adding modes. Keep its existing personal best. Track scores separately whenever new rules change how points are earned.

## Suggested release order

Effort estimates are relative. Medium means a contained change to one game or the site. High means substantial new art, shared systems or an online service. Phase numbers are planning references, not deadlines.

| Phase | Feature | Player benefit | Effort | Priority |
| --- | --- | --- | --- | --- |
| 2.3 | [F01 Scorecards](#f01-scorecards) and [F02 Friend challenges](#f02-friend-challenges) | Turn a shared link into a friendly competition | Medium | Next |
| 2.4 | [F03 Survival and lives](#f03-survival-and-lives) | Recover from a mistake and play longer | Medium | Next |
| 2.5 | [F04 Special eggs](#f04-special-eggs) | Make players decide when to catch or avoid an egg | Medium | Next |
| 2.6 | [F05 Time Attack](#f05-time-attack) | Fit a complete game into one minute | Medium | Soon |
| 2.7 | [F06 Statistics and badges](#f06-statistics-and-badges) | Give progress across runs a purpose | Medium | Soon |
| 2.8 | [F07 Install and play offline](#f07-install-and-play-offline) | Return from a phone’s home screen | Medium | Soon |
| 2.9 | [F08 Changing scenery](#f08-changing-scenery) | Make milestones visible during play | High | Later |
| 3.0 | [F09 Game selection portal](#f09-game-selection-portal) | Find all DESI Farm games in one place | High | Later |
| 3.1 | [F10 Second game](#f10-second-game) | Give returning players a different skill to try | High | Later |
| 4.0 | [F11 Profiles and leaderboards](#f11-profiles-and-leaderboards) | Compare results beyond a single device | High | Later |

**Unscheduled ideas** · [F12 Combos](#f12-combos) · [F13 Farmer outfits](#f13-farmer-outfits) · [F14 More modes](#f14-more-modes) · [F15 Shared currency](#f15-shared-currency)

## F01 Scorecards

Add **Share score** to the results screen. Generate an illustrated card with the game and mode, score, regular and golden catches, a challenge invitation and a scannable QR code. For example, 67 regular eggs and 4 golden eggs give 71 catches and 87 points.

- Offer the device share sheet, WhatsApp text and link, image download and copy link. Let the player choose the recipient and confirm sending.
- Start with the existing game URL. Once F02 ships, use the same challenge URL in the message and QR code.
- **Check** that the card matches the finished run, scans from another phone and still downloads when native sharing is unavailable. Cancelling must leave Play Again available.
- **Decide** whether to include an optional nickname or keep the first version anonymous.

## F02 Friend challenges

A player who scores 87 can send [a challenge link](https://sprphnx.github.io/desi-farm/?challenge=87). This is an example URL for the proposed feature. The recipient sees the target before starting, can accept or play normally, and can send a return challenge after the round.

- Show the target alongside the score without covering the ramps. Celebrate when the player beats it. A suggested rule would make 87 a tie and 88 a win.
- Carry the game and mode in future links. Ignore invalid or unsupported targets and open normal play. Treat shared scores as informal because anyone can edit a URL.
- **Check** the full journey from sharing on one device to accepting on another, including ties, retries and declining a challenge.
- **Dependency** — Reuse F01 sharing. Neither feature requires an account or backend.

## F03 Survival and lives

Offer **Classic** and **Survival** side by side. Survival starts with three hearts. A missed egg removes one heart. Losing the last heart ends the run. A future life egg can restore a heart up to the cap of three.

- Show remaining hearts and a brief farmer reaction. Use a visual cue as well as a sound for each loss.
- **Decide** what happens to eggs already rolling after a miss. A short recovery pause with cleared ramps could prevent a single mistake costing several hearts. Define how cleared golden eggs count.
- **Check** that a miss costs exactly one heart, retries restore all three, and changing modes preserves the Classic score and one-miss rule.

## F04 Special eggs

Try these in Survival first. Introduce one at a time so players can learn the effect and give useful feedback. The values below are starting points for playtesting.

| Egg | Proposed effect | Decision before implementation |
| --- | --- | --- |
| Frozen | Slow the action for 5 seconds | Slow both releases and movement so eggs stay spaced apart |
| Life | Restore one heart | Choose a reward or suppress spawning at full health |
| Rotten | Avoid it. Catching it costs one heart | Teach players that letting it fall is safe. Decide how to mark it in the catch order |
| Rainbow | Double points for 10 seconds | Decide whether a golden egg earns 10 points during the effect |
| Magnetic | Automatically collect the next 3 eligible eggs | Exclude rotten eggs and decide how automatic catches affect streaks |
| Diamond | Award 20 points for a rare catch | Set rarity and keep it visually distinct from gold |

**Suggested first set** — Frozen, life and rotten. F03 supplies the heart rules. Give each type a distinct silhouette or symbol so colour and audio are optional. Define frequency, simultaneous effects and expiry on pause. Test overlapping eggs, priority cues and minimum arrival spacing at maximum difficulty.

## F05 Time Attack

Start a 60-second round with a visible timer. Collect as many points as possible before time runs out. Keep a separate personal best and include the mode on shared scores.

**Decide** whether a miss costs time or simply earns zero points, whether pausing stops the timer, and how to handle eggs still rolling at zero. **Check** that the final score freezes exactly once and a retry starts with a full minute.

## F06 Statistics and badges

Add a local progress screen with runs played, lifetime catches, golden catches, best streak and personal bests by mode. Count each catch once even after restarting or reopening results. Explain that progress belongs to the current browser and device.

| Proposed badge | Unlock condition |
| --- | --- |
| First Anda | Catch the first egg |
| Basket Beginner | Catch 10 eggs in one run |
| Golden Touch | Catch a golden egg |
| Century Kisan | Score 100 points in one run |
| Lightning Reflexes | Reach the four-egg stage |
| Murgi Master | Reach 1,000 lifetime catches |
| Anda Maharaja | Score 250 points in one run |
| Regular Kisan | Play on seven consecutive days |

**Decide** which modes qualify, how local calendar days are counted and whether previous personal bests unlock score badges. Existing scores cannot reconstruct historical lifetime catches. **Check** each unlock happens once and survives a reload.

## F07 Install and play offline

Let players install DESI Farm from a supported browser and launch it from a home-screen icon. Cache the homepage, game, artwork and sounds after the first successful load. Keep the existing downloadable HTML game available.

**Check** an offline relaunch, a connection loss halfway through a game and an update after reconnecting. Apply updates between rounds. Test the GitHub Pages project path, old cache cleanup, saved scores and mute preference on actual phones.

## F08 Changing scenery

Reward longer runs with a changing village backdrop. The proposed milestones are morning at 0, afternoon at 20, sunset at 40, moonlight at 60, monsoon at 80 and village festivities at 100.

Introduce one transition first. Pair scenes with quiet birds, wind, crickets or rain and respect mute. **Check** that transitions never hide an egg, reduce the teal ring’s contrast or interrupt input. **Decide** whether players can keep a fixed background on slower devices.

## F09 Game selection portal

Turn the current single-game homepage into a shared DESI Farm game library when a second title is ready. Each game gets artwork, a short description, its own best score and a Play button. Keep direct links, the existing QR destination and return navigation working.

**Decide** whether the latest game or the last played game gets the featured spot. **Check** that adding a game cannot overwrite another title’s scores, and shared audio never plays twice.

## F10 Second game

Choose one concept, prototype its main interaction and playtest it before commissioning a complete set of art and audio. Compare first-round clarity, mobile controls, replay appeal and how different it feels from egg catching.

| Candidate | Main interaction |
| --- | --- |
| Aam Todo! | Move a basket to gather ripe mangoes and dodge rotten fruit |
| Tractor Chalao! | Steer a tractor around village obstacles |
| Gaay Sambhalo! | Guide wandering cows back into their enclosure |
| Fasal Bachao! | Spot approaching birds and protect crops |
| Patang Udao! | Balance a kite against shifting wind |
| Chuha Bhagao! | Chase mice away from grain storage |
| Mendak Kood! | Time jumps between lily pads |
| Paani Bharo! | Collect and carry water without spilling it |
| Rickshaw Run! | Navigate busy village streets |

**Dependency** — Coordinate with F09 for launch. A prototype can be tested independently.

## F11 Profiles and leaderboards

Start with a nickname, farmer avatar and personal statistics. Explore daily, weekly, all-time and friends-only rankings, separated by game and mode. Keep guest play available.

**Dependency** — Shared rankings require an online service. Evaluate options such as Supabase and Firebase before selecting one. Decide how to validate scores, handle abusive names, protect profile data and let players delete accounts. Keep editable challenge links out of verified rankings. **Check** offline play and service outages never prevent a local round.

## F12 Combos

In Survival, count consecutive successful catches and reset the streak after a miss. A separate streak gives players something to rebuild while they still have hearts left.

| Streak | Suggested celebration | Proposed bonus |
| ---: | --- | ---: |
| 5 | Nice! | 0 |
| 10 | Excellent! | 5 |
| 20 | Super Kisan! | 10 |
| 30 | Anda Champion! | 15 |
| 50 | Murgi Master! | 25 |
| 100 | Legendary Kisan! | 50 |

Try short messages such as *Wah Kisan Ji!* or *Kamaal Kar Diya!* before adding optional voice reactions. **Decide** whether to award points or keep celebrations cosmetic. **Check** each milestone triggers once per streak and never obscures the next egg.

## F13 Farmer outfits

Let players preview and equip cosmetic looks. Start with the red pagdi. Suggested unlocks are green at 25 points, blue at 50, Kesari at 100, Stylish Kisan at 500 lifetime catches and Maharaja Kisan at 100 golden catches. Regional farmer characters could follow.

**Dependency** — F06 supplies lifetime counters. **Check** each outfit in all four catching poses. Basket position, timing and scoring must stay identical. Save the selected look locally.

## F14 More modes

| Mode | Player experience | Open decision |
| --- | --- | --- |
| Zen | Relaxed, endless practice with no game over | Choose a fixed pace or let the player adjust it |
| Madness | Start with overlapping eggs from the first round | Choose the starting lane count and difficulty ceiling |
| Daily Challenge | Everyone attempts the same daily objective, such as catching three golden eggs | Define the reset time, replay policy and how to generate a repeatable sequence |

Use the mode selector from F03. Test that mode-specific rules do not leak into Classic. A shared daily objective can run locally. Public daily rankings depend on F11.

## F15 Shared currency

Explore a common reward players can earn in different DESI Farm games and spend on cosmetic items. Revisit after F09 and F10 when players have multiple games to choose from.

**Decide** whether currency adds value beyond direct unlocks, which actions earn it and how balances persist. **Check** replaying a results screen cannot issue the same reward twice. Cross-device balances would require a shared account service.

## Questions for the next review

- Is DESI Farm primarily for friends and family, a public arcade, a potential commercial platform, or a project guided by early feedback?
- Do players ask for another round because they want to beat a friend, recover from a miss or try a different game?
- Which single feature should get the next approval plan?
