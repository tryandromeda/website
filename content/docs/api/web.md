The Web extension supplies common web platform utilities without a browser DOM.

## Events

```ts
const target = new EventTarget();
target.addEventListener("ready", () => console.log("Ready"), { once: true });
target.dispatchEvent(new Event("ready"));
```

`CustomEvent` carries a `detail` value. Listener options include capture, once, passive, and signal handling according to the implementation. EventTarget does not imply an HTML element tree.

## Abort signals

```ts
const controller = new AbortController();
controller.signal.addEventListener("abort", () => {
  console.log(controller.signal.reason);
});
controller.abort("Finished");
```

Pass signals to APIs that accept them. Creating or aborting a controller does not automatically cancel unrelated work.

## Text and binary utilities

`TextEncoder` encodes UTF-8 strings. `TextDecoder` decodes bytes using a supported label. For incremental pipelines, use [text streams](/docs/api/compression).

`atob` and `btoa` convert binary strings and Base64; they are not general Unicode text encoders. Convert text to bytes deliberately when necessary.

## Structured cloning

`structuredClone(value, { transfer })` clones supported data and transfers supported ownership-bearing values. Functions cannot be cloned. See [workers](/docs/api/workers) for inter-thread messaging.
