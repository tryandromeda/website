Import `serve` from `andromeda:http`. A handler receives a `Request` and returns a `Response` or a promise of one.

```ts
import { serve } from "andromeda:http";

await serve((request) => {
  const path = new URL(request.url).pathname;
  if (path === "/") return new Response("Hello");
  return new Response("Not found", { status: 404 });
}, { port: 8080 });
```

## Server options

The defaults are hostname `127.0.0.1` and port `8080`. Use `hostname: "0.0.0.0"` when the server must listen on all IPv4 interfaces. An `onListen` callback receives the bound hostname and port.

The API also accepts one options object containing `handler`. The returned promise follows the running server, so `await serve(...)` keeps the program serving until it stops.

## Shutdown and errors

Provide `signal` to stop serving through an `AbortController`. `onError` handles connection-processing errors and returns a response.

## TLS

Supply PEM strings through `key` and `cert` for HTTPS. Read certificate files explicitly before calling `serve`; the fields are certificate contents, not file paths.

## Parallel serving

```ts
import { serve } from "andromeda:http";

await serve(() => new Response("Hello"), {
  port: 8080,
  parallel: 4,
  entry: import.meta.url,
});
```

`parallel` creates additional worker instances of the entry script and uses port reuse. The entry script runs in each worker, so initialization and in-memory state are per worker. This is not a shared-memory application server. Platform support for port reuse matters.

See [WebSockets](/docs/api/websocket) for HTTP upgrades and [TypeScript and JSX](/docs/jsx) for rendering HTML.
