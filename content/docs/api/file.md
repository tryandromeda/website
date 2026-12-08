The File extension supplies `Blob`, `File`, and `FormData` globals. These represent data; constructing a `File` does not read an operating-system file.

## Create binary data

```ts
const blob = new Blob(["Hello"], { type: "text/plain" });
console.log(blob.size);
console.log(await blob.text());
```

A Blob exposes `text`, `bytes`, `arrayBuffer`, `slice`, and `stream`. Use the stream when feeding a pipeline without first collecting all content into a string. `File` inherits from `Blob` (`file instanceof Blob` is `true`).

## Name a file

```ts
const file = new File(["Hello"], "greeting.txt", {
  type: "text/plain",
});
console.log(file.name, file.type);
```

To load data from disk, read it with [andromeda:fs](/docs/api/file-system), then construct the Blob or File if the next API requires one.

## Form fields

```ts
const form = new FormData();
form.append("name", "Ada");
form.append("attachment", new Blob(["Hello"]), "hello.txt");
console.log(form.get("name"));
```

FormData supports multiple entries for one name. `append` adds an entry; `set` replaces entries for that name. Fetch handles serialization when FormData is used as a request body. Avoid manually setting a multipart boundary that disagrees with its serialization.
