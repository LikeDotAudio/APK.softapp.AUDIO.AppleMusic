// The page makes no claim it does not keep, and its script runs: tones.js and
// the inline script are run in one vm context over a stub DOM and Web Audio.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'display.json'), 'utf8'));

test('no vendor SDK, no token prompt, no sign-in alert', () => {
  assert.doesNotMatch(html, /musickit\.js|js-cdn\.music\.apple\.com/i);
  assert.doesNotMatch(html, /prompt\(|alert\(|openTokenConfig|toggleAppleAuth/);
});

test('no bus claim: the page and the manifest say it publishes nothing', () => {
  assert.doesNotMatch(html, /NowPlaying|Broadcasts/);
  assert.match(html, /publishes nothing on the bus/);
  assert.doesNotMatch(manifest.description, /bus bridge|MusicKit JS web player|lossless|spatial/i);
  assert.match(manifest.description, /nothing published on the bus/);
});

test('the neutrals come from the shared palette', () => {
  assert.match(html, /href="\/FrontEnd\/shared\/apk-palette\.css"/);
  assert.match(html, /--bg: var\(--pal-ink-900/);
});

function el() {
  return { textContent: '', innerHTML: '', style: {}, width: 300, height: 140, className: '',
    classList: { add() {}, remove() {} }, appendChild() {}, onclick: null,
    getContext: () => ({ fillRect() {}, createLinearGradient: () => ({ addColorStop() {} }) }) };
}

function param() { const calls = []; return { calls, setValueAtTime: (v, t) => calls.push(['set', v, t]), exponentialRampToValueAtTime: (v, t) => calls.push(['ramp', v, t]) }; }
function node(extra) { return { connect() {}, disconnect() {}, start() { this.started = true; }, stop() {}, ...extra }; }

function loadPage({ shared = false } = {}) {
  const els = {}; const sources = []; let onload;
  const ctx = {
    console, Math, Set, Uint8Array, Float32Array, String, Object, Number,
    document: { getElementById: id => (els[id] ||= el()), createElement: () => el(), querySelectorAll: () => [] },
    window: { addEventListener: (t, fn) => { if (t === 'load') onload = fn; } },
    requestAnimationFrame: () => 1, cancelAnimationFrame() {}, setInterval: () => 1, clearInterval() {},
  };
  ctx.window.AudioContext = class {
    constructor() { this.sampleRate = 48000; this.currentTime = 0; this.state = 'running'; this.destination = {}; }
    createAnalyser() { return node({ fftSize: 0, frequencyBinCount: 32, getByteFrequencyData() {} }); }
    createGain() { return node({ gain: param() }); }
    createOscillator() { const o = node({ type: '', frequency: param() }); sources.push(o); return o; }
    createBuffer(ch, len) { return { length: len, copyToChannel(data) { this.data = data; } }; }
    createBufferSource() { const o = node({ buffer: null, loop: false }); sources.push(o); return o; }
  };
  if (shared) {
    ctx.window.APKSpectrum = require(path.join(ROOT, '..', '..', '..', 'WEB.Frontend-Assets', 'SRC', 'FrontEnd', 'shared', 'apk-spectrum.js'));
  }
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'tones.js'), 'utf8'), ctx, { filename: 'tones.js' });
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
  vm.runInContext(inline, ctx, { filename: 'index.html' });
  onload();
  return { ctx, els, sources };
}

test('the inline script runs; each tone plays what its label says', () => {
  const { ctx, els, sources } = loadPage();
  assert.equal(els.bottomTitle.textContent, '1 kHz sine');
  els.volSlider = Object.assign(el(), { value: '0.75' });
  vm.runInContext('togglePlay()', ctx);
  assert.equal(vm.runInContext('gainNode.gain.calls[0][1]', ctx), 0.75);   // starts at the slider's level
  assert.equal(sources[0].type, 'sine');
  assert.deepEqual(sources[0].frequency.calls[0].slice(0, 2), ['set', 1000]);
  assert.equal(els.specRate.textContent, (48000).toLocaleString() + ' Hz');
  vm.runInContext('selectTrack(1)', ctx);                // pink noise: a looping buffer, not an oscillator
  assert.equal(sources[1].loop, true);
  assert.ok(sources[1].buffer.data.length > 0);
  vm.runInContext('selectTrack(2)', ctx);                // sweep: ramps to 20 kHz
  assert.deepEqual(sources[2].frequency.calls.map(c => c.slice(0, 2)), [['set', 20], ['ramp', 20000]]);
  assert.equal(els.specFormat.textContent, 'Sweep 20 Hz → 20 kHz');
});

const SHARED = path.join(ROOT, '..', '..', '..', 'WEB.Frontend-Assets', 'SRC', 'FrontEnd', 'shared', 'apk-spectrum.js');

test('the spectrum is the shared apk-spectrum.js, with a local fallback', () => {
  assert.match(html, /<script src="\/FrontEnd\/shared\/apk-spectrum\.js"><\/script>/);
  const fallback = loadPage();                           // no APKSpectrum: the local loop runs
  vm.runInContext('togglePlay()', fallback.ctx);
  assert.equal(vm.runInContext('spectrum', fallback.ctx), null);
});

test('with APKSpectrum present the page hands it the canvas and analyser', { skip: !fs.existsSync(SHARED) }, () => {
  const { ctx } = loadPage({ shared: true });
  let started = null;
  const real = ctx.window.APKSpectrum;
  ctx.window.APKSpectrum = { start: (c, a, o) => { started = o; return { stop() {} }; }, bars: real.bars };
  vm.runInContext('togglePlay()', ctx);
  assert.equal(JSON.stringify(started.colors), JSON.stringify(['#fa2d48', '#ff5e7e', '#00e5ff']));  // vm realm: compare as JSON
  assert.equal(started.background, '#080a0f');
  // The shared geometry matches the old loop: bar width = canvas.width / bins * 2, gap 2.
  const r = real.bars(new Uint8Array([255, 0]), 300, 140, started);
  assert.equal(JSON.stringify(r[0]), JSON.stringify({ x: 0, y: 140 - 140 * 0.9, w: 298, h: 140 * 0.9 }));
});
