Import process APIs from `andromeda:process`.

```ts
import { args, cwd, env, version } from "andromeda:process";

console.log(version);
console.log(cwd());
console.log(args);
console.log(env.get("APP_MODE"));
```

## Arguments

`args` contains the arguments after the script path.

```sh
andromeda run main.ts first second
```

In this invocation, `args` contains `first` and `second`. It does not include the executable or script path.

## Environment

`env.get`, `env.set`, `env.remove`, and `env.keys` read and modify the process environment exposed by the host. Treat missing values as absent; do not assume a variable is set on every platform.

```ts
import { env } from "andromeda:process";

const port = Number(env.get("PORT") || "8080");
console.log(port);
```

## Executable and exit

`execPath()` returns the runtime executable path. `exit(code)` terminates the program with the requested status.

## Signals

`addSignalListener` and `removeSignalListener` register and remove callbacks for supported signals. Availability and delivery vary by operating system. Keep a reference to the callback when removing it.
