# AUDIO.AppleMusic — Apple Music Interface

A single-page softapp for `APK.audio` laid out as an Apple Music player: catalog table, transport
bar, engine panel and a Web Audio spectrum view. It is a mock-up today: there is no Apple Music
connection (no MusicKit, no sign-in, no token), its six catalog entries are test tones the browser
synthesises (sine, triangle, pink noise, a log sweep) and labelled as such, and it publishes nothing
on the bus. Tests: `node --test`.

- [Principles](Documentation/🏛Philosophy/PRINCIPLES.md) — what it keeps, and where it falls short of what it claims.
- [Architecture](Documentation/🧩Manual and Artifacts/ARCHITECTURE.md) — how it is launched, its parts, and its data flow.
- [Delivery](Documentation/🌍Publishing/DELIVERY.md) — which image carries it and where it lands.

Remote: https://github.com/LikeDotAudio/APK.softapp.AUDIO.AppleMusic

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-10-30 13:06 EDT — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->

**Documents**: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)
