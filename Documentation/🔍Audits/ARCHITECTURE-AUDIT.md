# 🔍 Architecture audit — AUDIO.AppleMusic (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
A mock-up of an Apple Music player softapp: catalog table, transport, engine panel, Web Audio spectrum view. Six test tones (sine, triangle, pink noise, log sweep) labelled as what they are; no Apple Music connection; nothing published. `index.html`, `tones.js`, `display.json`, `test/`.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| OS shell launcher | `display.json` (`id: Audio_AppleMusic`; no `topic`: nothing is published, the default identity applies) | Conformist |
| WEB.Frontend-Assets | `/FrontEnd/shared/apk-palette.css` | Conformist (shared palette) |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | No references outside the repo apart from the shared palette. |
| Boundary Integrity | 3 | No vendor SDK, no token prompt, no claimed bus bridge. |
| Duplication Control | 2 | Neutrals from the shared palette; the spectrum bar renderer is still local (no shared widget exists yet). |
| Testing & Contracts | 3 | `node --test`: tone maths and labels, and the page run over a stub DOM/Web Audio; the claims the audit found are checked. |
| Change management | 3 | Manifest and page describe what is built. |

Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good — honest everywhere.** README, page and `display.json` say it is a mock-up of test tones that publishes nothing.
2. **Spectrum renderer is local.** `drawVisualizer` in `index.html` is its own ~25-line bar renderer (the same shape is in AUDIO.YouTubeMusic). Waiting on WEB.Frontend-Assets for a shared spectrum widget (handoff filed).

Delivered items: see [🌍Publishing/DELIVERY.md](../%F0%9F%8C%8DPublishing/DELIVERY.md) "Delivered from the 2026-10-30 audit".
