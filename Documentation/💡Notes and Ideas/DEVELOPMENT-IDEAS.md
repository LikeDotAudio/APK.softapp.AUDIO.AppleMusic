# Development ideas — AUDIO.AppleMusic

These are directions that the code and notes show. They are not a plan. Plans live only in the root `roadmap.htm`.

- **One adapter for MusicKit.** The Architecture page says that all MusicKit calls go in one module. No other code would name `MusicKit`.
- **A signed token from the node.** A developer token is a server-signed JWT from node configuration. It is never typed into the page.
- **Now playing on the bus.** A documented, versioned payload through `apk-bus.js`. Only then does the manifest get a topic.
- **A player that is honest first.** The layout exists so that the real player has a place. Until then the labels name only what sounds.
- **Shared parts.** The spectrum drawing and the table come from `FrontEnd/shared`. The page keeps only a small fallback loop.
