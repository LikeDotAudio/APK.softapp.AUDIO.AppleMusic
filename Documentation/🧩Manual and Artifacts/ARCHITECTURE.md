# AUDIO.AppleMusic architecture

## Using it

The OS launcher finds the app through `display.json`. WEB.OsApi's `project_apps()` walks the
repository, reads `entry` and `tech` from each folder's `display.json`, and files this folder as a
`web` project app with the URL `/repo/PODS/POD.THIN/Softapps/AUDIO/AUDIO.AppleMusic/index.html`
(`PODS/POD.THIN/WEB.OsApi/SRC/server.py:3838`). Opening it from the Launch Pad mounts that URL in an
iframe (`PODS/POD.THIN/OS/Apps/Project/mount-project-app/mount-project-app.js:15`). The `app` key,
`APK:Softapps/AUDIO/AUDIO.AppleMusic/index.html`, is the served path of the same file.

To open it on its own, browse to `/APK:Softapps/AUDIO/AUDIO.AppleMusic/index.html` on web-static or
on the Storage-Portal at :8080, or open `index.html` straight from a checkout. It needs network
access only for the MusicKit script tag, which it does not use.

## Parts

| Part | File | What it holds |
| :-- | :-- | :-- |
| Manifest | `display.json` | Launcher name, icon, group "Audio", stage `03b`, `entry` and `tech`. |
| Page | `index.html` | Header, sidebar, catalog table, spectrum canvas, format panel, transport bar; all CSS and JS inline. |
| Catalog | `index.html:584` | `CATALOG`: six hard-coded test-tone entries (title, artist, format label, duration, frequency, wave type). |
| Audio engine | `index.html:714` | `startAudioEngine`: oscillator, analyser and gain node per play. |
| Visualizer | `index.html:749` | `drawVisualizer`: a `requestAnimationFrame` loop drawing analyser bins as bars. |
| MusicKit stubs | `index.html:805` | `openTokenConfig` and `toggleAppleAuth`: a prompt and an alert. |

## Data flow

1. **Load.** The page loads `https://js-cdn.music.apple.com/musickit/v3/musickit.js` (`index.html:8`)
   and, on `load`, renders the `CATALOG` rows into the table.
2. **Select and play.** A row click or the transport buttons set `currentTrackIdx`. Play builds an
   `OscillatorNode` at the entry's `freq` (sine for `type: "sine"`, triangle otherwise), feeds it
   through an `AnalyserNode` (FFT size 64) and a `GainNode` to the speakers.
3. **Visualize.** Each animation frame reads the analyser's byte frequency data and draws 32 bars.
4. **Time.** A one-second interval advances the progress bar and moves to the next entry at its
   `durationSec`. Seeking only moves the counter.
5. **Search.** Typing hides catalog rows whose title or artist does not match. Nothing is fetched.
6. **Publish.** Nothing. No bus topic is written, no HTTP endpoint is called, and no Apple Music
   API request is made.
