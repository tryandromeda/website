Andromeda Core is a Rust library. Use it when your application needs to execute JavaScript and choose which native capabilities scripts can access. You do not need the Andromeda CLI to embed Core.

## Create a project

Install Rust through rustup, then create an application. This example pins the Andromeda and Nova source revisions and uses the repository's toolchain.

```sh
cargo new custom-runtime
cd custom-runtime
rustup toolchain install nightly-2026-10-15
rustup override set nightly-2026-10-15
```

Replace `Cargo.toml` with the following.

```toml
[package]
name = "custom-runtime"
version = "0.1.0"
edition = "2024"

[dependencies]
andromeda-core = { git = "https://github.com/tryandromeda/andromeda", rev = "e5b81020d11b43d9ec46d251ce2daa5a8507d036" }
nova_vm = { git = "https://github.com/load1n9/nova", rev = "1a8d84d74af45e320cdf1951a14f29e6c07e40e9" }
```

## Supply an extension and entry point

Replace `src/main.rs` with this program. It exposes a Rust function through an importable JavaScript module, creates the runtime, and executes a short JavaScript entry point.

```rust
use std::sync::mpsc;

use andromeda_core::{
    Extension, ExtensionModule, ExtensionOp, HostData, Runtime, RuntimeConfig, RuntimeFile,
};
use nova_vm::{
    ecmascript::{Agent, ArgumentsList, JsResult, Value},
    engine::GcScope,
};

fn greet<'gc>(
    _agent: &mut Agent,
    _this: Value,
    _args: ArgumentsList,
    _gc: GcScope<'gc, '_>,
) -> JsResult<'gc, Value<'gc>> {
    println!("Hello from your Rust extension!");
    Ok(Value::Undefined)
}

fn main() {
    let extension = Extension {
        id: "my:greetings",
        dependencies: &[],
        ops: vec![ExtensionOp::new("greet", greet, 0, false)],
        modules: const {
            &[ExtensionModule::new(
                "my:greetings",
                "export const greet = () => __andromeda__.greet();",
            )]
        },
        files: vec![],
        storage: None,
    };

    let (sender, receiver) = mpsc::channel();
    let runtime = Runtime::try_new(
        RuntimeConfig {
            extensions: vec![extension],
            files: vec![RuntimeFile::Source {
                path: "main.js".into(),
                content: "import { greet } from 'my:greetings'; greet();".into(),
            }],
            builtins: vec![],
            no_strict: false,
            verbose: false,
            eventloop_handler: |(), _, _, _| {},
            macro_task_rx: receiver,
            import_map: None,
            module_loader: None,
            pre_tick_hook: None,
            jsx_import_source: None,
        },
        HostData::new(sender),
    )
    .expect("Could not create runtime");

    assert!(runtime.run().result.is_ok(), "Runtime execution failed");
}
```

## Run it

```sh
cargo run
```

JavaScript imports `my:greetings` and calls its `greet` export. The native function prints `Hello from your Rust extension!`.

## Choose capabilities

The example does not install a JavaScript console, filesystem, HTTP client, or worker extension. Core does not automatically provide those globals. Add the extension crates your application needs and supply their declared dependencies.

Core validates extension dependencies during `Runtime::try_new`. Inspect initialization errors and the returned runtime result in your application instead of silently discarding them. The example asserts success only to keep its executable small.

Continue with [custom extensions](/docs/embedding/extensions) or [loaders and host configuration](/docs/embedding/modules).
