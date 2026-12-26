// Real Postgres in-process, so tests need no database server. Load db.js and its users with await import() after this: static siblings do not wait for it.
import { readFile } from "node:fs/promises";
import { after } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const db = await PGlite.create();
await db.exec(await readFile(new URL("../../db/schema.sql", import.meta.url), "utf8"));
const server = new PGLiteSocketServer({ db, port: 0, host: "127.0.0.1", maxConnections: 20 });
await server.start();
process.env.DATABASE_URL = `postgres://postgres@${server.getServerConn()}/postgres`;

const { pool } = await import("./db.js");
after(async () => {
  await pool.end();
  await server.stop();
  await db.close();
});
