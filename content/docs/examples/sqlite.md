Save this as `main.ts`. The example uses an in-memory database, so it does not create or overwrite an application database.

```ts
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT NOT NULL)");
const insert = db.prepare("INSERT INTO notes (body) VALUES (?)");
insert.run("Learn Andromeda");
insert.run("Build something small");

const query = db.prepare("SELECT id, body FROM notes ORDER BY id");
for (const note of query.all()) console.log(note);

query.finalize();
insert.finalize();
db.close();
```

## Run

```sh
andromeda run main.ts
```

Use a CLI build with its storage feature enabled. `DatabaseSync` is supplied by the SQLite extension, not imported from a Node.js module.

## Keep data

Replace `:memory:` with a chosen database filename when you want disk-backed storage. Bind input through statement parameters. Do not build SQL by concatenating user-provided strings.

See [SQLite](/docs/api/sqlite) for methods and cleanup.
