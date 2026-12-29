import { Code } from "./Code.tsx";
import { HeroArt } from "./HeroArt.tsx";

const features = [
  {
    title: "TypeScript/Javascript",
    description: "Run scripts on Nova, a JavaScript engine written in Rust.",
    href: "/docs/quick-start",
    icon: "m8 6-5 6 5 6m8-12 5 6-5 6m-2-15-4 18",
  },
  {
    title: "Web APIs",
    description: "Use fetch, URLs, streams, and workers without a browser.",
    href: "/docs/api/web",
    icon: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z",
  },
  {
    title: "HTTP & WebSockets",
    description: "Serve HTTP requests and upgrade connections to WebSockets.",
    href: "/docs/api/serve",
    icon: "M4 5h16v6H4zm0 8h16v6H4zm3-5h1m-1 8h1m7-8h2m-2 8h2",
  },
  {
    title: "Embedding in Rust",
    description: "Run JavaScript inside your Rust application and choose which extensions it can use.",
    href: "/docs/embedding",
    icon: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  },
  {
    title: "SQLite",
    description: "Open local or in-memory databases and run prepared statements.",
    href: "/docs/api/sqlite",
    icon: "M20 6c0 1.7-3.6 3-8 3S4 7.7 4 6s3.6-3 8-3 8 1.3 8 3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  },
  {
    title: "Filesystem",
    description: "Read and write files, list directories, and inspect metadata.",
    href: "/docs/api/file-system",
    icon: "M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
  },
  {
    title: "Canvas",
    description: "Draw shapes and text or work with images using a 2D context.",
    href: "/docs/api/canvas",
    icon: "M3 4h18v16H3zM3 16l5-5 5 5m-2-2 4-4 6 6M16 7h1",
  },
  {
    title: "Task scheduling",
    description: "Run recurring JavaScript tasks on a cron schedule.",
    href: "/docs/api/cron",
    icon: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2",
  },
];

const rustExample = `let extension = Extension {
    id: "my:greetings",
    ops: vec![ExtensionOp::new(
        "greet",
        |_, _, _, _| {
            println!("Hello from your Rust extension!");
            Ok(Value::Undefined)
        },
        0,
        false,
    )],
    modules: const {
        &[ExtensionModule::new(
            "my:greetings",
            "export const greet = () => __andromeda__.greet();",
        )]
    },
    dependencies: &[],
    files: vec![],
    storage: None,
};`;

const javascriptExample = `import { greet } from "my:greetings";

greet();`;

export function Home() {
  return (
    <main id="main" class="landing landing-wrap">
      <section class="landing-hero" aria-labelledby="hero-title">
        <HeroArt />
        <img class="hero-horizon" src="/desert-horizon.svg" alt="" width="1200" height="144" />
        <div class="hero-copy">
          <h1 id="hero-title">Modular <strong>TypeScript &amp; JavaScript</strong> runtime</h1>
          <p>Andromeda runs on Rust and Nova. Use its built-in APIs or embed it in Rust and add your own extensions.</p>
          <div class="hero-actions">
            <a class="hero-button hero-docs-link" href="/docs">Documentation</a>
            <a class="hero-button hero-source-link" href="https://github.com/tryandromeda/andromeda">Source Code</a>
          </div>
        </div>
      </section>

      <section id="features" class="landing-section" aria-label="Features">
        <ul class="feature-list">
          {features.map((feature) => (
            <li class="feature-row" key={feature.title}>
              <h3 class="feature-title">
                <svg class="feature-icon" aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d={feature.icon} /></svg>
                <a href={feature.href}>{feature.title}</a>
              </h3>
              <p>{feature.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="extensions" class="landing-section" aria-label="Rust extensions">
        <div class="extension-body">
          <div class="extension-demo">
            <SourceBlock name="src/main.rs" language="rust" source={rustExample} />
            <div class="demo-script">
              <SourceBlock name="main.js" language="javascript" source={javascriptExample} />
              <div class="demo-output"><span>Output</span><code>Hello from your Rust extension!</code></div>
            </div>
          </div>
          <p>Register a Rust function and expose it as a JavaScript module.</p>
          <div class="landing-links">
            <a href="/docs/embedding/extensions">Extension guide</a>
            <a href="/docs/embedding">Complete example</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function SourceBlock({ name, language, source }: { name: string; language: string; source: string }) {
  return (
    <div class="source-block">
      <div class="file-heading"><span>{name}</span></div>
      <pre tabindex="0" aria-label={`${name} code example`}><Code source={source} language={language} /></pre>
    </div>
  );
}
