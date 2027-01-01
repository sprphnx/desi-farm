# DESI Farm · Anda Pakdo!

Start at [index.html](index.html) or run `python3 -m http.server 8000` and visit http://localhost:8000/. For offline play, run `python3 scripts/build-offline.py` and open the generated exports/Anda-Pakdo.html.

![DESI Farm homepage](docs/design/screenshots/homepage-preview.png)

Tap a hen or its quadrant after the cluck. You can change your mind until the egg reaches the end of its ramp. The basket stays where you put it. After 20 catches, follow the teal ring and switch after each catch. Up to two eggs roll at once from 20 catches, three from 60 and four from 100. The first five eggs are regular. Each subsequent group of 20 contains one randomly placed golden egg worth 5 points. Regular eggs earn 1 point. Speed depends on eggs caught. A cracked egg of either kind ends the run.

| Action | Keys |
| --- | --- |
| Top left / top right | Q / P |
| Bottom left / bottom right | A / L |
| Start / retry | Space |
| Pause / resume | Escape |
| Toggle audio | M |

Best scores and sound settings are local to the browser and may reset if you move the file or use private browsing.

[Backlog](docs/backlog.md) · [Phase 1 plan](docs/plans/anda-pakdo-phase-1.md) · [QR codes](docs/design/qr-codes/)

Choose Classic or Survival above Play Now. Each mode has its own best. Accepting a challenge uses its mode for that run and retries without changing the saved selection. Links without a mode use Classic. Use `?mode=survival&challenge=10` to test a Survival invitation.

## Sharing and challenges

After scoring at least one point, select **Share Score**. The browser generates an anonymous 1080 × 1350 PNG. WhatsApp opens a prepared message with the link. The device share sheet includes the image when supported. Download and manual link copying work without those integrations. No scores are uploaded by the game.

Open `/?challenge=10` on a local server to test the invitation. Beat the target to win. Play Again retains it and Home clears it. Shared links always use the public GitHub Pages address, including from offline builds. Targets are editable and intended for friendly play.

The QR encoder is [qrcode-generator 2.0.4](https://www.npmjs.com/package/qrcode-generator/v/2.0.4) by Kazuhiko Arase, bundled in `shared/vendor` under the MIT license.

## Development

Open games/anda-pakdo/index.html to run the game from source. Keep the repository layout intact so the game can load shared resources. The game uses plain browser JavaScript, HTML Canvas and CSS. Edit js/game.js for timing, controls and animation, and css/game.css for layout. Run `python3 scripts/build-offline.py` from this folder to rebuild the standalone file. No dependencies are needed.

## DESI Farm homepage

Open the root index.html for the landing page. To share the best score between pages, run `python3 -m http.server 8000` here and visit http://localhost:8000/. Browsers may isolate storage for separate local files.

For GitHub Pages, publish the root of the main branch. Keep index.html, portal/, shared/, assets/ and games/ together. No other files are required. After changing the site, refresh the archive with `mkdir -p exports && zip -r exports/DESI-Farm-Pages.zip index.html portal shared assets games tests/audio.html`.

The game source lives in games/anda-pakdo/. Its direct index.html URL opens the title screen. The homepage uses #play to start immediately.

## Survival checks

Serve the repository over HTTP and open [the Survival regression checks](tests/survival.html). The page exercises simultaneous eggs, recovery timing, pause, golden slots and restart at maximum speed without updating records.

## Audio diagnostics

Serve the project over HTTP and open [the audio comparison page](tests/audio.html).
On iPhone, compare A and B in portrait with the same volume and difficulty.
Try 40 catches for coincident lay and catch cues, then 60 for three eggs.
Use the music, effects and silent controls to isolate remaining stutters.
Compare several runs. Frame intervals include rendering and scheduling delays,
so a long interval alone cannot identify an audio problem.

Append `?debug=true&engine=web&audio=all&startAt=60` to either index page.
Diagnostic options require `debug=true`. Engines are `legacy` and `web`.
Audio choices are `all`, `music`, `effects` and `off`. The starting offset
only changes difficulty (0–100). Test runs never update the saved best.
The normal mute setting still applies. Without debug mode the game uses
Web Audio for short cues and HTML Audio for loops. If sample loading fails,
or you open the unbundled game from disk, effects fall back to HTML Audio.
The standalone export embeds all samples.

## Artwork and loading

Runtime artwork uses full-resolution WebP files in `assets/images/` and the game's
`assets/` tree. PNG masters live under `docs/design/masters/` in matching paths.
To regenerate a WebP asset, use FFmpeg with `-c:v libwebp -compression_level 6 -quality 91`.
No converter or build step is needed for GitHub Pages.

The portal loads its scene first and warms the game scene and sprites unless
data saving is requested. Direct play skips the title artwork. The loading
message appears after 250 ms and disappears when required artwork is decoded.
