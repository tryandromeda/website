`console` is a global supplied by the Console extension. It does not require an import in the reference CLI.

```ts
console.log("Hello", { runtime: "Andromeda" });
console.warn("A warning");
console.error("An error");
```

## Inspect and measure

Use `console.dir` for values, `console.table` for tabular data, and `console.group` with `console.groupEnd` to organize output. `console.count` tracks a named counter.

```ts
console.time("work");
const values = [1, 2, 3].map((value) => value * 2);
console.log(values);
console.timeEnd("work");
```

## Assertions

`console.assert` is a console reporting tool. Use a thrown `Error` in an assertion script when a failed condition must fail the process.

## Embedding

Add `ConsoleExt::new_extension()` from `andromeda-ext-console` to your host's extension list. Core does not automatically install a console. See [embedding](/docs/embedding).
