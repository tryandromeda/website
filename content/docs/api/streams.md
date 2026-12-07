The Streams extension supplies `ReadableStream`, `WritableStream`, `TransformStream`, their readers, writers, and controllers, plus byte-length and count queuing strategies.

## Read chunks

```ts
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue("Hello");
    controller.enqueue("streams");
    controller.close();
  },
});

const reader = stream.getReader();
try {
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    console.log(value);
  }
} finally {
  reader.releaseLock();
}
```

A default reader is acquired with `getReader()`. Release it when done if other code will consume the stream. A locked stream cannot be consumed by another reader at the same time.

The current Nova revision can fail while executing async iteration over a ReadableStream. These examples use explicit readers or `pipeTo` instead of `for await` over a ReadableStream.

## Transform and pipe

```ts
const input = new ReadableStream({
  start(controller) {
    controller.enqueue("hello");
    controller.close();
  },
});
const upper = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(chunk.toUpperCase());
  },
});
await input.pipeThrough(upper).pipeTo(new WritableStream({
  write(chunk) { console.log(chunk); },
}));
```

`pipeTo` returns a promise and propagates failures. Options control abort, close, cancel, and signal handling. Await pipeline completion and handle errors.

## Byte streams and BYOB

Create a readable source with `type: "bytes"` for byte-stream behavior. A BYOB reader is acquired with `getReader({ mode: "byob" })` and reads into a supplied view. Controllers expose pending BYOB requests, `respond`, and `respondWithNewView` through the corresponding request object. Views can be transferred or replaced by reads; use the returned view.

## Transfer a stream

Unlocked readable, writable, and transform streams can be transferred through worker messaging. Put the transferable in both the message and transfer list. The sending side becomes locked; use the receiving endpoint instead. See [workers](/docs/api/workers).

Use [compression and text streams](/docs/api/compression) to transform encoded text and compressed bytes.
