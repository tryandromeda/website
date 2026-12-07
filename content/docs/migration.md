The 0.2 source separates Core, extension crates, and the reference CLI. The CLI's native APIs use named modules rather than a single `Andromeda` namespace.

## Change native imports

```ts
import { readTextFile, writeTextFile } from "andromeda:fs";
import { args, cwd, env } from "andromeda:process";
import { serve, upgradeWebSocket } from "andromeda:http";
import { Command } from "andromeda:command";
import { sleep } from "andromeda:time";
import { cron } from "andromeda:cron";
import { createWindow, mainloop } from "andromeda:window";
```

Replace calls such as `Andromeda.readTextFile` with the imported function. Standard web APIs such as `fetch`, `URL`, `ReadableStream`, and `crypto` remain globals when their extensions are selected.

## Check your CLI commands

Older documentation described formatter, linter, task, and bundle commands. The current CLI command list is smaller. Use [the CLI reference](/docs/cli-reference), and inspect `andromeda --help` for your installed version.

## Filesystem behavior

The default reference CLI now selects the native filesystem extension. The optional `virtualfs` feature selects virtual filesystem behavior instead. Do not assume that a pathname refers to host disk when running a custom build.

## Embedding changes

Hosts supply `RuntimeConfig`, a channel-backed `HostData`, and a list of extensions. Extensions have stable IDs, dependency IDs, native operations, bootstrap files, and importable modules. Use `Runtime::try_new` to receive startup errors instead of assuming initialization succeeds.

See [embedding](/docs/embedding) and [custom extensions](/docs/embedding/extensions) for a complete example. Dependencies and worker profiles must be selected explicitly by the host.
