Use the global `performance` object to measure elapsed work. It comes from the Web extension.

## Elapsed time

```ts
const start = performance.now();
let total = 0;
for (let index = 0; index < 10000; index++) total += index;
console.log(total);
console.log(performance.now() - start);
```

`performance.now()` reports a high-resolution time value suited to measuring elapsed durations. It is not a date or a Unix timestamp.

## Named measurements

Use `performance.mark` and `performance.measure` when organizing named measurements. Clear marks and measures when retaining them is no longer useful.

## Interpret results

A single script run is not a reliable runtime comparison. Record the source revision, build profile, hardware, input sizes, warmup, and repeated measurements. Console output and network variability can dominate a small workload.

The [measurement example](/docs/examples/performance) demonstrates timing without making speed claims. Rust-side profiling uses the repository's separate build features and tooling.
