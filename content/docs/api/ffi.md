Import native library loading APIs from `andromeda:ffi`, including `dlopen`, `UnsafePointer`, `UnsafePointerView`, `UnsafeFnPointer`, and `UnsafeCallback`.

## Describe a library

A library interface declares symbol names, parameter types, and result types. For example, the following expects a library you built that exports a function named `add` with two 32-bit integer parameters.

```ts
import { dlopen } from "andromeda:ffi";

const library = dlopen("./libexample.dylib", {
  add: { parameters: ["i32", "i32"], result: "i32" },
});
try {
  console.log(library.symbols.add(2, 3));
} finally {
  library.close();
}
```

The library path and extension are platform-specific. This snippet is not runnable until a matching native library exists. Linux commonly uses `.so`; Windows commonly uses `.dll`.

## Pointers and callbacks

Pointer helpers create and inspect native addresses. `UnsafePointerView` reads typed data at an address. Callback and function-pointer helpers bridge callable native interfaces.

## ABI and lifetime

Match the actual native ABI exactly. Incorrect signatures, invalid pointers, or premature resource cleanup can crash the process. Keep backing buffers and callbacks alive for as long as native code can access them. This is native interoperability, not memory-safe access to arbitrary libraries.

The reference CLI enables FFI under its default `ffi` Cargo feature. Embedded hosts decide whether to include `FfiExt`.
