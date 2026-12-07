Andromeda supports ES modules. Use relative paths for your own files, URL imports for remote code, and named built-ins for host capabilities.

```ts
import { readTextFile } from "andromeda:fs";
import { greet } from "./greet.ts";
```

## Map names to URLs

Create `andromeda.json` in your project.

```json
{
  "imports": {
    "preact": "https://esm.sh/preact@10.29.8",
    "preact/": "https://esm.sh/preact@10.29.8/",
    "@app/": "./src/"
  }
}
```

Exact mappings replace a specifier. Prefix mappings ending in `/` replace the matching prefix. Relative targets resolve from the config directory, not from every importing file.

## Scoped maps and additional files

`scopes` supplies maps for modules under a specific URL prefix. `import_map_files` lists additional map files. Inspect conflicting mappings carefully; prefer one project map until you need overrides.

The config also accepts `integrity` metadata. Its presence alone is not a statement that every loader enforces it. Check your selected loader before relying on content verification.

## Caching

The reference CLI caches downloaded HTTP module source. After changing code at an unchanged URL, use

```sh
andromeda run --reload main.ts
```

`ANDROMEDA_DIR` changes the cache root; remote modules live in its `remote` subdirectory. Otherwise the CLI uses the platform cache directory. Pin dependency URLs to a release or commit when you need repeatable imports.

## Compatibility

An import map resolves names. It does not implement Node.js built-ins, CommonJS, package lifecycle scripts, or every npm API. Use ESM dependencies whose required JavaScript and web APIs exist in your host.

A custom Rust host selects its own [module loaders](/docs/embedding/modules) and may allow no remote imports at all.
