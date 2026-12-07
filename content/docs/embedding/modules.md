`RuntimeConfig` controls entry sources, selected extensions, module loading, JSX, and event-loop hooks. The reference CLI is one configuration of these pieces, not a requirement for every host.

## Entry sources

`RuntimeFile::Source` accepts a diagnostic path and an in-memory source string. `RuntimeFile::Local` identifies a local entry file. A source path also provides context when resolving relative imports.

## Module loaders

The `ModuleLoader` trait supplies `load_module`, `resolve_specifier`, `module_exists`, and `supported_extensions`. It must be `Send + Sync`.

Core exports `FileSystemModuleLoader`, `HttpModuleLoader`, and `CompositeModuleLoader`. A composite combines multiple policies. `RuntimeConfig.module_loader` accepts an optional `Arc<dyn ModuleLoader>`.

For example, in the configuration of an existing host, select a filesystem loader with

```rust
module_loader: Some(std::sync::Arc::new(
    andromeda_core::FileSystemModuleLoader::new("."),
)),
```

This is one field of `RuntimeConfig`, not a complete Rust program. Providing a filesystem loader is not a filesystem sandbox. Implement and test the resolver policy your application requires.

## Extension modules

Extension-provided modules resolve through the selected extension set. A custom extension can publish an in-memory specifier such as `my:greetings` without downloading it. A module specifier is separate from the extension's dependency ID, even when a host chooses the same string for both.

## Event loop

A channel connects `HostData` to the runtime's macro-task receiver. `eventloop_handler` processes host-defined tasks. `pre_tick_hook` lets the host do work before the runtime blocks. Extensions that depend on asynchronous native I/O may also need the corresponding native execution environment, such as a Tokio runtime.

## Workers and JSX

Configure `WorkerProfile` explicitly when selecting the Workers extension. Do not assume arbitrary host state, module policies, or capabilities are inherited.

For JSX, enable Core's `jsx` Cargo feature and set `jsx_import_source`. Map or load the matching runtime modules. See [TypeScript and JSX](/docs/jsx).
