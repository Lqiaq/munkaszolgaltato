import { createClient } from "@libsql/client/web";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

/**
 * Adatbázis-kapcsolat.
 *
 * ## Miért nem fájl alapú SQLite
 *
 * Korábban `better-sqlite3` volt itt, egy helyi `.db` fájllal. Szerver nélküli
 * futtatásban (Vercel) ez két okból lehetetlen: a fájlrendszer csak olvasható,
 * és minden kérés új konténerben futhat — vagyis az adat vagy nem íródik ki,
 * vagy azonnal elvész.
 *
 * Helyette **Turso** (libSQL): ugyanaz az SQLite-nyelvjárás, de hálózaton
 * érhető el. A séma és minden lekérdezés változatlan maradt.
 *
 * ## Miért a `/web` belépési pont
 *
 * A `@libsql/client` alapértelmezett belépési pontja natív bináris modult is
 * betölt (a helyi `file:` adatbázisokhoz). Épp egy natív modul volt az, ami a
 * deployt elhasalta, ezért itt a **tisztán JavaScript**, HTTP-alapú változatot
 * használjuk. Ez nem tud helyi fájlt megnyitni — cserébe mindenhol fut, ahol
 * van hálózat.
 *
 * ## Következmény a fejlesztésre
 *
 * Helyi futtatáshoz is kell Turso-adatbázis. Érdemes **kettőt** létrehozni:
 * egyet fejlesztésre (`.env.local`), egyet a bemutatóra (Vercel). Így a
 * kísérletezés nem írja felül azt, amit az ügyfél lát.
 */

const URL_CIM = process.env.TURSO_DATABASE_URL;
const TOKEN = process.env.TURSO_AUTH_TOKEN;

type Kliens = ReturnType<typeof createClient>;
type Adatbazis = ReturnType<typeof drizzle<typeof schema>>;

/**
 * A Next.js fejlesztői szerver újratölti a modulokat, ezért a kapcsolatot
 * globálisan cache-eljük — különben minden hot reload újat nyitna.
 */
const globalForDb = globalThis as unknown as { adatbazis: Adatbazis | undefined };

function valodiDb(): Adatbazis {
  if (globalForDb.adatbazis) return globalForDb.adatbazis;
  if (!URL_CIM) {
    throw new Error(
      "Hiányzik a TURSO_DATABASE_URL környezeti változó. Helyben a .env.local " +
        "fájlba kell, a Vercelen a projekt beállításai közé. Lásd: README.md"
    );
  }
  const peldany = drizzle(createClient({ url: URL_CIM, authToken: TOKEN }), {
    schema,
  });
  globalForDb.adatbazis = peldany;
  return peldany;
}

/**
 * Késleltetett kapcsolat.
 *
 * A `next build` az oldalakat **betölti** az adatgyűjtés során, és ilyenkor
 * még nincs feltétlenül környezeti változó — a csomagolásnak nem szabad élő
 * adatbázist igényelnie. Ezért a kapcsolat csak az **első valódi
 * lekérdezéskor** épül fel; hiányzó beállítás esetén ott derül ki, beszédes
 * hibaüzenettel.
 */
export const db = new Proxy({} as Adatbazis, {
  get(_cel, tulajdonsag) {
    const valodi = valodiDb() as unknown as Record<string | symbol, unknown>;
    const ertek = valodi[tulajdonsag];
    return typeof ertek === "function" ? ertek.bind(valodi) : ertek;
  },
});

export { schema };
