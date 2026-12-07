const keywordGroups: Record<string, string> = {
  typescript: "as async await break case catch class const continue debugger declare default delete do else enum export extends false finally for from function get if implements import in instanceof interface keyof let new null of private protected public readonly return satisfies set static super switch this throw true try type typeof undefined var void while yield",
  rust: "as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while",
  json: "true false null",
  bash: "if then else elif fi for do done in case esac function export local return set source",
  powershell: "if else elseif foreach for while function param return try catch throw switch true false null",
  toml: "true false",
};
const aliases: Record<string, string> = {
  ts: "typescript", tsx: "typescript", js: "typescript", jsx: "typescript",
  javascript: "typescript", rs: "rust", sh: "bash", shell: "bash", ini: "toml",
  html: "xml",
};
const keywords = new Map(Object.entries(keywordGroups).map(([name, words]) => [name, new Set(words.split(" "))]));

export function escapeHtml(source: string): string {
  return source.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function highlight(source: string, language = "text"): string {
  const name = aliases[language.toLowerCase()] ?? language.toLowerCase();
  if (!keywords.has(name) && name !== "xml") return escapeHtml(source);
  const words = keywords.get(name);
  const shell = name === "bash" || name === "powershell";
  let output = "";
  let cursor = 0;
  const emit = (value: string, kind?: string) => {
    const escaped = escapeHtml(value);
    output += kind ? `<span class="syntax-${kind}">${escaped}</span>` : escaped;
    cursor += value.length;
  };
  while (cursor < source.length) {
    const rest = source.slice(cursor);
    if (rest.startsWith("//") && !shell && name !== "toml" || rest[0] === "#" && (shell || name === "toml")) {
      const end = rest.indexOf("\n");
      emit(end < 0 ? rest : rest.slice(0, end), "comment");
      continue;
    }
    if (rest.startsWith("/*") && (name === "typescript" || name === "rust")) {
      let end = 2;
      let depth = 1;
      while (end < rest.length && depth) {
        if (name === "rust" && rest.slice(end, end + 2) === "/*") { depth++; end += 2; }
        else if (rest.slice(end, end + 2) === "*/") { depth--; end += 2; }
        else end++;
      }
      emit(rest.slice(0, end), "comment");
      continue;
    }
    if (name === "rust" && rest[0] === "'") {
      const lifetime = rest.match(/^'[A-Za-z_][A-Za-z0-9_]*/)?.[0];
      if (lifetime && rest[lifetime.length] !== "'") { emit(lifetime, "type"); continue; }
    }
    if (rest[0] === '"' || rest[0] === "'" || rest[0] === "`" && name === "typescript") {
      const quote = rest[0];
      let end = 1;
      while (end < rest.length) {
        if (rest[end] === "\\") { end += 2; continue; }
        if (rest[end++] === quote) break;
      }
      const value = rest.slice(0, end);
      const property = name === "json" && source.slice(cursor + value.length).trimStart().startsWith(":");
      emit(value, property ? "property" : "string");
      continue;
    }
    const tag = (name === "xml" || name === "typescript") && rest.match(/^<\/?[A-Za-z][A-Za-z0-9:.-]*/)?.[0];
    if (tag) { emit(tag, "tag"); continue; }
    const number = rest.match(/^(0[xX][0-9a-fA-F_]+|[0-9][0-9_]*(\.[0-9_]+)?([eE][+-]?[0-9]+)?n?)/)?.[0];
    if (number) { emit(number, "number"); continue; }
    const word = rest.match(/^[A-Za-z_$][A-Za-z0-9_$-]*/)?.[0];
    if (word) {
      const following = source.slice(cursor + word.length).trimStart();
      let kind: string | undefined;
      if (words?.has(word)) kind = "keyword";
      else if (following.startsWith("(")) kind = "function";
      else if (following.startsWith(":") || following.startsWith("=") && !following.startsWith("==")) kind = "property";
      else if (/^[A-Z]/.test(word)) kind = "type";
      emit(word, kind);
      continue;
    }
    emit(rest[0]);
  }
  return output;
}
