# AUDIO.AppleMusic architecture

## Using it

The OS launcher finds the app through `display.json`. WEB.OsApi's `project_apps()` walks the
repository, reads `entry` and `tech` from each folder's `display.json`, and files this folder as a
`web` project app with the URL `/repo/PODS/POD.THIN/Softapps/AUDIO/AUDIO.AppleMusic/index.html`
(`PODS/POD.THIN/WEB.OsApi/SRC/server.py:3838`). Opening it from the Launch Pad mounts that URL in an
iframe (`PODS/POD.THIN/OS/Apps/Project/mount-project-app/mount-project-app.js:15`). The `app` key,
`APK:Softapps/AUDIO/AUDIO.AppleMusic/index.html`, is the served path of the same file.

To open it on its own, browse to `/APK:Softapps/AUDIO/AUDIO.AppleMusic/index.html` on web-static or
on the Storage-Portal at :8080, or open `index.html` straight from a checkout. It makes no network
request except the shared palette (`/FrontEnd/shared/apk-palette.css`); opened from a checkout, the
fallback colours in its `var(…, #hex)` keep it readable.

## Parts

| Part | File | What it holds |
| :-- | :-- | :-- |
| Manifest | `display.json` | Launcher name, icon, group "Audio", stage `03b`, `entry` and `tech`; the description says it is a mock-up that publishes nothing. |
| Page | `index.html` | Header, sidebar, catalog table, spectrum canvas, engine panel, transport bar; CSS and the UI script inline. Neutrals from `/FrontEnd/shared/apk-palette.css`; the Apple-red identity colours are local. |
| Catalog and tone maths | `tones.js` | `CATALOG`: six test tones whose labels say what plays (`sine`, `triangle`, `pink`, `sweep`); `toneLabel`, `formatTime`, `sweepFrequencyAt`, `pinkNoise`, `matchCatalog`. Pure; CommonJS under Node. |
| Audio engine | `index.html` `startAudioEngine` | An oscillator (sine/triangle, or an exponential sweep ramp) or a looping pink-noise buffer, then analyser and gain; gain starts at the slider's level. |
| Visualizer | `index.html` `drawVisualizer` | Hands the canvas and analyser to the shared `window.APKSpectrum.start` (`/FrontEnd/shared/apk-spectrum.js`) with this page's colours; a minimal local loop draws solid bars when the helper is not served (a checkout opened from disk). |
| Tests | `test/` | `node --test`: tone maths and labels, and the page run in a vm over a stub DOM and Web Audio (no SDK, no prompt, no bus claim, each tone plays what its label says). |

## Data flow

1. **Load.** On `load`, the page renders the `CATALOG` rows into the table. Nothing external is loaded.
2. **Select and play.** A row click or the transport buttons set `currentTrackIdx` and reset the
   elapsed time. Play builds the source for the entry's `kind`, feeds it through an `AnalyserNode`
   (FFT size 64) and a `GainNode` to the speakers; the engine panel shows the context's real sample rate.
3. **Visualize.** Each animation frame reads the analyser's byte frequency data and draws 32 bars.
4. **Time.** A one-second interval advances the progress bar and moves to the next entry at its
   `durationSec`. Seeking only moves the counter.
5. **Search.** Typing hides catalog rows whose title or artist does not match (`matchCatalog`).
6. **Publish.** Nothing. No bus topic is written, no HTTP endpoint is called, and no Apple Music
   API request is made. `display.json` declares no `topic` (a declared topic must be published,
   checklist WS-03); the OS catalogue gives the display its default `APK.audio/Gui/Display/<id>`.

## If Apple Music is ever connected

MusicKit calls go in one adapter module (`musickit-adapter.js`: configure, authorize, search, play,
pause, seek, state events) that the UI calls; nothing else names `MusicKit`. The developer token is
a server-signed JWT fetched from node config, never typed into the page. A now-playing feed goes on
the bus through `/FrontEnd/shared/apk-bus.js` with a documented, versioned payload, and only then
does the page or manifest mention a topic.
