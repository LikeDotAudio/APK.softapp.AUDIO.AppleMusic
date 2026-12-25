# AUDIO.AppleMusic principles

AUDIO.AppleMusic is a single-page softapp that lays out what an Apple Music player inside APK.audio
would look like: a catalog table, a transport bar, a format panel and a spectrum view. Today it is a
mock-up: it has no Apple Music connection, and every "track" in its catalog is a test tone the
browser synthesises. It exists as the place where a real MusicKit player, and its now-playing feed
onto the bus, would be built (see Architecture, "If Apple Music is ever connected").

## The rules it keeps

1. **One folder, one page, nothing to build.** The app is `index.html` plus `tones.js` (catalog
   and tone maths); no bundler. `display.json:10` (`"entry": "index.html"`) and `display.json:11`
   (`"tech": "web"`) are the two keys the softapp catalogue reads
   (`PODS/POD.THIN/WEB.OsApi/SRC/osapi/apps.py`).
2. **It runs in the browser and nowhere else.** No server, port, volume or config file. Sound is
   made with the Web Audio API (`startAudioEngine` in `index.html`).
3. **The spectrum measures what is sounding.** The bars are read from an `AnalyserNode` placed on
   the source that is playing (`getByteFrequencyData` in `drawVisualizer`), not from a canned animation.
4. **The volume slider is the gain.** Playback starts at the slider's value and `setVolume` writes
   it to the one `GainNode` in the graph.
5. **Say only what is true.** Labels name the signal that plays (`tones.js` `toneLabel`); the page
   and manifest say it publishes nothing and has no Apple Music connection; no SDK is loaded that
   nothing calls. `test/page.test.js` fails if a claim comes back.

## Where it breaks them

- **The tone table is hidden.** The host has class `apk-table-host`, and `vendor/apk-table/apk-table.css:62`
  sets `display: none` for that class. Seen in headless Chrome on 2026-12-24.
- **The search box names Apple Music** in its placeholder (`index.html`).

- **Track time is a counter, not the audio.** A one-second interval advances to the next track at
  the catalog's `durationSec`; seeking moves the counter (and the sweep's start point) only.
- **README-level features with no code.** There is no Apple Music catalogue, queue, history or
  streaming; the sidebar's other views say "Not built" when chosen.
- **Inert manifest keys.** `app`, `kind`, `class` and `autostart` are ignored for a folder under
  Softapps (`osapi/apps.py`). There is no `topic` key: nothing is published, so the
  display takes the default identity `APK.audio/Gui/Display/<id>` (checklist WS-03).
