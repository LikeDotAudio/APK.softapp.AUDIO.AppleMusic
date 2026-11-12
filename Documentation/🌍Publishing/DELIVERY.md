# AUDIO.AppleMusic delivery

AUDIO.AppleMusic is static files. It is served as it sits in the tree.

- **Repository:** https://github.com/LikeDotAudio/APK.softapp.AUDIO.AppleMusic (private), a
  submodule of the APK.audio monorepo at `PODS/POD.THIN/Softapps/AUDIO/AUDIO.AppleMusic`.
- **Build:** none. There is no bundler, package file or compile step.
- **Test:** `node --test` from the repo root (Node 20+, no install): `test/tones.test.js`, `test/page.test.js`.
- **Images:** `PODS/POD.THIN/WEB.Frontend-Assets/Docker/Dockerfile` copies the whole
  `PODS/POD.THIN/Softapps` tree to `/srv/www/Softapps` and links it as `/srv/www/APK:Softapps`.
  That image (web-static) is the only one that carries Softapps. Since PLAN-3421.01 the
  Storage-Portal image built by `PODS/POD.database/DATABASE.server.SQL/Docker/Dockerfile` keeps an
  empty `Softapps/` placeholder and its `nginx.conf` proxies `/APK:Softapps/` and `/Softapps/` to
  web-static.
- **Where it lands:** `/APK:Softapps/AUDIO/AUDIO.AppleMusic/index.html` on web-static, and the same
  path on the Storage-Portal at :8080 through the proxy. The OS launcher opens it as
  `/repo/PODS/POD.THIN/Softapps/AUDIO/AUDIO.AppleMusic/index.html`. No container, port, volume or
  config file of its own.
- **After an edit:** run `up-stack.sh WEB.Frontend-Assets`
  (`PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh`). Rebuilding `DATABASE.server.SQL` is no
  longer needed for Softapps, since that image proxies them. Then commit in this repository and bump
  the submodule pointer in APK.audio.

## Delivered from the 2026-10-30 audit
A softapp tile in the OS Launch Pad (group Audio), carried by the WEB.Frontend-Assets image.
- **False bus claim removed** — the sidebar's "Broadcasts now-playing … `…/AppleMusic/NowPlaying`" is now "Not connected: this page publishes nothing on the bus"; `display.json`'s description drops "MusicKit JS web player … APK broadcast bus bridge" and says it is a mock-up that publishes nothing. The `topic` key is gone too (LOOSE-sdk-audio-applemusic, WS-03: a declared topic must be published); the display takes the default `APK.audio/Gui/Display/<id>`. Verified by `test/page.test.js`.
- **Unused MusicKit and the dev-token prompt removed** — no `musickit.js` from Apple's CDN on every open; the token `prompt()` and the sign-in `alert()` are gone, replaced by a "Mock-up · test tones only" badge and a "Not connected" panel. ARCHITECTURE "If Apple Music is ever connected" fixes the shape: one `musickit-adapter.js`, a server-signed token from node config, the bus via `/FrontEnd/shared/apk-bus.js`. Verified by `test/page.test.js`.
- **Mislabelled catalog fixed** — `CATALOG` moved to `tones.js`; titles and the Signal column name what plays ("1 kHz sine", "Pink noise", "Logarithmic sweep 20 Hz – 20 kHz" …) with no ALAC / Atmos / LUFS claims; "Pink noise" is now real pink noise and the sweep really sweeps (exponential ramp); the engine panel shows the context's real sample rate; the banner's ALAC/Atmos pills are gone. Two smaller defects fixed on the way: playback starts at the slider's volume (was a fixed 0.3), and a track change resets the elapsed time. Verified by `test/tones.test.js` and `test/page.test.js` (each tone plays what its label says).
- **Shared palette** — the neutral colours now read the fixed dark tier-1 tokens of `/FrontEnd/shared/apk-palette.css` (WEB.Frontend-Assets, foundation W09), with inline fallbacks for a checkout opened from disk; the Apple-red identity colours stay local. The spectrum bars stay local: Frontend-Assets publishes no shared spectrum widget yet (handoff filed). Verified by `test/page.test.js`.
- **Shared spectrum bars** — `drawVisualizer` now hands the canvas and analyser to `window.APKSpectrum.start` from `/FrontEnd/shared/apk-spectrum.js` (WEB.Frontend-Assets, W09 1fa0fe5e) with the page's background, gradient and bar geometry; the old ~25-line gradient loop is gone, and a minimal solid-bar loop remains only as the fallback when the helper is not served. Verified by `test/page.test.js` (script tag present; fallback path runs; with APKSpectrum the page passes its look, and the shared geometry equals the old loop's). `node --test` 12/12.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`f78d081`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`80b8996`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`d96b882`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`c6933de`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`c5d354f`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`37179e5`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`6612d52`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
