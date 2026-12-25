# Contracts — AUDIO.AppleMusic

## `display.json`
The softapp walker reads `entry` and `tech` (`PODS/POD.THIN/WEB.OsApi/SRC/osapi/apps.py:270`). The other keys that it reads are `name`, `icon`, `description`, `stage` and `subGroup` (`PODS/POD.THIN/WEB.OsApi/SRC/osapi/apps.py:118`).

| Key | Value | Kept at |
|---|---|---|
| `id` | `Audio_AppleMusic` | `display.json:2` |
| `group` / `subGroup` / `stage` | `Audio` / `Stream & Catalog` / `03b` | `display.json:7` |
| `entry` / `tech` | `index.html` / `web` | `display.json:10` |
| `app` | the portal path of `index.html` | `display.json:12` |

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
Run `node --test`. There are 15 tests (2026-12-24). `test/page.test.js` fails if a false claim returns to the page.

This repository has no bus topics, ports or environment variables.
