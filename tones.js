// tones.js — the test-tone catalog and the pure helpers behind it.
// This page is a mock-up of an Apple Music player: nothing here comes from
// Apple Music. Every catalog entry is a tone the browser synthesises, and its
// label says exactly what plays — no lossless / Atmos / LUFS claim the
// oscillator cannot keep. Classic script for index.html; CommonJS under Node
// (test/tones.test.js).

// kind: 'sine' | 'triangle' | 'sweep' (exponential f0 → f1 over durationSec) | 'pink' (Paul Kellet's filter)
const CATALOG = [
  { title: '1 kHz sine',                       kind: 'sine',     freq: 1000, durationSec: 60 },
  { title: 'Pink noise',                       kind: 'pink',                 durationSec: 120 },
  { title: 'Logarithmic sweep 20 Hz – 20 kHz', kind: 'sweep',    f0: 20, f1: 20000, durationSec: 90 },
  { title: '528 Hz sine',                      kind: 'sine',     freq: 528,  durationSec: 165 },
  { title: '65 Hz sine (sub bass)',            kind: 'sine',     freq: 65,   durationSec: 195 },
  { title: '350 Hz triangle',                  kind: 'triangle', freq: 350,  durationSec: 130 },
].map((t, i) => Object.freeze({ id: i + 1, artist: 'APK test tone', ...t }));

// What the Format column and the engine panel say: the waveform, never a codec.
function toneLabel(t) {
  if (t.kind === 'pink') return 'Pink noise';
  if (t.kind === 'sweep') return `Sweep ${hz(t.f0)} → ${hz(t.f1)}`;
  return `${t.kind[0].toUpperCase()}${t.kind.slice(1)} ${hz(t.freq)}`;
}

function hz(f) { return f >= 1000 ? `${+(f / 1000).toFixed(2)} kHz` : `${f} Hz`; }

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Exponential sweep: f(t) = f0 · (f1/f0)^(t/T), clamped to [0, T].
function sweepFrequencyAt(t, f0, f1, durationSec) {
  const x = Math.min(1, Math.max(0, t / durationSec));
  return f0 * Math.pow(f1 / f0, x);
}

// `length` samples of pink noise in [-1, 1] (Paul Kellet's economy filter).
// `random` is injectable so a test can make it deterministic.
function pinkNoise(length, random = Math.random) {
  const out = new Float32Array(length);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.0990460;
    b1 = 0.96300 * b1 + white * 0.2965164;
    b2 = 0.57000 * b2 + white * 1.0526913;
    out[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.1848) * 0.25));
  }
  return out;
}

// Search: the indices of the entries whose title or artist contains the query.
function matchCatalog(catalog, query) {
  const q = String(query || '').toLowerCase();
  return catalog.map((t, i) => [t, i])
    .filter(([t]) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q))
    .map(([, i]) => i);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CATALOG, toneLabel, formatTime, sweepFrequencyAt, pinkNoise, matchCatalog };
}
