[Persei](https://github.com/tryandromeda/persei) is a TypeScript web framework built on Andromeda's HTTP, filesystem, and Web Crypto APIs. Add it to your `andromeda.json` import map to import it directly with no package installation step.

```json
{
  "runtime": {
    "jsx_import_source": "preact"
  },
  "imports": {
    "persei": "https://raw.githubusercontent.com/tryandromeda/persei/main/mod.ts",
    "preact": "https://esm.sh/preact@10.29.8",
    "preact/": "https://esm.sh/preact@10.29.8/"
  }
}
```

## App and Router

`App` extends `Router` with request context creation, error handling, pending cookie serialization, and `listen()` backed by [andromeda:http](/docs/api/serve).

```tsx
import { App, Router } from "persei";

const api = new Router();
api.get("/users/:id", (ctx) => ctx.json({ id: ctx.params.id }));
api.get("/files/*path", (ctx) => ctx.text(ctx.params.path));

const app = new App();
app.use("/api", api);
app.get("/", (ctx) => ctx.text("Hello from Persei"));

app.onError((err, ctx) => {
  console.error(err);
  return ctx.status(500).json({ error: "Something went wrong" });
});

await app.listen({ hostname: "0.0.0.0", port: 8080 });
```

`Router` supports `.get()`, `.post()`, `.put()`, `.patch()`, `.delete()`, `.all()`, and `.route(method, pattern, ...handlers)`. Contiguous route blocks compile into method-partitioned segment tries so static and parameterized paths match without linear scanning. Use `.use(mw)` for global middleware, `.use("/prefix", mw)` for path-prefixed middleware, and `.use("/prefix", subRouter)` to mount a sub-router with the prefix stripped.

Call `app.fetch(request)` directly in tests without binding a socket.

## Context

Every middleware and route handler receives `(ctx, next)`.

- **Request properties**: `ctx.req`, `ctx.url`, `ctx.method`, `ctx.path` (rewritten inside mounted sub-routers), `ctx.query` (`URLSearchParams`), `ctx.params`, `ctx.state`, and `ctx.cookies` (`CookieJar`).
- **Response builders**: `ctx.status(code)` and `ctx.header(name, value)` chain before `ctx.json(data)`, `ctx.text(body)`, `ctx.html(body)`, `ctx.jsx(vnode)`, `ctx.noContent(status)`, or `ctx.redirect(location, status)`.
- **Validation**: `ctx.validatedJson(schema)`, `ctx.validatedForm(schema)`, and `ctx.validatedQuery(schema)` parse and validate request inputs, throwing a `400` `ValidationError` with structured `issues` on failure.

## File-based routing

`fileRoutes(app, { routesDir })` scans a directory and registers routes automatically.

```ts
import { App, fileRoutes } from "persei";

const app = new App();
await fileRoutes(app, { routesDir: "./routes" });
```

- `routes/index.tsx` maps to `/`, `routes/users/[id].tsx` maps to `/users/:id`, and `routes/docs/[...slug].tsx` maps to `/docs/*slug`.
- Export a default Preact component to handle `GET`, or export a `handler` object (`{ GET, POST, PUT, PATCH, DELETE }`) for custom methods.
- Special files in any directory apply to that subtree: `_layout.tsx` wraps rendered pages, `_middleware.ts` runs before handlers, `_error.tsx` catches thrown errors, and `_404.tsx` renders unmatched paths.

## Preact SSR and islands

Render JSX on the server with `ctx.jsx(vnode)` or `renderToString(vnode)`. For interactive browser components, place island modules in an `islands/` directory and build them at startup.

```ts
import { App, buildIslands, defineIslands, hydrationRuntime, serveStatic } from "persei";

const manifest = await buildIslands("./islands", {
  outDir: "./public/assets",
  publicPath: "/assets",
});
const islands = await defineIslands("./islands", { manifest });

const app = new App();
app.use(serveStatic({ root: "./public/assets", prefix: "/assets" }));
```

`buildIslands()` transpiles each island to a content-hashed ES module and writes `manifest.json` (in `serve()` workers it reuses the existing manifest automatically). Pass `loadAssetManifest(path)` to load a prebuilt manifest in production, include `hydrationRuntime(manifest)` in your document `<head>`, and render `<islands.MyComponent prop="value" />` inside any server-rendered page.

## Middleware and security

Persei includes composable middleware for common web application needs.

- `logger()` logs `METHOD path -> status (Nms)` for each request.
- `cors({ origin, methods, headers, credentials })` answers `OPTIONS` preflights and sets CORS headers.
- `csrf({ allowedOrigins })` verifies `Origin` or `Referer` on state-changing methods (`POST`, `PUT`, `PATCH`, `DELETE`).
- `bodyLimit(maxBytes)` rejects request bodies exceeding the configured byte limit with `413`.
- `rateLimit({ store, rules })` enforces per-client budgets using `MemoryRateLimitStore` or a custom store (such as one backed by [andromeda:sqlite](/docs/api/sqlite)). Use `clientIp(ctx)` to resolve the client address.
- `session({ secret, store, cookieName, maxAge })` manages signed session cookies with `MemorySessionStore` or a custom store. Low-level helpers `parseCookies`, `serializeCookie`, `signValue`, and `unsignValue` are also exported.

## Auth

Persei ships session-backed authentication, password hashing, route guards, and OAuth 2.0 with PKCE (`S256`).

```ts
import { App, auth, githubProvider, oauth2Routes, requireAuth, requireRole, session, signIn, signOut } from "persei";

const app = new App();
app.use(session({ secret: "your-secret" }));
app.use(auth({ loadUser: (id) => findUserById(id) }));

app.use("/auth/github", oauth2Routes({
  provider: githubProvider({
    clientId: "...",
    clientSecret: "...",
    redirectUri: "http://localhost:8080/auth/github/callback",
  }),
  cookieSecret: "oauth-cookie-secret",
  onSuccess: async ({ profile, ctx }) => {
    const user = await upsertUser(profile);
    await signIn(ctx, user.id);
    return ctx.redirect("/");
  },
}));

app.get("/me", requireAuth(), (ctx) => ctx.json(ctx.state.user));
app.get("/admin", requireRole("admin"), (ctx) => ctx.text("Admin"));
app.post("/logout", async (ctx) => {
  await signOut(ctx);
  return ctx.redirect("/");
});
```

- **Passwords**: `hashPassword(password)`, `verifyPassword(password, hash)`, and `needsRehash(hash)` use Web Crypto `PBKDF2-SHA512` with random salts and constant-time comparison (`timingSafeEqual`).
- **Session auth**: `auth({ loadUser })` hydrates `ctx.state.user` from the session, `signIn(ctx, userId)` regenerates the session ID to prevent fixation, and `signOut(ctx)` destroys the session.
- **Guards**: `requireAuth({ redirectTo })` rejects unauthenticated requests with `401` or redirects browser `GET` requests with `?next=...`. `requireRole(roleOrPredicate)` checks roles or custom predicates and returns `403` when denied.
- **OAuth 2.0**: Built-in presets `githubProvider`, `googleProvider`, and `discordProvider` work with `oauth2Routes()`, which mounts `GET /login` and `GET /callback` with signed state cookies and PKCE `S256`.

## Static files, Markdown, and errors

- `serveStatic({ root, prefix, index, maxAgeSeconds, directoryListing })` serves files with MIME type detection, HTTP `Range` (`206`) support, and optional directory listings.
- `renderMarkdown(source)` converts Markdown strings to HTML on the server.
- Error helpers `badRequest`, `unauthorized`, `forbidden`, `notFound`, `conflict`, `unprocessable`, `tooManyRequests`, and `internalError` construct `HttpError` instances that `App` serializes with matching HTTP status codes.

## PWA

`pwa({ manifest, serviceWorker })` mounts `/manifest.webmanifest` and `/sw.js` with configurable precaching, caching strategies (`cache-first`, `network-first`, `stale-while-revalidate`), and offline fallback pages. Render `<PwaManifest title="..." themeColor="..." icon="..." />` inside `<head>` to emit the manifest link and theme meta tags.

See the [Persei GitHub repository](https://github.com/tryandromeda/persei) for full examples including the [Lists app](https://andromeda-list.fly.dev/) and Pixel app.
