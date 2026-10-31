const test = require('node:test');
const assert = require('node:assert/strict');
const { CATALOG, toneLabel, formatTime, sweepFrequencyAt, pinkNoise, matchCatalog } = require('../tones.js');

test('every catalog label names the signal, never a codec or a loudness it cannot keep', () => {
  for (const t of CATALOG) {
    const text = `${t.title} ${toneLabel(t)} ${t.artist}`;
    assert.doesNotMatch(text, /ALAC|Atmos|Lossless|LUFS|Apple Digital Master|dBFS|kHz\/|24-bit|Phase Verifier|Mid-Side/i, text);
    assert.ok(['sine', 'triangle', 'pink', 'sweep'].includes(t.kind), t.kind);
  }
  assert.deepEqual(CATALOG.map(toneLabel), ['Sine 1 kHz', 'Pink noise', 'Sweep 20 Hz → 20 kHz', 'Sine 528 Hz', 'Sine 65 Hz', 'Triangle 350 Hz']);
});

test('the title agrees with what plays', () => {
  for (const t of CATALOG) {
    if (t.kind === 'pink') assert.match(t.title, /pink noise/i);
    if (t.kind === 'sweep') assert.match(t.title, /sweep/i);
    if (t.kind === 'sine' || t.kind === 'triangle') {
      assert.match(t.title, new RegExp(t.kind, 'i'));
      assert.match(t.title, new RegExp(t.freq >= 1000 ? `${t.freq / 1000} kHz` : `${t.freq} Hz`));
    }
  }
});

test('formatTime', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(195), '3:15');
  assert.equal(formatTime(-3), '0:00');
});

test('the sweep is exponential from f0 to f1 and clamps', () => {
  assert.equal(sweepFrequencyAt(0, 20, 20000, 90), 20);
  assert.ok(Math.abs(sweepFrequencyAt(45, 20, 20000, 90) - Math.sqrt(20 * 20000)) < 1e-9);
  assert.equal(sweepFrequencyAt(200, 20, 20000, 90), 20000);
});

test('pink noise stays in range and is deterministic with a seeded source', () => {
  let x = 1; const rnd = () => ((x = (x * 16807) % 2147483647) / 2147483647);
  const a = pinkNoise(4096, rnd);
  x = 1; const b = pinkNoise(4096, rnd);
  assert.deepEqual(a, b);
  assert.ok(a.every(v => v >= -1 && v <= 1));
  assert.ok(a.some(v => v !== 0));
});

test('search matches title or artist, case-insensitively', () => {
  assert.deepEqual(matchCatalog(CATALOG, 'SINE'), [0, 3, 4]);
  assert.equal(matchCatalog(CATALOG, 'apk test').length, CATALOG.length);
  assert.deepEqual(matchCatalog(CATALOG, 'nothing'), []);
});
