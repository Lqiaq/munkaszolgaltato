import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import * as schema from "./schema";

const DB_PATH = process.env.DATABASE_PATH ?? "./data/munkaeropiac.db";

/**
 * A Next.js dev szerver újratölti a modulokat, ezért a kapcsolatot globálisan
 * cache-eljük — különben minden hot reload új fájlkezelőt nyitna.
 */
const globalForDb = globalThis as unknown as {
  sqlite: Database.Database | undefined;
};

function createConnection() {
  mkdirSync(dirname(DB_PATH), { recursive: true });
  const sqlite = new Database(DB_PATH);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  migrate(sqlite);
  return sqlite;
}

/**
 * Ü0-ban a séma közvetlenül itt jön létre. Az Ü1-ben, amikor a profil
 * mezőstruktúrája véglegesedik, ezt drizzle-kit migrációk váltják fel.
 */
function migrate(sqlite: Database.Database) {
  sqlite.exec(readFileSync(join(process.cwd(), "lib", "schema.sql"), "utf8"));
}

const sqlite = globalForDb.sqlite ?? createConnection();
if (process.env.NODE_ENV !== "production") globalForDb.sqlite = sqlite;

export const db = drizzle(sqlite, { schema });
export { schema };
