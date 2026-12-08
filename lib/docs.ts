import { readTextFileSync } from "andromeda:fs";
import { renderMarkdown } from "persei";
import { escapeHtml, highlight } from "./highlight.ts";

export interface Doc {
  slug: string;
  title: string;
  section: string;
  description: string;
  html: string;
  headings: { id: string; title: string }[];
}

const pages = [
  ["", "Introduction", "Getting started", "What Andromeda is and where to begin."],
  ["installation", "Installation", "Getting started", "Install the CLI and run your first command."],
  ["quick-start", "Your first program", "Getting started", "Run TypeScript and use a built-in API."],
  ["configuration", "Configuration", "Getting started", "Configure JSX, imports, and runtime options."],
  ["cli-reference", "CLI reference", "Getting started", "Commands available in the current reference CLI."],
  ["jsx", "TypeScript and JSX", "Guides", "Run TypeScript and choose a JSX runtime."],
  ["api/import-maps", "Modules and import maps", "Guides", "Resolve local, remote, and built-in imports."],
  ["migration", "Migrating to 0.2", "Guides", "Move from global APIs to extension modules."],
  ["building", "Building from source", "Guides", "Build the CLI and choose its features."],
  ["testing", "Testing", "Guides", "Check your scripts and contribute regression tests."],
  ["troubleshooting", "Troubleshooting", "Guides", "Diagnose imports, configuration, and runtime errors."],
  ["faq", "FAQ", "Guides", "Compatibility, capabilities, and project status."],
  ["contributing", "Contributing", "Guides", "Make and verify a focused contribution."],
  ["embedding", "Embed Andromeda", "Rust embedding", "Create a runtime inside a Rust application."],
  ["embedding/extensions", "Custom extensions", "Rust embedding", "Expose native operations and importable modules."],
  ["embedding/modules", "Loaders and host configuration", "Rust embedding", "Choose module loading and host behavior."],
  ["api", "API overview", "APIs", "Understand globals, built-in modules, and extension availability."],
  ["api/console", "Console", "APIs", "Print messages, inspect values, and measure work."],
  ["api/file-system", "File system", "APIs", "Read and write host files with andromeda:fs."],
  ["api/process", "Process", "APIs", "Arguments, environment, working directory, and signals."],
  ["api/command", "Subprocesses", "APIs", "Run commands and collect their output."],
  ["api/tty", "Terminal I/O", "APIs", "Read standard input and write terminal output."],
  ["api/serve", "HTTP servers", "APIs", "Serve requests, configure TLS, and use parallel workers."],
  ["api/websocket", "WebSockets", "APIs", "Connect as a client or upgrade an HTTP request."],
  ["api/fetch", "Fetch", "APIs", "Make HTTP requests with Request, Response, and Headers."],
  ["api/sockets", "Sockets and TLS", "APIs", "Open stream-based connections and accept TCP clients."],
  ["api/streams", "Web Streams", "APIs", "Read, write, transform, and transfer streams."],
  ["api/compression", "Compression and text streams", "APIs", "Compress bytes and encode or decode streamed text."],
  ["api/workers", "Workers and messaging", "APIs", "Run module workers and transfer data."],
  ["api/url", "URLs and patterns", "APIs", "Use URL, URLSearchParams, and URLPattern."],
  ["api/web", "Events and web utilities", "APIs", "Events, abort signals, encoding, and structured cloning."],
  ["api/file", "Blob, File, and FormData", "APIs", "Work with binary data and multipart form fields."],
  ["api/crypto", "Web Crypto", "APIs", "Random values, digests, and cryptographic keys."],
  ["api/time", "Timers", "APIs", "Schedule callbacks or await a delay."],
  ["api/cron", "Cron scheduling", "APIs", "Schedule named tasks using UTC cron expressions."],
  ["api/performance", "Performance timing", "APIs", "Measure elapsed time and named operations."],
  ["api/web-storage", "Web Storage", "APIs", "Store string values with localStorage and sessionStorage."],
  ["api/cache-storage", "Cache Storage", "APIs", "Store Request and Response pairs in named caches."],
  ["api/sqlite", "SQLite", "APIs", "Query an embedded database with prepared statements."],
  ["api/web-locks", "Web Locks", "APIs", "Coordinate asynchronous work with named locks."],
  ["api/canvas", "Canvas", "APIs", "Draw with OffscreenCanvas and the 2D context."],
  ["api/window", "Native windows", "APIs", "Create a window and present a canvas."],
  ["api/ffi", "Foreign function interface", "APIs", "Call native libraries from JavaScript."],
  ["ecosystem/persei", "Persei", "Ecosystem", "Web framework with routing, file routes, Preact SSR, islands, and middleware."],
  ["examples", "Examples", "Examples", "Small programs you can copy into your own project."],
  ["examples/fizzbuzz", "FizzBuzz", "Examples", "A first TypeScript script."],
  ["examples/sqlite", "A SQLite program", "Examples", "Insert and query records with bound parameters."],
  ["examples/web-storage", "Store a preference", "Examples", "Save and read a string value."],
  ["examples/performance", "Measure a task", "Examples", "Measure an operation without making benchmark claims."],
];

export function renderDoc(markdown: string) {
  const lines = markdown.split("\n");
  const headings: { id: string; title: string }[] = [];
  const used = new Set<string>();
  const chunks: string[] = [];
  let prose: string[] = [];
  const flush = () => { if (prose.length) chunks.push(renderMarkdown(prose.join("\n"))); prose = []; };
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (line.startsWith("```")) {
      flush();
      const language = line.slice(3).trim().split(" ")[0] || "text";
      const code: string[] = [];
      while (++index < lines.length && !lines[index].startsWith("```")) code.push(lines[index]);
      chunks.push(`<pre><code class="language-${escapeHtml(language)}">${highlight(code.join("\n"), language)}</code></pre>`);
    } else if (/^#{2,3} /.test(line)) {
      flush();
      const level = line.startsWith("### ") ? 3 : 2;
      const title = line.slice(level + 1).replaceAll("`", "");
      const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
      let id = base;
      let count = 2;
      while (used.has(id)) id = `${base}-${count++}`;
      used.add(id);
      if (level === 2) headings.push({ id, title });
      chunks.push(renderMarkdown(line).replaceAll(`<h${level}>`, `<h${level} id="${id}">`));
    } else prose.push(line);
  }
  flush();
  return { html: chunks.join("\n"), headings };
}

export function loadDocs(directory: string): Doc[] {
  return pages.map(([slug, title, section, description]) => {
    const path = slug === "" ? "index" : slug === "api" || slug === "examples" || slug === "embedding" ? `${slug}/index` : slug;
    const markdown = readTextFileSync(`${directory}/${path}.md`);
    return { slug, title, section, description, ...renderDoc(markdown) };
  });
}
