import { serve } from "andromeda:http";
import { render } from "preact-render-to-string";

await serve(() => new Response(
  render(
    <main>
      <h1>Hello from Andromeda.</h1>
      <p>Your first TypeScript server, with JSX.</p>
    </main>,
  ),
  { headers: { "content-type": "text/html; charset=utf-8" } },
), { port: 8080 });
