The Canvas extension provides `OffscreenCanvas`, 2D drawing, and image bitmap support. It is controlled by the reference CLI's `canvas` feature.

## Draw a rectangle

```ts
const canvas = new OffscreenCanvas(320, 180);
const context = canvas.getContext("2d");
if (!context) throw new Error("No 2D context");
context.fillStyle = "#040505";
context.fillRect(0, 0, 320, 180);
context.fillStyle = "#61afef";
context.fillRect(40, 40, 120, 80);
```

An offscreen canvas does not open a window. Present it through [native window integration](/docs/api/window) when an on-screen display is needed.

## Drawing and images

The 2D context includes paths, text, transforms, compositing, image drawing, and pixel access. Consult the extension's declarations for the available methods rather than assuming every browser Canvas API exists.

`createImageBitmap` and `ImageBitmap` support image workflows supplied by this extension. Dispose of image resources when their API provides a close operation.

## Environment requirements

Drawing uses native graphics infrastructure. A runtime with a compiled Canvas extension still needs suitable graphics support to execute a program. Test rendering on the platforms where the application will run. Andromeda has no HTML canvas element or browser DOM.
