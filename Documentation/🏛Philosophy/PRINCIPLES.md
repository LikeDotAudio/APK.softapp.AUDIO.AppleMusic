# AUDIO.AppleMusic principles

AUDIO.AppleMusic is a single-page softapp that lays out what an Apple Music player inside APK.audio
would look like: a catalog table, a transport bar, a format panel and a spectrum view. Today it is a
mock-up. It loads the MusicKit JS SDK but never configures it, and every "track" in its catalog is a
test tone that the browser synthesises with an oscillator. It exists as the place where a real
MusicKit player, and its now-playing feed onto the bus, would be built.

## The rules it keeps

1. **One folder, one page, nothing to build.** The whole app is `index.html`; markup, style and
   script are inline. `display.json:10` (`"entry": "index.html"`) and `display.json:11`
   (`"tech": "web"`) are the two keys the softapp catalogue reads
   (`PODS/POD.THIN/WEB.OsApi/SRC/server.py:2757`).
2. **It runs in the browser and nowhere else.** No server, port, volume or config file. Sound is
   made with the Web Audio API (`startAudioEngine`, `index.html:714`).
3. **The spectrum measures what is sounding.** The bars are read from an `AnalyserNode` placed on
   the oscillator that is playing (`index.html:724`, `getByteFrequencyData` at `index.html:757`),
   not from a canned animation.
4. **The volume slider is the gain.** `setVolume` (`index.html:707`) writes the slider value to the
   one `GainNode` in the graph.

## Where it breaks them

- **The bus claim is not backed by code.** The sidebar (`index.html:481`), the README and the
  `display.json` description say it publishes now-playing metadata to
  `APK.audio/Gui/Softapps/Audio/AppleMusic/NowPlaying`. The page has no MQTT client and publishes
  nothing. The `topic` key (`display.json:14`) is not read by the softapp catalogue either.
- **MusicKit is loaded and never used.** `index.html:8` loads `musickit.js` v3; nothing calls
  `MusicKit.configure` or plays a catalog item. The status panel's "SDK: Initialized (Web Guest
  Mode)" (`index.html:546`) is static text.
- **The token and sign-in buttons do nothing.** `openTokenConfig` (`index.html:806`) prompts for a
  developer token and discards it; `toggleAppleAuth` (`index.html:813`) shows an alert.
- **The catalog is a hard-coded list of synthetic tones.** `CATALOG` (`index.html:584`) holds six
  entries with invented artists and format labels. "Pink Noise" and "Chirp Sweep"
  (`index.html:586`, `index.html:587`) play a fixed-frequency triangle wave (`index.html:730`); no
  noise and no sweep is generated.
- **The format panel describes audio the page does not play.** Format comes from the catalog
  entry, and sample rate and bit depth (`index.html:537`, `index.html:538`) are fixed text. The
  oscillator runs at the browser's own rate.
- **"Play All Now" throws.** The banner button calls `playCurrentTrack()` (`index.html:502`), which
  is not defined anywhere in the page.
- **The first volume is not the slider's.** Every start sets gain to 0.3 (`index.html:727`) while
  the slider shows 0.75 (`index.html:579`), until the slider is moved.
- **Track time is a counter, not the audio.** A one-second interval advances to the next track at
  the catalog's `durationSec`; `selectTrack` (`index.html:627`) does not reset `elapsedSec`, so a
  manual track change keeps the previous track's elapsed time.
- **README features with no code.** The README lists an oscilloscope, queue and history, and ALAC
  or Dolby Atmos streaming. None of these exist in `index.html`.
- **Inert manifest keys.** `app` (`display.json:12`), `kind`, `class`, `topic` and `autostart` are
  ignored for a folder under Softapps (`server.py:2757`).
