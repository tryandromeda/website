Build from source when developing Andromeda or using APIs newer than the latest release. Install Git and Rust through rustup. Native builds also need a platform C/C++ toolchain and the libraries required by enabled features.

## Build the CLI

```sh
git clone https://github.com/tryandromeda/andromeda.git
cd andromeda
rustup show
cargo build --locked -p andromeda
```

The repository's `rust-toolchain.toml` selects its toolchain. Prefer it over an unrelated system Rust version.

```sh
cargo run -p andromeda -- run examples/fizzbuzz.ts
```

## Feature selection

The CLI's defaults enable canvas, crypto, FFI, JSX, HTTP serving, storage, transpile, and native windows. A smaller CLI build can disable those optional features.

```sh
cargo build --locked -p andromeda --no-default-features
```

Other extensions are still part of that reference profile. Disabling default features does not create a bare engine or a sandbox. For an application that selects each capability, [embed Core](/docs/embedding).

The `virtualfs` feature opts into the virtual filesystem and also enables storage. Without it, the CLI uses the host filesystem.

## Build extension crates

```sh
cargo check --locked -p andromeda-core
cargo test --locked -p andromeda-ext-console
```

Canvas and window builds require graphics support at runtime. Successful compilation does not verify GPU rendering or desktop event handling on every platform.
