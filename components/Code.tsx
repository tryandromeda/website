import { highlight } from "../lib/highlight.ts";

export function Code({ source, language = "text" }: { source: string; language?: string }) {
  return <code class={`language-${language}`} dangerouslySetInnerHTML={{ __html: highlight(source, language) }} />;
}
