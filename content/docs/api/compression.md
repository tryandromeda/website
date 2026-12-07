The Streams extension includes `TextEncoderStream`, `TextDecoderStream`, `CompressionStream`, and `DecompressionStream`. Each exposes a readable and writable side suitable for `pipeThrough`.

## Encode and decode text

```ts
const text = new ReadableStream({
  start(controller) {
    controller.enqueue("Hello from a stream");
    controller.close();
  },
});
const bytes = text.pipeThrough(new TextEncoderStream());
const decoded = bytes.pipeThrough(new TextDecoderStream());
await decoded.pipeTo(new WritableStream({
  write(chunk) { console.log(chunk); },
}));
```

`TextEncoderStream` outputs UTF-8 bytes. `TextDecoderStream` accepts a supported encoding label and decoder options including fatal handling and BOM behavior. It preserves incomplete sequences across chunks and flushes pending input when the stream closes.

## Compress bytes

```ts
const input = new Blob(["Hello compressed world"]).stream();
const compressed = input.pipeThrough(new CompressionStream("gzip"));
const restored = compressed.pipeThrough(new DecompressionStream("gzip"));
console.log(await new Response(restored).text());
```

The implementation accepts `gzip`, `deflate`, `deflate-raw`, and `brotli`. Match compression and decompression formats. The name `br` is not the accepted constructor argument here.

## Completion and failures

A transform may buffer bytes until more input arrives or the writable side closes. Await the consuming pipeline so flush errors are observed. Corrupt or incomplete compressed data can fail decompression. A successful first chunk does not prove the whole compressed stream is valid.
