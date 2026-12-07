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

Missing keys return `null`. The API also provides `length`, `key(index)`, and `clear()`.

## Persistence and scope

The current native implementation backs localStorage with SQLite under the system temporary directory in `andromeda_storage/local_storage`. It can persist across runtime runs, but operating-system temporary-file cleanup can remove it.

Session storage uses an in-memory database rather than persistence across processes. These stores are host-provided storage, not browser tabs or browser-origin partitions. Do not assume per-website isolation or use temporary storage as your only durable database.

The default CLI `storage` feature enables this extension. Custom hosts must supply it explicitly.
