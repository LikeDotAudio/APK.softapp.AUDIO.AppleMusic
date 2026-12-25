# Apple Music Interface — user manual

## Purpose
This page is a mock-up of a music player with an Apple Music layout. It plays six test tones that the browser makes. It does not connect to Apple Music.

## Before you start
- Use a browser with Web Audio.
- Set your speakers or headphones to a low level.

WARNING: A sine tone or a sweep can harm your hearing or a speaker. Start at a low level.

## Install and start
You install nothing. The Launch Pad reads `display.json` and opens `index.html`.

To open the page alone, browse to `/APK:Softapps/AUDIO/AUDIO.AppleMusic/index.html` on the portal.

## How to operate
1. Set your system volume to a low level.
2. Click the play button in the bottom bar, or click `Play All Now`.
3. Click the next or previous button to select a different tone.
4. Move the volume slider to set the level.
5. Click the progress bar to move the time counter.
6. Click the play button again to stop the sound.

## The screen
![The player with the logarithmic sweep playing](../%F0%9F%93%B8Shots/AUDIO.AppleMusic-player.png)

| Area | What it shows |
|---|---|
| Left | Discover and Library views. Only `Listen Now` has content. |
| Center | A search box, a banner and the heading of the tone table. |
| Right | The spectrum bars, the engine panel and the Apple Music status. |
| Bottom | Title, transport buttons, progress bar and volume slider. |

The catalogue has six tones. They are a 1 kHz sine, pink noise and a sweep from 20 Hz to 20 kHz. The other tones are sines of 528 Hz and 65 Hz, and a 350 Hz triangle.

In this version the tone table does not show. See the troubleshooting table.

The page has a `?` button. Press `F1` to read its inputs, outputs and controls.

## Troubleshooting
| Problem | Cause | Action |
|---|---|---|
| The tone table is empty on the screen | The host element has the class `apk-table-host`, and `vendor/apk-table/apk-table.css` hides that class | Use the previous and next buttons to select a tone |
| No sound | The browser starts audio only after a click or a key press | Click the play button again |
| A card says that the browser does not support audio | There is no `AudioContext` | Use a current browser |
| The page has no dark colors | You opened it without the shared palette | Open it through the portal |

## Limits
- There is no Apple Music catalogue, account, queue or history.
- The tones are not calibrated.
- The time counter is a timer. It does not measure the audio.
- A click on the progress bar moves the counter. It moves the sweep only when the tone starts again.
- The page publishes nothing on the bus.
