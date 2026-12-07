import type { Doc } from "../lib/docs.ts";

function DocsNavigation({ docs, current }: { docs: Doc[]; current: string }) {
  const sections = [...new Set(docs.map((doc) => doc.section))];
  return (
    <nav class="docs-nav" aria-label="Documentation">
      {sections.map((section) => (
        <div class="docs-nav-group" key={section}>
          <h2>{section}</h2>
          <ul>
            {docs.filter((doc) => doc.section === section).map((doc) => (
              <li key={doc.slug}><a href={doc.slug ? `/docs/${doc.slug}` : "/docs"} aria-current={doc.slug === current ? "page" : undefined}>{doc.title}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Docs({ docs, doc }: { docs: Doc[]; doc: Doc }) {
  const index = docs.indexOf(doc);
  const previous = docs[index - 1];
  const next = docs[index + 1];
  return (
    <div class="docs-shell">
      <aside class="docs-sidebar"><DocsNavigation docs={docs} current={doc.slug} /></aside>
      <details class="docs-mobile-menu">
        <summary>Documentation <span>{doc.title}</span></summary>
        <DocsNavigation docs={docs} current={doc.slug} />
      </details>
      <main id="main" class="doc-content">
        <article>
          <p class="doc-category">{doc.section}</p>
          <h1>{doc.title}</h1>
          {doc.headings.length > 1 && (
            <nav class="on-this-page" aria-label="On this page">
              {doc.headings.map((heading) => <a key={heading.id} href={`#${heading.id}`}>{heading.title}</a>)}
            </nav>
          )}
          <div class="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        </article>
        <nav class="doc-pagination" aria-label="Documentation pages">
          {previous ? <a href={previous.slug ? `/docs/${previous.slug}` : "/docs"}><span>Previous</span>{previous.title}</a> : <span />}
          {next && <a href={`/docs/${next.slug}`}><span>Next</span>{next.title}</a>}
        </nav>
      </main>
    </div>
  );
}

export function DocsNotFound() {
  return <main id="main" class="page prose"><h1>Page not found</h1><p>This documentation page does not exist. <a href="/docs">Start with the introduction.</a></p></main>;
}
