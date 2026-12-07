Andromeda runs JavaScript and TypeScript using the Nova engine. You can run a script with its command-line tool or embed the engine in a Rust application.

## Choose a starting point

- [Install the CLI](/docs/installation) to run scripts and try the built-in APIs.
- [Write your first program](/docs/quick-start) with TypeScript.
- [Embed Andromeda](/docs/embedding) to choose the extensions available to your scripts.

## Core, extensions, and the CLI

Core manages JavaScript execution, modules, and the event loop. Extension crates supply capabilities such as console output, HTTP, files, and workers. The reference CLI combines a selection of those extensions into a runnable application.

A custom Rust host does not automatically expose everything the CLI provides. Its host selects the extensions, their configuration, and module loaders.

## About these docs

These pages describe the 0.2 development source. Installed release binaries can differ. Use `andromeda --version` to check your version and `andromeda --help` to see its commands.

The examples use named built-in imports such as `andromeda:fs`. Older examples using an `Andromeda` global need [migration](/docs/migration). TypeScript runs without a type-checking step. Andromeda does not provide a browser DOM or guarantee compatibility with every Node.js package.
