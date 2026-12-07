The HTTP extension supplies a global `WebSocket` client and the `upgradeWebSocket` server helper.

## Upgrade a request

```ts
import { serve, upgradeWebSocket } from "andromeda:http";

await serve((request) => {
  if (request.headers.get("upgrade")?.toLowerCase() !== "websocket") {
    return new Response("Expected a WebSocket", { status: 426 });
  }
  const { socket, response } = upgradeWebSocket(request);
  socket.onmessage = (event) => socket.send(event.data);
  return response;
}, { port: 8080 });
```

Return the response created by the upgrade helper. It contains the native upgrade information used by the server. Creating an unrelated status response does not complete the upgrade.

## Connect as a client

```ts
const socket = new WebSocket("ws://localhost:8080");
socket.onopen = () => socket.send("Hello");
socket.onmessage = (event) => {
  console.log(event.data);
  socket.close();
};
```

Use `readyState`, `onerror`, and `onclose` to handle connection lifecycle. Set `binaryType` when selecting binary message representation.

## Server configuration

The upgrade options support a selected subprotocol and an idle timeout. A subprotocol should be chosen from what the client offered. Coordinate application authentication and allowed origins in your handler before upgrading.
