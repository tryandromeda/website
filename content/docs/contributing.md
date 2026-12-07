Contribute a focused bug fix, a small example, an extension, or a documentation correction through the [Andromeda repository](https://github.com/tryandromeda/andromeda).

## Start with a reproduction

Include a small script that demonstrates the problem, the expected result, the actual result, your operating system, and the runtime version. For standards behavior, link the relevant standard section or a Web Platform Test.

## Work in the right crate

- `crates/core` contains the engine host, modules, extension installation, and runtime loop.
- `crates/ext-*` contain individual native capabilities and their JavaScript or TypeScript wrappers.
- `crates/cli` contains the reference application, config, commands, and module caching.

A new native API generally belongs in an extension rather than Core. Include dependencies in the extension's declared dependency IDs.

## Verify the change

Run formatting and the affected package's checks and tests. Add a regression for a meaningful behavior change. Native window, networking, and filesystem changes should be exercised in an appropriate environment.

```sh
cargo fmt --all --check
cargo test --locked -p andromeda-core
```

Replace the test target with the package you changed. See [building](/docs/building) and [testing](/docs/testing) for setup.

## Keep documentation accurate

Describe implemented behavior, including differences from standard APIs. Avoid promises about performance, security, compatibility, or completeness that are not supported by a reproducible check.
