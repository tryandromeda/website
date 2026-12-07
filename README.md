# Andromeda website

The website is being rebuilt with [Persei](https://github.com/tryandromeda/persei) and Andromeda.

## Development

Install Andromeda. From this repository's directory, run

```sh
andromeda run server.tsx
```

Open http://localhost:8000. Set `PORT` to use another port. The import map loads Persei from raw GitHub URLs. No framework checkout is required. After Persei changes at the same URL, run `andromeda run --reload server.tsx` to refresh cached imports.

The homepage and documentation are rendered on the server without a separate build command. One small browser module adds Copy buttons to installation commands, example files, and documentation code blocks. Content and platform switching still work without browser JavaScript.
