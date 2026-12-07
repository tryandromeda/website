`fetch`, `Request`, `Response`, and `Headers` are globals supplied by the Fetch extension.

## Make a request

```ts
const response = await fetch("https://example.com");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
console.log(await response.text());
```

HTTP error status codes still produce a response. Check `ok` or `status` when your application needs successful status codes.

## Send JSON

```ts
const request = new Request("https://example.com/api", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ message: "Hello" }),
});
```

Call `fetch(request)` to send it. Responses provide text, JSON, bytes through `arrayBuffer`, and body-stream access. Body consumption is one-shot; clone a response before independently consuming it twice.

## Abort

Pass an `AbortSignal` to cancel a request. Handle the rejected operation in your application.

## Host configuration

The reference CLI's fetch setup reads proxy settings from `HTTP_PROXY`, `HTTPS_PROXY`, and `NO_PROXY`, including lowercase fallbacks. A custom host selects its own `FetchOptions` and proxy policy. Proxy behavior is a host choice, not a property of every Andromeda runtime.
