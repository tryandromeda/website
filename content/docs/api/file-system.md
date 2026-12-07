Import filesystem operations from `andromeda:fs`. The default reference CLI uses native host files. A build using `virtualfs` selects a different filesystem implementation.

## Text and binary files

```ts
import { readTextFile, writeTextFile, readFile } from "andromeda:fs";

await writeTextFile("message.txt", "Hello");
console.log(await readTextFile("message.txt"));
const bytes = await readFile("message.txt");
console.log(bytes.byteLength);
```

Text helpers use strings. Binary helpers use `Uint8Array`. Sync counterparts such as `readTextFileSync` and `writeFileSync` are also available.

## Directories and metadata

Use `mkdir` or `mkdirSync` to create a directory, `readDir` or `readDirSync` to enumerate it, and `stat` or `statSync` for metadata. `rename`, `copyFile`, and `remove` have synchronous counterparts.

```ts
import { mkdir, readDir, stat } from "andromeda:fs";

await mkdir("output", { recursive: true });
for await (const entry of readDir(".")) {
  console.log(entry.name, entry.isDirectory);
}
console.log(await stat("output"));
```

## File handles

`open` and `create` return file handles for incremental I/O. Close handles when finished. Consult the module's `FsFile` declarations for streams, seeking, and metadata operations.

## Paths and access

Relative paths use the process working directory. A filesystem import is not a permission request; the reference CLI exposes host access. Use [process](/docs/api/process) to inspect the working directory and [embedding](/docs/embedding) to choose capabilities for another host.
