Measure the operation you want to understand and print after measuring it.

```ts
const start = performance.now();
let total = 0;
for (let value = 0; value < 100000; value++) total += value;
const elapsed = performance.now() - start;
console.log({ total, elapsed });
```

## Run

Save as `main.ts`, then use `andromeda run main.ts`. The elapsed value is in milliseconds. Results vary with hardware, build, and other work on the machine.

## Compare carefully

This is a timing example, not a benchmark suite. For comparisons, keep inputs and build profiles consistent, repeat measurements, and report the runtime revision. Do not use one small loop to claim overall application or runtime performance.

See [performance timing](/docs/api/performance) for the API.
