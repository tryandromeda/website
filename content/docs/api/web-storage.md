`localStorage` and `sessionStorage` are globals supplied by the Local Storage extension. They store string keys and string values.

```ts
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));
localStorage.removeItem("theme");
```

## Values

Serialize structured data explicitly.

```ts
sessionStorage.setItem("preferences", JSON.stringify({ compact: true }));
const saved = sessionStorage.getItem("preferences");
console.log(saved === null ? null : JSON.parse(saved));
```

Missing keys return `null`. The API also provides `length`, `key(index)`, `clear()`, and direct property access (`localStorage.theme = "dark"`, `delete localStorage.theme`).

## Persistence and scope

The native implementation backs `localStorage` with SQLite (`local_storage.db` in the runtime's storage directory) paired with an in-memory read cache synchronized across connections. Operating-system temporary-file cleanup can remove the default storage directory.

`sessionStorage` is stored purely in memory for the lifetime of the runtime rather than persisted across processes. These stores are host-provided storage, not browser tabs or browser-origin partitions. Do not assume per-website isolation or use temporary storage as your only durable database.

The default CLI `storage` feature enables this extension. Custom hosts must supply it explicitly.
