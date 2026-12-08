The Cache Storage extension exposes global `caches` and named caches containing Request/Response pairs.

## Store a response

```ts
const cache = await caches.open("example-docs");
const request = new Request("https://example.com/greeting");
await cache.put(request, new Response("Hello", {
  headers: { "content-type": "text/plain" },
}));
const response = await cache.match(request);
console.log(await response?.text());
await caches.delete("example-docs");
```

## Cache operations

Caches support matching entries, storing responses, listing keys, and deleting entries. CacheStorage opens, lists, matches across, and deletes named caches. A cached response is distinct from the CLI's module-source cache.

## Persistence and boundaries

The native implementation stores `cache_storage.db` in the runtime's storage directory, persisting request metadata, response headers, and binary response bodies. It is not an automatic HTTP cache and does not imply a service-worker lifecycle or browser-origin isolation.

Choose cache names and lifecycle rules for your application. Temporary-directory cleanup can remove data. Use a database with an explicit durable location when data must survive such cleanup.

This extension is selected by the reference CLI's default `storage` feature.
