/**
 * A séma létrehozása és naprakészen tartása.
 *
 * A `lib/schema.sql` az egyetlen forrás — ugyanezt futtatja a seed is.
 * Minden utasítás `IF NOT EXISTS`, ezért többször is lefuttatható.
 *
 * **Új oszlop meglévő táblában.** A `CREATE TABLE IF NOT EXISTS` a már létező
 * táblát érintetlenül hagyja, tehát önmagában soha nem hozna be új oszlopot.
 * Az SQLite-nak viszont nincs `ADD COLUMN IF NOT EXISTS`-e, ezért megnézzük a
 * tábla jelenlegi oszlopait, és csak a hiányzókat vesszük fel. Így ez a
 * szkript friss és régi adatbázison is ugyanazt az eredményt adja.
 *
 * Futtatás:  node scripts/migrate.mjs
 */
import { createClient } from "@libsql/client/web";
import { readFileSync } from "node:fs";
import { adatbazisKliensAdatai } from "./kornyezet.mjs";

const db = createClient(adatbazisKliensAdatai());

/** Oszlopok, amik a séma bővülésével kerültek be. Tábla → oszlop → típus. */
const POTLANDO = {
  jelolt_profilok: {
    vegzettseg: "TEXT",
    nyelvek: "TEXT",
    szuletesi_datum: "TEXT",
    fenykep: "TEXT",
  },
};

await db.executeMultiple(readFileSync("./lib/schema.sql", "utf8"));

for (const [tabla, oszlopok] of Object.entries(POTLANDO)) {
  const meglevo = await db.execute(`PRAGMA table_info(${tabla})`);
  const nevek = new Set(meglevo.rows.map((s) => s.name));
  for (const [oszlop, tipus] of Object.entries(oszlopok)) {
    if (nevek.has(oszlop)) continue;
    await db.execute(`ALTER TABLE ${tabla} ADD COLUMN ${oszlop} ${tipus}`);
    console.log(`Új oszlop: ${tabla}.${oszlop}`);
  }
}

console.log("A séma naprakész.");
