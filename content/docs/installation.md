Install the reference CLI to run JavaScript and TypeScript from a terminal. You do not need Rust to use a prebuilt release.

## macOS and Linux

```sh
curl -fsSL https://tryandromeda.dev/install.sh | bash
```

The installer fetches a release for your platform. Follow its PATH instructions, then open a new terminal if necessary.

## Windows

In PowerShell, run

```powershell
irm https://tryandromeda.dev/install.ps1 | iex
```

You can also download a matching binary from the [GitHub releases](https://github.com/tryandromeda/andromeda/releases).

## Verify your installation

```sh
andromeda --version
andromeda --help
andromeda repl
```

The CLI also starts the REPL when run without arguments.

## Update

```sh
andromeda upgrade --dry-run
andromeda upgrade
```

Use `andromeda upgrade --version <version>` for a particular release. A release upgrade does not select an unreleased development branch.

For the APIs described by these development docs, [build from source](/docs/building) if your release is older. Continue with [your first program](/docs/quick-start).
