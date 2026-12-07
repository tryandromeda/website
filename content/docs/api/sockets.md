`andromeda:sockets` exposes stream-based sockets and connection/listener APIs. Use HTTP or Fetch when you want HTTP handling rather than raw transport.

## Open a stream socket

```ts
import { connect } from "andromeda:sockets";

const socket = connect("example.com:443", { secureTransport: "on" });
const info = await socket.opened;
console.log(info.remoteAddress);
await socket.close();
```

A socket has `readable`, `writable`, `opened`, and `closed`. `secureTransport` accepts `off`, `on`, or `starttls`. `startTls()` returns the upgraded socket when using the STARTTLS path.

## Listen for connections

```ts
import { listen } from "andromeda:sockets";

const listener = listen({ hostname: "127.0.0.1", port: 9000 });
for await (const connection of listener) {
  console.log(connection.remoteAddr);
  connection.close();
}
```

A `Conn` provides `read`, `write`, `closeWrite`, `close`, and readable/writable byte streams. A `Listener` provides `accept`, `close`, an address, and async iteration.

## TLS and Unix sockets

`connectTls` and `startTls` accept trusted CA certificates, ALPN protocols, and an optional server name. `connectConnection` opens plain TCP or Unix-domain connections. `listen` also accepts Unix-domain paths where supported by the operating system.

The underlying Net and TLS extension crates supply lower-level transport operations. For application JavaScript, use the exported sockets module rather than internal native-operation objects.
