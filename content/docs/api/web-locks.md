The Web Locks extension supplies `navigator.locks`. It coordinates asynchronous work through named shared or exclusive locks.

## Hold a lock for an operation

```ts
await navigator.locks.request("update-record", async (lock) => {
  console.log(lock.name, lock.mode);
});
```

A lock is held for the callback's lifetime, including its returned promise. Work started without returning or awaiting it can outlive the lock.

## Request options

Options include `mode`, `ifAvailable`, `steal`, and `signal`. A shared lock allows compatible shared holders. An `ifAvailable` request can call back with `null` if the lock cannot be granted immediately; handle that case.

The current implementation takes the callback second and options third. This differs from the browser API and the current TypeScript declaration's options overload. Use the implemented order shown here with this runtime revision.

```ts
await navigator.locks.request("update-record", (lock) => {
  if (!lock) return;
  console.log("Acquired");
}, { ifAvailable: true });
```

`query()` returns held and pending lock information.

## Scope

The current extension creates a manager in host storage for each runtime installation. Do not assume the default worker profile shares that manager across independent worker runtimes or processes. Use a mechanism with the appropriate scope when coordinating database writes or multiple processes.
