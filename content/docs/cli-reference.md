Use `andromeda --help` as the command list for your installed binary. The current reference CLI exposes the commands below.

## Run

```sh
andromeda run main.ts
andromeda run --reload main.ts
andromeda run --verbose main.ts
andromeda run main.ts first second
```

`run` accepts one entry file and trailing script arguments. Import `args` from `andromeda:process` to read them. `--reload` downloads remote modules again instead of using their cached source. `--no-strict` is also available.

A script path directly after `andromeda` is shorthand for `run`. Use the explicit `run` form when passing runner flags.

## REPL

```sh
andromeda repl
```

No arguments also starts the REPL. `--expose-internals`, `--print-internals`, and `--disable-gc` are debugging options.

## Configuration

```sh
andromeda config init json
andromeda config show
andromeda config validate
```

See [configuration](/docs/configuration) for lookup rules and supported fields.

## Upgrade

```sh
andromeda upgrade --dry-run
andromeda upgrade
andromeda upgrade --version <version>
```

`--force` reinstalls even when the selected version matches.

## Shell completions

```sh
andromeda completions bash
andromeda completions zsh
andromeda completions fish
andromeda completions powershell
```

Save or source the output according to your shell's completion setup.

## Commands from older docs

The current CLI does not provide `eval`, `test`, `fmt`, `lint`, `task`, `bundle`, or a watch mode. Do not assume a tool exists because another JavaScript runtime provides it.
