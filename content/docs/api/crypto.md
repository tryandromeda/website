The Crypto extension supplies `crypto` and `CryptoKey`. It is enabled by the reference CLI's default `crypto` feature.

## Random values

```ts
const bytes = crypto.getRandomValues(new Uint8Array(16));
console.log(bytes.byteLength);
console.log(crypto.randomUUID());
```

Use the crypto API rather than `Math.random` when unpredictable random values are required.

## Hash a value

```ts
const bytes = new TextEncoder().encode("Hello");
const digest = await crypto.subtle.digest("SHA-256", bytes);
const hex = Array.from(new Uint8Array(digest), (value) =>
  value.toString(16).padStart(2, "0")
).join("");
console.log(hex);
```

## Keys and operations

`crypto.subtle` provides implemented key generation, import, export, signing, verification, derivation, and encryption operations. Support depends on the algorithm and requested operation; do not assume that every browser algorithm is available.

Select algorithms, key usages, and extractability deliberately. Handle rejected promises for unsupported algorithms or invalid inputs. The [Crypto extension declarations](https://github.com/tryandromeda/andromeda/blob/e5b81020d11b43d9ec46d251ce2daa5a8507d036/crates/ext-crypto/src/globals.d.ts) list the exposed interface.
