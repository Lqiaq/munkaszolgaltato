import { NextResponse } from "next/server";
import { createClient } from "@libsql/client/web";

/**
 * Állapotellenőrzés — `/api/allapot`.
 *
 * Telepítés után ez mondja meg, hogy miért nem működik valami: hiányzik-e a
 * beállítás, nem áll-e a kapcsolat, vagy csak a séma nincs még feltöltve.
 * Enélkül a Next éles módban csak egy azonosítót mutat a hiba helyett.
 *
 * **Titkot nem ad ki:** a tokent egyáltalán nem, az adatbázis címéből is csak
 * a gépnevet — a jelszó jellegű részt soha.
 *
 * ⚠️ Ez fejlesztést segítő végpont. Az éles indulás előtt vagy vedd ki, vagy
 * tedd belépéshez kötötté.
 */

export const dynamic = "force-dynamic";

const VART_TABLAK = [
  "users",
  "sessions",
  "jelolt_profilok",
  "munkaltato_profilok",
  "ajanlatok",
  "mentett_keresesek",
  "jelszo_tokenek",
  "poziciok",
];

export async function GET() {
  const url = process.env.TURSO_DATABASE_URL;
  const token = process.env.TURSO_AUTH_TOKEN;

  if (!url) {
    return NextResponse.json(
      {
        rendben: false,
        hol: "beallitas",
        baj: "Nincs TURSO_DATABASE_URL környezeti változó.",
        teendo:
          "Vercel → Settings → Environment Variables. A felvétel után ÚJ deploy kell, " +
          "a meglévő build nem veszi át a változókat.",
      },
      { status: 500 }
    );
  }

  // Csak a gépnév megy ki, a cím többi része nem.
  let gepnev = "(értelmezhetetlen cím)";
  try {
    gepnev = new URL(url.replace(/^libsql:/, "https:")).hostname;
  } catch {}

  const alap = { adatbazisGepnev: gepnev, vanToken: Boolean(token) };

  try {
    const kliens = createClient({ url, authToken: token });
    const tablak = await kliens.execute(
      "SELECT name FROM sqlite_master WHERE type = 'table'"
    );
    const meglevo = tablak.rows.map((s) => String(s.name));
    const hianyzo = VART_TABLAK.filter((t) => !meglevo.includes(t));

    if (hianyzo.length > 0) {
      return NextResponse.json(
        {
          ...alap,
          rendben: false,
          hol: "sema",
          baj: `A kapcsolat él, de hiányzik ${hianyzo.length} tábla.`,
          hianyzoTablak: hianyzo,
          teendo:
            "Állítsd a .env.local-t erre az adatbázisra, majd futtasd helyből: " +
            "npm run db:migrate && npm run db:seed",
        },
        { status: 500 }
      );
    }

    const poziciok = await kliens.execute(
      "SELECT count(*) AS db FROM poziciok WHERE publikus = 1"
    );
    const felhasznalok = await kliens.execute(
      "SELECT count(*) AS db FROM users"
    );

    return NextResponse.json({
      ...alap,
      rendben: true,
      publikusPoziciok: Number(poziciok.rows[0].db),
      felhasznalok: Number(felhasznalok.rows[0].db),
      megjegyzes:
        Number(poziciok.rows[0].db) === 0
          ? "A séma megvan, de nincs adat. Futtasd: npm run db:seed"
          : "Minden rendben.",
    });
  } catch (hiba) {
    return NextResponse.json(
      {
        ...alap,
        rendben: false,
        hol: "kapcsolat",
        baj: hiba instanceof Error ? hiba.message : String(hiba),
        teendo:
          "Ellenőrizd, hogy a cím és a token ugyanahhoz a Turso-adatbázishoz tartozik-e.",
      },
      { status: 500 }
    );
  }
}
