The current CLI does not have an `andromeda test` command. You can run assertion scripts as normal programs and use Rust tests when contributing to the runtime.

## Test a script

Save this as `check.ts`.

```ts
function assert(value: unknown, message: string) {
  if (!value) throw new Error(message);
}

const url = new URL("https://example.com/?page=2");
assert(url.searchParams.get("page") === "2", "Expected page 2");
console.log("Passed");
```

Run it with `andromeda run check.ts`. An uncaught failure makes the program fail. Add checks for observable behavior rather than duplicating implementation details.

## Test a runtime change

From an Andromeda source checkout, run the relevant package's tests.

```sh
cargo test --locked -p andromeda-core
cargo test --locked -p andromeda-ext-streams
cargo fmt --all --check
```

Some extension tests create a standalone host. Tests that need graphics, networks, or platform libraries have additional environment requirements.

## Web Platform Tests

The repository contains WPT tooling and a `tests/wpt` submodule. Initialize it when working with that suite and inspect its tool help for the current invocation.

```sh
git submodule update --init tests/wpt
cargo run --bin wpt -- --help
```

A set of passing examples is not a claim of full web-standard conformance. Include a focused regression for changed semantics.
