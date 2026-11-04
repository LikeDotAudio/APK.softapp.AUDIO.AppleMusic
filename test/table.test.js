// THE ONE TABLE (ROAD-3494): the test-tone list registers as APKTable
// 'apple-music-tones' (track-table.js on the vendored apk-table, in a stub DOM:
// apk-table-shim.cjs); search narrows rows by matchCatalog; a row click selects.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadApkTable, runInShim, rowsOf } = require('./apk-table-shim.cjs');
const ROOT = path.join(__dirname, '..');

test('the list is APKTable apple-music-tones; a search narrows it, a click selects', () => {
  const { window, document } = loadApkTable(path.join(ROOT, 'vendor/apk-table/apk-table.js'));
  for (const f of ['tones.js', 'track-table.js']) runInShim(window, path.join(ROOT, f));
  const CATALOG = vm.runInContext('CATALOG', window);
  const picked = [];
  const t = window.trackTable(document.createElement('div'), { onSelect: (i) => picked.push(i), isActive: (i) => i === 0 });
  assert.equal(window.APKTable.get('apple-music-tones'), t);
  t.setRows(window.trackRows(CATALOG, null));
  assert.equal(rowsOf(t).length, CATALOG.length);
  assert.equal(rowsOf(t)[0][1], '🎵' + CATALOG[0].title);
  const only = new Set(vm.runInContext('matchCatalog(CATALOG, "pink")', window));
  t.setRows(window.trackRows(CATALOG, only));
  assert.deepEqual(rowsOf(t).map((r) => r[0]), [...only].map((i) => String(i + 1)));
  const tr = t.el.querySelector('tbody').children[0];
  tr.onclick({ target: tr });
  assert.deepEqual(picked, [[...only][0]]);
});

test('index.html loads the vendored table and draws no <table> itself', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /vendor\/apk-table\/apk-table\.js/);
  assert.doesNotMatch(html, /<table|createElement\(['"]table/);
});
