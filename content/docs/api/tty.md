Import terminal capabilities from `andromeda:tty`.

```ts
import { stdout, consoleSize } from "andromeda:tty";

stdout.write(new TextEncoder().encode("Hello terminal\n"));
console.log(consoleSize());
```

## Input

`stdin.readLine()` reads a line synchronously. `stdin.read(buffer)` fills bytes asynchronously and returns a byte count or `null` at end of input. `stdin.readable` exposes a byte stream.

## Output

`stdout.write` accepts a string or bytes. `stdout.writeSync` and `stderr.writeSync` write bytes and return a count. Use `console.log` for ordinary formatted messages and these byte APIs when implementing terminal interfaces or piping data.

## Raw mode

`stdin.setRaw` controls raw terminal input. Raw mode delivers keystrokes without normal line processing. The implementation restores terminal state on process exit; still restore it when your interactive mode ends normally.

`consoleSize()` returns columns and rows when a terminal is available. Redirected I/O and noninteractive environments may behave differently from an attached terminal. Do not assume every program runs in an interactive console.
