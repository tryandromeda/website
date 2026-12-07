Import native window APIs from `andromeda:window`. The window and canvas features must both be enabled to present an OffscreenCanvas.

## Create and draw

```ts
import { createWindow, mainloop } from "andromeda:window";

const window = createWindow({ title: "Hello", width: 320, height: 180 });
const canvas = new OffscreenCanvas(320, 180);
const context = canvas.getContext("2d");
if (!context) throw new Error("No 2D context");
context.fillStyle = "#61afef";
context.fillRect(0, 0, 320, 180);

await mainloop(() => window.presentCanvas(canvas));
```

`mainloop` pumps native events and invokes its optional frame callback. It resolves when all windows close. Native windowing needs a desktop/display environment.

## Window operations

A window provides `setTitle`, `getSize`, `setSize`, `setVisible`, `close`, and a `closed` property. `present` clears the surface to an RGBA color; `presentCanvas` presents the current canvas frame.

## Events

Use `addEventListener` and `removeEventListener` on the window. These native window events contain a `detail` payload. Keyboard detail includes key, code, modifiers, and repeat information. Resize detail contains dimensions and scale factor.

`rawHandle` returns platform-native handle data for integrations. A native window is not a browser `Window`; do not expect `document`, HTML elements, or browser navigation.
