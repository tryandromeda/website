An extension packages native functions, bootstrap sources, and importable JavaScript modules. The Rust host selects extension instances when creating a runtime.

## Extension fields

- `id` is a stable identifier for the extension.
- `dependencies` lists the IDs of extensions the host must also supply.
- `ops` lists native functions installed by `ExtensionOp`.
- `storage` optionally initializes typed state shared by that extension's operations.
- `files` contains bootstrap sources evaluated during initialization.
- `modules` publishes JavaScript module sources (`ExtensionModule::new`) or pure-Rust synthetic modules (`ExtensionModule::native`).

The host must supply required dependencies. The resolver orders them before consumers and rejects missing dependencies, duplicate IDs, cycles, and conflicting module sources.

## Native synthetic modules

Extensions can expose pure-Rust modules directly without shipping JavaScript wrapper files by using `andromeda-native` and `ExtensionModule::native`. The `#[native_module("...")]` and `#[native_class]` macros bind Rust structs and methods onto Nova `EmbedderObject` instances and automatically generate matching `.d.ts` declarations.

## Expose a native function

The [complete embedding example](/docs/embedding) registers a `greet` operation with zero expected arguments. Its `global` flag is false, so the operation is installed on the internal native-operation object rather than directly as a global function.

Its module wrapper exports a public JavaScript function.

```ts
export const greet = () => __andromeda__.greet();
```

Scripts import the public module rather than using the internal object.

```ts
import { greet } from "my:greetings";
greet();
```

The wrapper source belongs to the extension. `__andromeda__` is the host's internal bridge and should not be an application API.

## Work with engine values

Native operations receive Nova's `Agent`, arguments, and a GC scope. Use Nova's rooting and scope APIs when values need to survive allocations or a collection. Do not retain borrowed engine values in unrelated host state.

## Share native state

A storage initializer receives `OpsStorage`. Store a host-owned type there and access it through `ExtensionHostData` from native operations. Per-runtime host state is not automatically shared with workers. Use explicit ownership and synchronization for state crossing threads.

For current examples and exact signatures, see the [extension dependency tests](https://github.com/tryandromeda/andromeda/blob/e5b81020d11b43d9ec46d251ce2daa5a8507d036/crates/core/tests/extension_dependencies.rs).
