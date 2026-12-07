The Time extension installs global timer functions and exports `sleep` from `andromeda:time`.

## Await a delay

```ts
import { sleep } from "andromeda:time";

await sleep(100);
console.log("The delay finished");
```

Durations are expressed in milliseconds. A delay schedules work; it is not a guarantee of exact timing under load.

## Schedule callbacks

```ts
const timeout = setTimeout(() => console.log("Later"), 100);
clearTimeout(timeout);

const interval = setInterval(() => console.log("Tick"), 1000);
setTimeout(() => clearInterval(interval), 3100);
```

Clear intervals when they are no longer needed. Active timers can keep the runtime's event loop occupied.

## Embedding

Supply `TimeExt` and its declared dependencies when timers are needed in a custom host. For repeated calendar schedules, see [cron](/docs/api/cron). For measuring elapsed time, use [performance](/docs/api/performance).
