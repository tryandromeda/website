import type { ComponentChildren } from "preact";
import { PwaManifest } from "persei";
import { Header } from "./Header.tsx";
import { Footer } from "./Footer.tsx";

export function Document({ title, description, docs = false, children }: {
  title: string;
  description: string;
  docs?: boolean;
  children: ComponentChildren;
}) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="dark" />
        <meta name="description" content={description} />
        <title>{title === "Andromeda" ? title : `${title} | Andromeda`}</title>
        <PwaManifest title="Andromeda" themeColor="#040505" icon="/logo.svg" />
        <link rel="stylesheet" href="/styles.css" />
        {!docs && <link rel="stylesheet" href="/landing.css" />}
      </head>
      <body class={docs ? "docs-page" : "landing-page"}>
        <a href="#main" class="skip-link">Skip to content</a>
        <Header landing={!docs} />
        {children}
        {!docs && <Footer />}
        <script type="module" src="/copy.js" />
        {!docs && <script type="module" src="/galaxy.js" />}
      </body>
    </html>
  );
}
