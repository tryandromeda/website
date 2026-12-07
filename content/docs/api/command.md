Use `Command` from `andromeda:command` to run another executable. The executable must be available on the host or supplied as a path.

## Capture output

This example runs the current Andromeda executable, so it does not depend on a shell-specific command.

```ts
import { Command } from "andromeda:command";
import { execPath } from "andromeda:process";

const result = await new Command(execPath(), {
  args: ["--version"],
}).output();

console.log(result.stdout);
if (!result.success) throw new Error(result.stderr);
```

`stdout` and `stderr` in this API are strings. Do not pass them through a `TextDecoder` as though they were byte arrays. Results also include exit status fields.

## Configure the child

Options include `args`, `cwd`, `env`, `clearEnv`, and `stdin`, `stdout`, or `stderr` routing. Standard I/O modes are `piped`, `inherit`, and `null`.

Arguments are passed as an argument list. Shell syntax such as pipes and variable expansion needs an explicitly selected shell.

## Long-running processes

`spawn()` returns a `ChildProcess` with a PID, a `status` promise, `kill()`, and `output()`. `outputSync()` runs synchronously and blocks the caller. Select a process lifecycle that fits your host.
