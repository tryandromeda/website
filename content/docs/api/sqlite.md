The `andromeda:sqlite` module exports `DatabaseSync`, its `Database` alias, `StatementSync`, and `constants`. Operations are synchronous and block the current JavaScript thread.

## Open a database

```ts
import { DatabaseSync } from "andromeda:sqlite";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE messages (id INTEGER PRIMARY KEY, body TEXT)");
const insert = db.prepare("INSERT INTO messages (body) VALUES (?)");
insert.run("Hello from SQLite");
console.log(db.prepare("SELECT id, body FROM messages").all());
insert.finalize();
db.close();
```

Use a file path instead of `:memory:` for a database on disk. Choose an explicit application data directory for durable data.

## Statements

`prepare` creates a `StatementSync`. Use `run` for changes, `get` for one row, `all` for all rows, and `iterate` for iteration. Bind values as arguments rather than interpolating user input into SQL.

`run` returns change information including `changes` and `lastInsertRowid`. Statement configuration controls bare named parameters and reading integers as BigInt.

## Cleanup and advanced features

Finalize prepared statements and close the database when finished. The implementation also exposes custom functions, extension loading, and session-related APIs; inspect the declarations before relying on their exact options.

The reference CLI supplies SQLite under the `storage` Cargo feature. Embedded hosts select `SqliteExt` explicitly. See [the SQLite example](/docs/examples/sqlite).
