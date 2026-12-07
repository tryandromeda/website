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
