Create an empty folder and save this as `main.ts`.

```ts
const message: string = "Hello from Andromeda";
console.log(message);
```

## Run it

Open a terminal in that folder.

```sh
andromeda run main.ts
```

You can also use `andromeda main.ts`. The CLI runs the file without type-checking it. A `.ts` extension does not make invalid values fail a TypeScript type check at runtime.

## Read and write a file

Built-in modules use the `andromeda:` prefix. Add this to your program.

```ts
import { readTextFile, writeTextFile } from "andromeda:fs";

await writeTextFile("hello.txt", "Hello from a file");
console.log(await readTextFile("hello.txt"));
```

Paths here are relative to the process working directory. These calls use the host filesystem in the default reference CLI.

## Start an HTTP server

Save the following as `server.ts` and run `andromeda run server.ts`.

```ts
import { serve } from "andromeda:http";

await serve(() => new Response("Hello from Andromeda"), { port: 8080 });
```

Visit `http://localhost:8080`. Stop the server with Ctrl+C. See [HTTP servers](/docs/api/serve) for routing requests, shutdown, and parallel workers, or [JSX](/docs/jsx) to return a rendered page.
