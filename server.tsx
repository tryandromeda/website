import { env } from "andromeda:process";
import { readTextFileSync } from "andromeda:fs";
import { App, pwa, renderToString, serveStatic } from "persei";
import { Home } from "./components/Home.tsx";
import { Document } from "./components/Document.tsx";
import { Docs, DocsNotFound } from "./components/Docs.tsx";
import { loadDocs } from "./lib/docs.ts";

const app = new App();
const publicDir = decodeURIComponent(new URL("./public/", import.meta.url).pathname);
const examplesDir = decodeURIComponent(new URL("./examples/", import.meta.url).pathname);
const httpSource = readTextFileSync(`${examplesDir}http/server.tsx`);
const rustSource = readTextFileSync(`${examplesDir}custom-runtime/src/main.rs`);
const httpConfig = readTextFileSync(`${examplesDir}http/andromeda.json`);
const rustConfig = readTextFileSync(`${examplesDir}custom-runtime/Cargo.toml`);
const docsDir = decodeURIComponent(new URL("./content/docs/", import.meta.url).pathname);
const docs = loadDocs(docsDir);

app.use((ctx, next) => {
  if (ctx.path !== "/docs" && !ctx.path.startsWith("/docs/")) return next();
  const slug = ctx.path.slice(5).split("/").filter(Boolean).join("/");
  const canonical = slug === "index" ? "" : slug.endsWith("/index") ? slug.slice(0, -6) : slug;
  const path = canonical ? `/docs/${canonical}` : "/docs";
  if (ctx.path !== path) return ctx.redirect(path, 308);
  const doc = docs.find((item) => item.slug === canonical);
  return ctx.html("<!doctype html>" + renderToString(
    <Document title={doc?.title ?? "Page not found"} description={doc?.description ?? "Find your way through the Andromeda documentation."} docs>
      {doc ? <Docs docs={docs} doc={doc} /> : <DocsNotFound />}
    </Document>,
  ), { status: doc ? 200 : 404 });
});

app.get("/examples/http/server.tsx", (ctx) => ctx.text(httpSource));
app.get("/health", (ctx) => ctx.text("ok"));
app.get("/examples/http/andromeda.json", (ctx) => ctx.text(httpConfig));
app.get("/examples/custom-runtime/src/main.rs", (ctx) => ctx.text(rustSource));
app.get("/examples/custom-runtime/Cargo.toml", (ctx) => ctx.text(rustConfig));
app.use(pwa({
  manifest: {
    name: "Andromeda",
    short_name: "Andromeda",
    description: "A JavaScript and TypeScript runtime powered by Rust and Nova.",
    theme_color: "#040505",
    background_color: "#040505",
    icons: [{ src: "/logo.svg", sizes: "any" }],
  },
  serviceWorker: {
    cacheVersion: "andromeda-web-v20",
    precache: ["/styles.css", "/landing.css", "/logo.svg", "/copy.js", "/galaxy.js", "/fonts/GeistMono-Variable.woff2", "/grain.svg", "/desert-horizon.svg"],
    offlinePage: true,
    rules: [
      { match: "/styles.css", strategy: "stale-while-revalidate", cacheName: "static" },
      { match: "/landing.css", strategy: "stale-while-revalidate", cacheName: "static" },
      { match: "/galaxy.js", strategy: "stale-while-revalidate", cacheName: "static" },
      { match: "/fonts/GeistMono-Variable.woff2", strategy: "cache-first", cacheName: "static" },
      { match: "/logo.svg", strategy: "cache-first", cacheName: "static" },
      { match: "/andromeda.svg", strategy: "cache-first", cacheName: "static" },
    ],
  },
}));
app.use(serveStatic({ root: publicDir }));
app.get("/", (ctx) => ctx.html("<!doctype html>" + renderToString(
  <Document title="Andromeda" description="Run JavaScript and TypeScript with familiar web APIs, or embed Andromeda in Rust and build a runtime with your own extensions.">
    <Home />
  </Document>,
)));

await app.listen({
  hostname: "0.0.0.0",
  port: Number(env.get("PORT") ?? "8000"),
  onListen: ({ hostname, port }) => {
    console.log(`Listening on http://${hostname}:${port}`);
  },
});
