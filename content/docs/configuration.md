Put `andromeda.json` in your project directory. The CLI searches from the entry script's directory up through its parents. In each directory it checks JSON, TOML, YAML, then YML configuration filenames.

## A small configuration

```json
{
  "name": "hello-andromeda",
  "runtime": {
    "jsx_import_source": "preact",
    "verbose": false,
    "no_strict": false
  },
  "imports": {
    "preact": "https://esm.sh/preact@10.29.8",
    "preact/": "https://esm.sh/preact@10.29.8/",
    "@app/": "./src/"
  }
}
```

Import-map paths resolve relative to the configuration directory. The trailing slash matters for prefix mappings.

## Manage the file

```sh
andromeda config init json
andromeda config show
andromeda config validate
```

`config init` also accepts `toml` and `yaml`. Use `--output` to choose a destination. `show` and `validate` accept `--file`.

## Runtime options

- `jsx_import_source` selects the module prefix for automatic JSX imports.
- `verbose` enables diagnostics for script execution.
- `no_strict` disables strict mode when supported by the runtime path.
- `include` and `exclude` filter entry paths using substring matching. They are not glob patterns and do not restrict imports or filesystem access.
- `disable_gc`, `print_internals`, and `expose_internals` are debugging settings consumed by the REPL.

The configuration structure accepts `timeout`, but the current script runner does not enforce an execution deadline from that field. Do not use it as a process limit.

## Imports

`imports`, `scopes`, `integrity`, and `import_map_files` configure module resolution. See [modules and import maps](/docs/api/import-maps).

The current CLI has no formatter, linter, task runner, or bundler commands. Old `format`, `lint`, and `tasks` configuration examples do not describe current CLI behavior.
