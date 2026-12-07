Check `andromeda --version` and `andromeda --help` first. These pages describe development source, so an older release may expose a different API.

## A built-in import is missing

Confirm the spelling, such as `andromeda:fs` or `andromeda:http`. In a custom host, confirm that the corresponding extension and its dependencies were supplied. An import map does not add a missing native capability.

## A remote dependency looks stale

```sh
andromeda run --reload main.ts
```

The CLI caches remote source by URL. Pin URLs to immutable revisions when publishing an application.

## JSX does not render

Use `.tsx` or `.jsx`. Set `runtime.jsx_import_source`, map its runtime subpaths, and use an HTML renderer when returning a page. A JSX value is not a `Response` and is not a browser DOM element.

## Configuration changes have no effect

The CLI searches from the entry script's directory toward its parents. Check for a nearer config file. Relative import-map targets use the config directory. Use `andromeda config validate --file andromeda.json` to catch configuration errors.

Malformed config can cause the runner to print an error and fall back to defaults. A valid field is not necessarily an enforced feature; for example, the runner does not enforce `runtime.timeout`.

## A Node.js package fails

Check which built-ins and runtime features it needs. URL loading or an import-map alias does not supply Node.js APIs. Prefer a web-compatible ESM entry when the package provides one.

## The window or canvas fails

Confirm that the build includes the relevant Cargo features and that the host has a working graphics environment. Use [the window guide](/docs/api/window) for the event loop. A headless build can compile without having a usable display.

## Report a bug

Include the exact runtime version, operating system, a small runnable file, its config, and the full error. Remove secrets and unrelated application data from the reproduction.
