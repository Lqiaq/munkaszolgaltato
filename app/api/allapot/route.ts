import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@libsql/client/web";
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Állapotellenőrzés — `/api/allapot`.
 *
 * Telepítés után ez mondja meg, hogy miért nem működik valami: hiányzik-e a
 * beállítás, nem áll-e a kapcsolat, vagy csak a séma nincs még feltöltve.
 * Enélkül a Next éles módban csak egy azonosítót mutat a hiba helyett.
 *
 * **Titkot nem ad ki.** Sem a tokent, sem a cím teljes értékét — a címből
 * csak a gépnév megy ki. A hibaüzenetekből is kitakarjuk a beállítások
 * értékét: a meghajtó ugyanis beleírja a kapott — esetleg elgépelt — értéket,
 * és így egy rossz helyre másolt token a válaszban kötne ki.
 *
 * ## Ki érheti el
 *
 * **Csak az, aki ismeri az `ALLAPOT_KULCS` környezeti változó értékét.**
 * Hívás: `/api/allapot?kulcs=<érték>`. Ha a változó nincs beállítva, a
 * végpont **nem létezik** (404) — tehát alapból zárva van.
 *
 * Miért nem belépéshez kötött: ez a végpont épp akkor kell, amikor az
 * adatbázis nem működik — és akkor belépni sem lehet.
 */

export const dynamic = "force-dynamic";

/**
 * A beállítások értékét kitakarja a szövegből.
 *
 * Erre azért van szükség, mert a libSQL hibaüzenetébe belekerül a kapott cím.
 * Ha valaki a tokent másolja a cím mezőjébe, a token a válaszban jelenne meg.
 */
function titkokNelkul(szoveg: string, ertekek: (string | undefined)[]) {
  let ki = szoveg;
  for (const ertek of ertekek) {
    if (ertek && ertek.length > 6) ki = ki.split(ertek).join("[kitakarva]");
  }
  // Biztonsági háló: bármilyen JWT-szerű minta is menjen ki takarva.
  return ki.replace(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, "[kitakarva]");
}

/** Tokennek látszik-e — ilyenkor valószínűleg rossz mezőbe került. */
function tokennekLatszik(ertek: string) {
  return ertek.startsWith("ey") && ertek.split(".").length === 3;
}

const VART_TABLAK = [
  "users",
  "sessions",
  "jelolt_profilok",
  "munkaltato_profilok",
  "ajanlatok",
  "mentett_keresesek",
  "jelszo_tokenek",
  "poziciok",
  "jelentkezesek",
  "probalkozasok",
];

/**
 * Állandó idejű összehasonlítás. Mindkét oldalt hash-eljük, hogy azonos
 * hosszúak legyenek — a `timingSafeEqual` különben eldobná a különböző hosszt,
 * és ez maga árulná el a kulcs hosszát.
 */
function kulcsEgyezik(kapott: string, vart: string) {
  const a = createHash("sha256").update(kapott).digest();
  const b = createHash("sha256").update(vart).digest();
  return timingSafeEqual(a, b);
}

export async function GET(keres: NextRequest) {
  const vartKulcs = process.env.ALLAPOT_KULCS;
  const kapottKulcs = keres.nextUrl.searchParams.get("kulcs") ?? "";
  if (!vartKulcs || !kulcsEgyezik(kapottKulcs, vartKulcs)) {
    return new NextResponse(null, { status: 404 });
  }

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
  let gepnev: string | null = null;
  try {
    gepnev = new URL(url.replace(/^libsql:/, "https:")).hostname;
  } catch {}

  if (!gepnev) {
    return NextResponse.json(
      {
        rendben: false,
        hol: "beallitas",
        baj: "A TURSO_DATABASE_URL nem érvényes cím.",
        valoszinuOk: tokennekLatszik(url)
          ? "Az érték tokennek látszik — valószínűleg a két változó fel van cserélve."
          : "A címnek libsql://valami.turso.io alakúnak kell lennie.",
        teendo:
          "TURSO_DATABASE_URL = libsql://... , TURSO_AUTH_TOKEN = az ey-nal kezdődő token. " +
          "A javítás után ÚJ deploy kell.",
      },
      { status: 500 }
    );
  }

  const alap = { adatbazisGepnev: gepnev, vanToken: Boolean(token) };

  if (!token) {
    return NextResponse.json(
      {
        ...alap,
        rendben: false,
        hol: "beallitas",
        baj: "Nincs TURSO_AUTH_TOKEN környezeti változó.",
        teendo:
          "Vercel → Settings → Environment Variables. A felvétel után ÚJ deploy kell.",
      },
      { status: 500 }
    );
  }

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
    const publikusPoziciok = Number(poziciok.rows[0].db);

    return NextResponse.json({
      ...alap,
      rendben: true,
      publikusPoziciok,
      felhasznalok: Number(felhasznalok.rows[0].db),
      megjegyzes:
        publikusPoziciok === 0
          ? "A séma megvan, de nincs adat. Futtasd: npm run db:seed"
          : "Minden rendben.",
    });
  } catch (hiba) {
    return NextResponse.json(
      {
        ...alap,
        rendben: false,
        hol: "kapcsolat",
        baj: titkokNelkul(
          hiba instanceof Error ? hiba.message : String(hiba),
          [url, token]
        ),
        teendo:
          "Ellenőrizd, hogy a cím és a token ugyanahhoz a Turso-adatbázishoz tartozik-e.",
      },
      { status: 500 }
    );
  }
}
