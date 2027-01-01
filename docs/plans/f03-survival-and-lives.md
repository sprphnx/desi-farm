# F03 · Survival and lives

**Phase 2.4 · 1 January 2027 · Design approved · In review**

Give players two chances to recover from mistakes while keeping Classic one tap away. [Backlog](../backlog.md#f03-survival-and-lives)

## Landing page

Place a two-option selector above Play Now. The gold segment shows the active mode. Changing it updates the description, Best and How to Play immediately. Both Play Now buttons start the selected mode. No extra confirmation screen.

| Mode | Description | Desktop | Mobile |
| --- | --- | --- | --- |
| Classic | One miss. Game over! | [Desktop Classic](../design/mockups/f03/desktop-classic.jpg) | [Mobile Classic](../design/mockups/f03/mobile-classic.jpg) |
| Survival | Three lives. Stay alive! | [Desktop Survival](../design/mockups/f03/desktop-survival.jpg) | [Mobile Survival](../design/mockups/f03/mobile-survival.jpg) |

The sample bests of 87 and 142 illustrate independent records. New players start in Classic. Save the last manual choice locally. Keep the existing Classic best under `anda.best` and store Survival separately. If storage is unavailable, keep play working for the session.

Keep Share and Sound accessible. Use keyboard-operable radio controls with visible focus, spoken selection state and touch targets at least 44 pixels high. The general game invitation stays score-free.

## Playing Survival

- Start with three full hearts. Show remaining lives throughout the run without covering the hens, ramps, tutorial hints or challenge target. Announce life changes and distinguish empty hearts by shape as well as colour.
- Keep regular eggs at +1 and golden eggs at +5. Speed and overlap still depend on successful catches. Keep touch, mouse and Q/P/A/L controls.
- Use the same first-time guidance in either mode. Guided mistakes never consume lives. Count a zero-score run only when the whole game ends.
- On a miss, stop spawning and resolving eggs immediately. Deduct exactly one heart. Show the cracked egg, a breaking heart and a disappointed farmer. Use one dedicated life-loss sound and respect mute. Provide a reduced-motion version.
- With lives left, clear every pending warning and rolling egg. Allow two seconds from the miss for the reaction and recovery. Ignore selection input during recovery. Pause and backgrounding freeze that timer. Resume with a fresh hen warning at the same difficulty.
- At zero lives, show results after the final reaction. Play Again restores three lives, resets score and difficulty, and keeps the same mode and challenge. Home leaves the challenge. Classic still ends on its first miss.
- Life Eggs remain deferred to F04.

## Edge-case rules

These rules prevent a single miss from costing multiple lives or generating extra points.

- Cleared eggs award no points and count as neither catches nor additional misses. Keep any egg already laid in its original schedule slot, including a golden egg. Do not replace or reroll it. Preserve the first five regular eggs and one golden slot per subsequent group of 20 eggs laid.
- Clear the basket selection on recovery. For example, missing the first of four rolling eggs with three lives leaves two lives, an empty field and the same score. The next egg starts with a full warning.
- Share tutorial completion across modes so existing players do not repeat onboarding just because they switch modes.

## Scorecards and challenges

Show the mode on results, scorecards, invitations and WhatsApp messages. Use the same target and mode in the QR code and tappable link. A Survival invitation such as `?mode=survival&challenge=87` opens Survival with 87 to beat. Existing links without a mode always mean Classic. Matching 87 ties and 88 wins.

Accept applies the invitation mode for that run without changing the saved preference. Play Normally uses the player's own selection with no target. Invalid invitations fall back to ordinary play. Retain the positive-score sharing rule and existing anonymous, browser-only design.

## Acceptance checks

1. Check both selectors and the changing Best and instructions on desktop, small phones and iPhone Safari. Test reload, browser Back and disabled storage.
2. Verify a previous Classic best survives switching, a Survival record and returning to Classic. Test Classic timing, overlap and first-miss game over.
3. Reproduce a miss with four rolling eggs, including a golden egg. Verify exactly one lost life, no phantom catches and two seconds of active recovery time. Pause midway, resume, then lose the final heart and retry.
4. Check the guided catches, Skip, mute, reduced motion and sustained play above 60 catches on a phone.
5. Test legacy and Survival links, decline, ties, wins, return challenges and QR decoding. Confirm a generic game invitation still has no target.
6. Verify the GitHub Pages subpath and standalone offline build. Keep deployment static with no backend.

Review the Wi-Fi preview on a physical phone before merging the draft PR.
