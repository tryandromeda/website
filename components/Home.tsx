import { Code } from "./Code.tsx";
import { HeroArt } from "./HeroArt.tsx";

interface HomeProps {
  httpSource: string;
  rustSource: string;
  httpConfig: string;
  rustConfig: string;
}

export function Home({ httpSource, rustSource, httpConfig, rustConfig }: HomeProps) {
  const shell = "curl -fsSL https://tryandromeda.dev/install.sh | bash";
  return (
    <main id="main" class="page">
      <section class="intro" aria-labelledby="intro-title">
        <HeroArt />
        <div class="intro-copy">
          <h1 id="intro-title">JavaScript and TypeScript.<br />Powered by Rust and Nova.</h1>
          <p>Andromeda runs JavaScript and TypeScript outside the browser, with built-in web APIs and support for native Rust extensions.</p>
        </div>
      </section>
      <section class="examples" aria-labelledby="runtime-title">
        <h2 id="runtime-title">Build your own runtime</h2>
        <p class="section-description">Need JavaScript inside a Rust application? Andromeda Core lets you create a runtime and give JavaScript access to your Rust functions.</p>
        <ol class="walkthrough">
          <li>
            <h3>Create a Rust project</h3>
            <p>With <a href="https://rustup.rs/">Rust and Cargo installed</a>, create a new application and select the Rust toolchain used by this development version. You do not need the Andromeda CLI for this example.</p>
            <pre class="command-block"><Code source={"cargo new custom-runtime\ncd custom-runtime\nrustup toolchain install nightly-2026-10-15\nrustup override set nightly-2026-10-15"} language="sh" /></pre>
            <p class="setup-note">Replace <code>Cargo.toml</code> with the following. Cargo downloads Andromeda Core and the matching Nova engine from GitHub. The revisions pin this example to a specific development version.</p>
            <SourceBlock name="Cargo.toml" href="/examples/custom-runtime/Cargo.toml" source={rustConfig} />
          </li>
          <li>
            <h3>Register a native extension</h3>
            <p>Replace <code>src/main.rs</code> with this code. The <code>greet</code> function runs in Rust. An <code>ExtensionOp</code> exposes it to JavaScript, and an <code>ExtensionModule</code> makes it importable as <code>my:greetings</code>.</p>
            <p><code>Runtime::try_new</code> creates the runtime with your extension. Calling <code>run()</code> executes a JavaScript program that imports <code>greet</code> and calls it.</p>
            <SourceBlock name="src/main.rs" href="/examples/custom-runtime/src/main.rs" source={rustSource} />
          </li>
          <li>
            <h3>Run your runtime</h3>
            <p>In your <code>custom-runtime</code> folder, build and start the application.</p>
            <pre class="command-block"><Code source="cargo run" language="sh" /></pre>
            <p class="output-label">JavaScript calls your native function, which prints this greeting from Rust.</p>
            <pre class="command-block"><code>Hello from your Rust extension!</code></pre>
          </li>
        </ol>
      </section>
      <section class="examples" aria-labelledby="http-title">
        <h2 id="http-title">Build a web server</h2>
        <p class="section-description">Start a server with Andromeda's built-in HTTP API. Write the page in JSX and use Preact to turn it into HTML.</p>
        <ol class="walkthrough">
          <li>
            <h3>Create a project</h3>
            <p>Create a folder called <code>hello-andromeda</code> and save this as <code>andromeda.json</code> inside it. The import map tells Andromeda where to download Preact and its HTML renderer.</p>
            <SourceBlock name="andromeda.json" href="/examples/http/andromeda.json" source={httpConfig} />
          </li>
          <li>
            <h3>Write the server</h3>
            <p>Save this as <code>server.tsx</code> in the same folder. Each request receives an HTML page rendered from JSX. The <code>.tsx</code> extension lets you use JSX in TypeScript.</p>
            <SourceBlock name="server.tsx" href="/examples/http/server.tsx" source={httpSource} />
          </li>
          <li>
            <h3>Install Andromeda</h3>
            <p>Install the Andromeda CLI for your platform.</p>
            <fieldset class="switcher install">
              <legend class="sr-only">Install Andromeda for your platform</legend>
              <input class="sr-only" id="macos" type="radio" name="platform" defaultChecked />
              <label for="macos">macOS</label>
              <input class="sr-only" id="linux" type="radio" name="platform" />
              <label for="linux">Linux</label>
              <input class="sr-only" id="windows" type="radio" name="platform" />
              <label for="windows">Windows</label>
              <button class="install-copy" type="button" hidden aria-live="polite">Copy</button>
              <div class="panels commands">
                <pre class="panel macos"><Code source={shell} language="sh" /></pre>
                <pre class="panel linux"><Code source={shell} language="sh" /></pre>
                <pre class="panel windows"><Code source="irm https://tryandromeda.dev/install.ps1 | iex" language="powershell" /></pre>
              </div>
            </fieldset>
          </li>
          <li>
            <h3>Run it</h3>
            <p>Open a terminal in <code>hello-andromeda</code> and run this command. Andromeda downloads the imports and starts your server. Visit <a href="http://localhost:8080">localhost:8080</a> to see the page.</p>
            <pre class="command-block"><Code source="andromeda run server.tsx" language="sh" /></pre>
          </li>
        </ol>
      </section>
    </main>
  );
}

function SourceBlock({ name, href, source }: { name: string; href: string; source: string }) {
  return (
    <div class="source-block">
      <div class="file-heading"><span>{name}</span><a href={href} download>Download</a></div>
      <pre><Code source={source} language={name.endsWith(".tsx") ? "tsx" : name.endsWith(".rs") ? "rust" : name.endsWith(".json") ? "json" : "toml"} /></pre>
    </div>
  );
}
