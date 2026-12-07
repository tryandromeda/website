# Andromeda website rewrite

Rewrite the website with Persei and Andromeda. Keep the former Fresh website in `old/` as a reference.

## Approved foundation

- Minimal dark design with compact spacing.
- Use exact colors from https://github.com/load1n9/themes/blob/main/themes/nyx.json.
- Use the original star and ring emblem without its circular background, cropped to fill the logo.
- Use the supplied Andromeda desert SVG as the hero background with responsive cropping and an overlay for readable text. Match its background to the website color `#040505` and preserve the illustration colors.
- Show the brand and only Docs, GitHub, and Discord in the header.
- Render the foundation on the server without browser JavaScript.
- Keep the header usable with a keyboard and on narrow screens.

## Implementation

Use `andromeda.json` import maps to load Persei from raw GitHub URLs. Development and deployment do not require a framework checkout. The header links to the local docs.

## Validation

Run with Andromeda. Check the page and assets, header destinations, keyboard focus, and desktop and mobile layouts.

## Pending decisions

Ask the user what to retain or rewrite and how each part should look before adding further homepage sections, other feature pages, or a footer.

## Approved opening section

- A short description, left aligned, with an install command underneath.
- Native platform controls for macOS, Linux, and Windows PowerShell.
- Combine platform tabs and command in one centered compact panel below the hero. Include a Copy button with success feedback and a manual-selection fallback.
- A small JSX HTTP server example below the introduction.
- A separate Rust category that creates a runtime with a custom native extension.
- Show both categories in sequence, each walking through configuration, implementation, and execution. Only install platforms use a toggle.
- Keep example files runnable and use their source directly in the page.
- Write the walkthroughs for newcomers creating their own projects. Do not require website files or sibling checkouts in the public examples. Fetch HTTP imports and Rust dependencies from public URLs.

## Approved documentation and highlighting

- Use server-side syntax highlighting with Nyx colors on homepage examples and documentation fences.
- Keep a compact sidebar and reading column on desktop, with expandable contents on mobile.
- Rewrite old docs against current source, preserving their URLs and adding missing subjects.
- Explain Core, extension crates, the reference CLI, and current modular imports.
- Include migration, embedding, custom extensions, loaders, workers, transfers, codecs, sockets, subprocesses, and terminal I/O.
- Add Copy buttons to all homepage and documentation code blocks using one shared browser module, preserving content when JavaScript is disabled.
- Verify content links and escaping, every documentation route, and executable examples. Record observed differences rather than claiming unsupported standard compatibility.

## Approved deployment setup

- Provide a Fly.io configuration, Dockerfile, and deploy script following the list-app workflow.
- Download the latest Andromeda release by default and allow selecting a release tag.
- Load Persei from raw GitHub URLs and package only the website source. Refresh remote imports during image builds.
- Include a build-only mode, non-root runtime user, and HTTP health check. Keep the website stateless without a database volume.
- Validate the configuration and test the built container locally. Publishing and deployment are separate actions.
