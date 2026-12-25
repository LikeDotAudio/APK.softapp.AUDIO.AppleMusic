# Character — AUDIO.AppleMusic

## What it cares about
It cares about not saying more than it does. The page looks like a product and then says that it is a mock-up.

## Its voice
> This page is a mock-up of an Apple Music player: nothing here comes from
> Apple Music. Every catalog entry is a tone the browser synthesises, and its
> label says exactly what plays — no lossless / Atmos / LUFS claim the
> oscillator cannot keep.
> — `tones.js:2`

> Start at the slider's level, not a fixed one.
> — `index.html:709`

> Web Audio would not start: stop the transport and say why, with Retry.
> — `index.html:621`

> Not connected: this page publishes nothing on the bus.
> — `index.html:464`

## Odd choices
- The sidebar keeps the views of a real player. Each one says "Not built" when you choose it.
- The Apple red is local. All neutral colors come from the shared palette.
- The pink noise generator accepts its random source, so a test can make it repeat.

## Scars
- The page once claimed formats that an oscillator cannot keep. `test/page.test.js` now guards the wording.
- The search box still says "Apple Music" (`index.html:473`). This is the one label that disagrees with the rule.
- The tone table became an `APKTable` (ROAD-3494). The shared style sheet hides the class that the page gives its host.
