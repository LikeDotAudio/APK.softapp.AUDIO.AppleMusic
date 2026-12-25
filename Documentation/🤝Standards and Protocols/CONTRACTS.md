# Contracts — AUDIO.AppleMusic

## `display.json`
The softapp walker reads `entry` and `tech` (`PODS/POD.THIN/WEB.OsApi/SRC/osapi/apps.py:270`). The other keys that it reads are `name`, `icon`, `description`, `stage` and `subGroup` (`PODS/POD.THIN/WEB.OsApi/SRC/osapi/apps.py:118`).

| Key | Value | Kept at |
|---|---|---|
| `id` | `Audio_AppleMusic` | `display.json:2` |
| `group` / `subGroup` / `stage` | `Audio` / `Stream & Catalog` / `03b` | `display.json:7` |
| `entry` / `tech` | `index.html` / `web` | `display.json:10` |
| `app` | the portal path of `index.html` | `display.json:12` |
| `name` / `icon` | `Apple Music Interface` / `🎵` | `display.json:3` |
| `kind` / `class` | `web` / `execution` | `display.json:8` |
| `description` | says it is a mock-up that publishes nothing (a test checks this) | `display.json:13` |
| `autostart` | `false` | `display.json:14` |

## App description (`APKSoftapp.describe`)
Kept at `index.html:806`.

| Kind | Names |
|---|---|
| inputs | `Test tones` (audio), `Search` |
| outputs | `Audio` (audio), `Spectrum` |
| controls | `Play / Pause`, `Previous / Next`, `Pick a tone`, `Seek`, `Volume`, `Sidebar views` |
| problems | `unsupported_browser`, `script_error` |

## Exported functions and data
`tones.js` is a classic script in the page and a CommonJS module under Node.

| Export | Contract | Kept at |
|---|---|---|
| `CATALOG` | six frozen entries: `id`, `title`, `artist`, `kind`, `freq` or `f0`/`f1`, `durationSec` | `tones.js:9` |
| `toneLabel(t)` | the signal that plays, never a codec | `tones.js:19` |
| `formatTime(sec)` | `m:ss` | `tones.js:27` |
| `sweepFrequencyAt(t, f0, f1, d)` | exponential sweep, clamped | `tones.js:33` |
| `pinkNoise(length, random)` | samples in -1 to 1 | `tones.js:40` |
| `matchCatalog(catalog, query)` | indexes that match title or artist | `tones.js:54` |
| `trackRows`, `trackTable` | the table `apple-music-tones` (columns `n`, `title`, `artist`, `signal`, `time`) | `track-table.js:6` |

## Files the portal serves
| Path | Kept at |
|---|---|
| `/FrontEnd/shared/apk-palette.css` | `index.html:10` |
| `/FrontEnd/shared/apk-spectrum.js` (`window.APKSpectrum.start`), with a local fallback | `index.html:555` |

## Tests
Run `node --test`. There are 14 `test()` cases (counted 2026-12-24). `test/page.test.js` fails if a false claim returns to the page.

This repository has no bus topics, ports or environment variables.

## Page contracts
| Contract | Kept at |
|---|---|
| Spectrum options passed to `APKSpectrum.start(canvas, analyser, look)`: `background`, `colors`, `stops`, `barScale`, `gap`, `heightRatio`; the return value has `stop()` | `index.html:754`, `index.html:762` |
| Palette tokens read: `--pal-ink-900/800/700/600/300/100` with fallbacks | `index.html:12` |
| SDK calls: `APKSoftapp.describe`, `.explain(error)` (returns `code`, `detail`), `.showProblem(code, {subject, detail, fix, onRetry})` | `index.html:806`, `index.html:626` |
| Table vendor files: `vendor/apk-table/apk-table.css` and `.js`; `APKTable.create(host, {id, editable, toolbar, columns, rows, rowClass, onSelect})` | `index.html:421`, `track-table.js:14` |
| A tone has `kind` `sine`, `triangle`, `pink` or `sweep` | `tones.js:10` |
| Test helper exports `loadApkTable`, `runInShim`, `rowsOf`, `makeDocument` | `test/apk-table-shim.cjs:155` |
| `test/page.test.js` uses `WEB.Frontend-Assets/SRC/FrontEnd/shared/apk-spectrum.js` from the parent checkout (one case is skipped without it) | `test/page.test.js:83` |

## Audit coverage
Line-by-line audit of 2026-12-24. Read: `index.html`, `display.json`, `tones.js`, `track-table.js`, `test/*.js`, `test/apk-table-shim.cjs` (blank and brace-only lines, and whole-line script comments, were filtered out). Not read: `vendor/`, `README.md`.
