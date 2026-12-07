## What is the difference between Core and the CLI?

Core is a Rust library for executing JavaScript. Extensions provide host capabilities. The reference CLI selects a collection of extensions and module loaders so you can run files without writing a Rust application.

## Does it type-check TypeScript?

No. TypeScript syntax is accepted by the runtime, but `andromeda run` does not perform a TypeScript compiler type check.

## Is it a Node.js replacement?

Do not assume Node.js package compatibility. Andromeda provides web APIs and its own built-in modules. Resolving an npm package URL does not implement Node.js built-ins or CommonJS.

## Is there a DOM?

No browser document or HTML DOM is provided. JSX can produce values for server rendering or a custom runtime. Native windows and OffscreenCanvas are separate capabilities.

## Does Core include every API?

No. A Rust host chooses its extension list. Examples in the API section assume the corresponding extension is available. The reference CLI also has optional build features.

## Are scripts isolated from my files?

The reference CLI exposes host capabilities, including filesystem and process access. It does not provide a Deno-style permission prompt system. Choose an appropriate host and extension policy for the scripts you run.

## Why do release binaries differ from these docs?

The docs follow the 0.2 development source. Use the matching release documentation or build the source revision you need.
