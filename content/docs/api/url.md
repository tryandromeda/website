The URL extension supplies global `URL`, `URLSearchParams`, and `URLPattern` constructors.

## Parse and update a URL

```ts
const url = new URL("/items?page=1", "https://example.com");
url.searchParams.set("page", "2");
console.log(url.href);
```

A URL's `searchParams` stays linked to its query string. A relative URL needs a base when constructing `URL`. Static helpers `URL.parse`, `URL.canParse`, `URL.createObjectURL`, and `URL.revokeObjectURL` are also available.

## Query parameters

```ts
const params = new URLSearchParams("tag=rust&tag=javascript");
params.append("page", "1");
console.log(params.getAll("tag"));
console.log(params.size);
for (const [key, value] of params) console.log(key, value);
```

`append` adds another value, while `set` replaces existing values for a name. `delete` and `has` accept an optional value argument. `sort` orders by name while preserving the relative order of entries with equal names.

## Match a pattern

```ts
const pattern = new URLPattern({ pathname: "/users/:id" });
const match = pattern.exec("https://example.com/users/42");
console.log(match?.pathname.groups.id);
```

`test` returns a boolean. `exec` returns component results or `null`. Components include protocol, hostname, pathname, search, and hash. Use `ignoreCase` in the constructor options for case-insensitive matching.

A pattern with a relative string input needs an appropriate base URL. Do not confuse URLPattern parameter syntax with a JavaScript regular expression.
