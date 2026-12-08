The reference CLI exposes web-compatible globals and native modules. An embedded runtime exposes only the extensions its Rust host supplies.

## Built-in modules

- [andromeda:fs](/docs/api/file-system) for files, directories, and file handles.
- [andromeda:process](/docs/api/process) for arguments, environment, and signals.
- [andromeda:command](/docs/api/command) for subprocesses.
- [andromeda:tty](/docs/api/tty) for terminal I/O.
- [andromeda:http](/docs/api/serve) for HTTP serving and WebSocket upgrades.
- [andromeda:sockets](/docs/api/sockets) for TCP, TLS, and stream-based sockets.
- [andromeda:sqlite](/docs/api/sqlite) for synchronous SQLite databases and prepared statements.
- [andromeda:ffi](/docs/api/ffi) for native library loading, pointers, and callbacks.
- [andromeda:time](/docs/api/time), [andromeda:cron](/docs/api/cron), [andromeda:window](/docs/api/window), and `andromeda:transpile` for their named capabilities.

## Web globals

The relevant extensions install Fetch, URLs, streams, workers, events, crypto, files, timers, storage, locks, and canvas APIs. Their presence does not imply a browser document, navigation, or DOM.

## Build-dependent APIs

The CLI's HTTP, canvas, window, crypto, FFI, transpile, and storage extensions are controlled by Cargo features. Core alone does not install those APIs. A host must include each extension and its declared dependencies.

## API reference sources

The [extension crates](https://github.com/tryandromeda/andromeda/tree/e5b81020d11b43d9ec46d251ce2daa5a8507d036/crates) contain the TypeScript declarations and implementation for this documentation revision. Use those declarations for the complete option and method signatures. These guides show common usage and implementation-specific behavior rather than claiming complete browser compatibility.
