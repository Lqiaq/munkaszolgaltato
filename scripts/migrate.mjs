/**
 * A séma létrehozása az adatbázisban.
 *
 * A `lib/schema.sql` az egyetlen forrás — ugyanezt futtatja a seed is.
 * Minden utasítás `IF NOT EXISTS`, ezért többször is lefuttatható.
 *
 * Futtatás:  node scripts/migrate.mjs
 */
import { createClient } from "@libsql/client/web";
import { readFileSync } from "node:fs";
import { adatbazisKliensAdatai } from "./kornyezet.mjs";

const db = createClient(adatbazisKliensAdatai());
await db.executeMultiple(readFileSync("./lib/schema.sql", "utf8"));
console.log("A séma naprakész.");
