# 🎵 AUDIO.AppleMusic — Apple Music Interface & Analyzer

An audio streaming and catalog discovery softapp for `APK.audio` featuring the official Apple MusicKit JS SDK, rich metadata playback, and real-time audio visualization.

## Features

- **MusicKit JS v3 Integration**: Supports Apple Developer Tokens and Apple ID subscriber login for full-track streaming and library browsing.
- **Audio Engineering Test Catalog**: Pre-loaded with reference tracks for audio calibration (Sine Sweeps, Pink Noise, Dynamic Range reference, Stereo Imaging tests).
- **Format & Fidelity Badges**: Highlighting Apple Lossless (ALAC up to 24-bit/192kHz), Spatial Audio with Dolby Atmos, and Apple Digital Master metadata.
- **Real-Time Spectrum Analyzer**: Web Audio API FFT frequency bars & oscilloscope visualizer running directly in the browser canvas.
- **Queue & History**: Manage playback queues, track lists, search results, and volume controls.
- **APK Bus Broadcast**: Publishes now-playing track state and timecode to `APK.audio/Gui/Softapps/Audio/AppleMusic/NowPlaying`.
