The Workers extension runs module workers on separate OS threads, each with its own JavaScript realm. Use message passing to communicate.

## Create a worker

Save this as `main.ts`.

```ts
const worker = new Worker(new URL("./worker.ts", import.meta.url), {
  type: "module",
});
worker.onmessage = (event) => {
  console.log(event.data);
  worker.terminate();
};
worker.postMessage("Hello");
```

Save this as `worker.ts` beside it.

```ts
self.onmessage = (event) => {
  self.postMessage(`${event.data} from a worker`);
};
```

Run `andromeda run main.ts`. Classic workers are not supported. `name` assigns a worker name that is available inside the worker.

## Transfer data

Messages use structured cloning. Supply a transfer list to move supported transferable objects instead of cloning them. These include ArrayBuffers, MessagePorts, and unlocked streams.

```ts
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue("a chunk");
    controller.close();
  },
});
worker.postMessage({ stream }, [stream]);
```

This is an alternative message for a worker that consumes `event.data.stream`. The original stream becomes locked after transfer. Writable and transform streams can also be transferred.

## Channels and lifecycle

`MessageChannel` creates two connected ports. Set `onmessage` or start delivery with `start()` when using listeners, and close ports when finished. `terminate()` stops a worker; `close()` stops the current worker from inside it.

An embedded host configures worker capabilities using `WorkerProfile`. They are not automatically inherited from arbitrary main-thread host state.
