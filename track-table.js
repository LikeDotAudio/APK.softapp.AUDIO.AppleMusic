// track-table.js — THE ONE TABLE (ROAD-3494) for the test-tone list: an
// APKTable (vendor/apk-table, held to /FrontEnd/shared by check.sh webshared),
// reachable by any script as APKTable.get('apple-music-tones'). Classic
// script after tones.js; CommonJS under Node.

function trackRows(catalog, only) {
  return catalog
    .map((t, i) => ({ index: i, n: i + 1, title: t.title, artist: t.artist, signal: toneLabel(t), time: formatTime(t.durationSec) }))
    .filter((r) => !only || only.has(r.index));
}

function trackTable(host, { onSelect, isActive }) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  return APKTable.create(host, {
    id: 'apple-music-tones',
    editable: false,
    toolbar: false,              // the page's search box narrows it (handleSearch → matchCatalog)
    columns: [
      { key: 'n', label: '#', width: '30px' },
      { key: 'title', label: 'Title', render: (v) => {
        const box = el('div', 'track-name');
        box.appendChild(el('div', 'track-thumb', '🎵'));
        box.appendChild(el('div', '', v));
        return box;
      } },
      { key: 'artist', label: 'Artist' },
      { key: 'signal', label: 'Signal', render: (v) => el('span', 'badge-pill badge-lossless', v) },
      { key: 'time', label: 'Time' },
    ],
    rows: [],
    rowClass: (row) => 'track-row' + (isActive(row.index) ? ' active-track' : ''),
    onSelect: (i, row) => onSelect(row.index),
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { trackRows, trackTable };
}
