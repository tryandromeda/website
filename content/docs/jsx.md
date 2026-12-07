Andromeda runs TypeScript without a separate transpilation command. It does not type-check your program. Use `.tsx` for TypeScript containing JSX and `.jsx` for JavaScript containing JSX.

## Choose a JSX runtime

JSX creates values by calling a JSX runtime. It does not create browser elements in Andromeda. Select the runtime with `runtime.jsx_import_source` and map its imports.

```json
{
  "runtime": { "jsx_import_source": "preact" },
  "imports": {
    "preact": "https://esm.sh/preact@10.29.8",
    "preact/": "https://esm.sh/preact@10.29.8/",
    "preact-render-to-string": "https://esm.sh/preact-render-to-string@6.8.3?deps=preact@10.29.8"
  }
}
```

The runtime resolves `preact/jsx-runtime` for automatic JSX calls. The prefix can name another compatible JSX runtime or your own implementation. Preact is an example, not a hardcoded requirement.

## Render HTML

Save this as `server.tsx` beside your configuration.

```tsx
import { serve } from "andromeda:http";
import { render } from "preact-render-to-string";

await serve(() => new Response(render(<h1>Hello from JSX</h1>), {
  headers: { "content-type": "text/html; charset=utf-8" },
}), { port: 8080 });
```

Run `andromeda run server.tsx` and open `http://localhost:8080`. Rendering HTML on the server does not make it interactive in the browser. Browser interactions need browser code or an application framework that supplies it.

## Runtime limits

A custom Rust host must enable Core's `jsx` Cargo feature to use JSX parsing. Modules and APIs available to a script depend on its host. TypeScript syntax support follows the selected Nova engine revision; do not assume every TypeScript compiler feature is implemented.
