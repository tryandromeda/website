Import `cron` from `andromeda:cron` to schedule a named callback.

## Schedule a task

```ts
import { cron } from "andromeda:cron";

await cron("hourly-report", "0 * * * *", () => {
  console.log("An hour boundary was reached");
});
```

String schedules use five-field Unix cron syntax. The implementation schedules using UTC. Do not assume the host's local timezone.

## Cancel a schedule

```ts
import { cron } from "andromeda:cron";

const controller = new AbortController();
setTimeout(() => controller.abort(), 5000);
await cron("example", "* * * * *", {
  signal: controller.signal,
}, () => console.log("Scheduled callback"));
```

The returned promise represents the cron job lifecycle, not one execution. An abort signal stops the schedule.

## Structured schedules and retries

The schedule can also be an object with minute, hour, dayOfMonth, month, and dayOfWeek fields. Expressions can be exact values or ranges with an `every` step. Options include `backoffSchedule` for retry delays. Use [timers](/docs/api/time) for simple elapsed-time delays rather than calendar scheduling.
