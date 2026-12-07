Web Storage stores strings. Serialize a preference object before saving it.

```ts
const key = "andromeda-example-preferences";
localStorage.setItem(key, JSON.stringify({ compact: true }));
const saved = localStorage.getItem(key);
if (saved !== null) console.log(JSON.parse(saved));
localStorage.removeItem(key);
```

## Run

Save the code as `main.ts` and run `andromeda run main.ts` with storage support enabled.

The example removes only its own key. Avoid `localStorage.clear()` when unrelated scripts might use the same host storage.

## Persistence

The current native store lives under the system temporary directory and is not partitioned like browser-origin storage. Use [SQLite](/docs/api/sqlite) at an explicit path for durable application records. See [Web Storage](/docs/api/web-storage) for the implementation's scope.
