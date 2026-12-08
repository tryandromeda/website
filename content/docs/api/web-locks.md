The Web Locks extension supplies `navigator.locks`. It coordinates asynchronous work through named shared or exclusive locks.

## Hold a lock for an operation

```ts
await navigator.locks.request("update-record", async (lock) => {
  console.log(lock.name, lock.mode);
});
```

A lock is held for the callback's lifetime, including its returned promise. Work started without returning or awaiting it can outlive the lock.

## Request options

Options include `mode`, `ifAvailable`, `steal`, and `signal`. A shared lock allows compatible shared holders while preserving FIFO fairness behind queued exclusive requests. An `ifAvailable` request passes `null` to the callback if the lock cannot be granted immediately; handle that case.

```ts
await navigator.locks.request("update-record", { ifAvailable: true }, (lock) => {
  if (!lock) return;
  console.log("Acquired");
});
```

Validation errors (such as names starting with `-`, incompatible option combinations, or an aborted `signal`) reject the returned promise asynchronously per the W3C Web Locks specification.

`query()` returns `{ held, pending }` snapshots with lock `name`, `mode`, and `clientId`.

## Scope

The native lock registry coordinates locks across the main runtime and Web Workers within the same process. It does not coordinate across separate OS processes. Use an external locking mechanism when coordinating multiple processes.
