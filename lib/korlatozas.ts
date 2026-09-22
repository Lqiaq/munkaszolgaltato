import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { and, eq, gt, lt, sql } from "drizzle-orm";
import { db } from "./db";
import { probalkozasok } from "./schema";

/**
 * Próbálkozás-korlátozás (rate limiting).
 *
 * ## Miért az adatbázisban
 *
 * Szerver nélküli futtatásban (Vercel) minden kérés másik példányon futhat,
 * tehát egy memóriában tartott számláló minden példányon nulláról indulna —
 * vagyis semmit nem korlátozna. Külön szolgáltatás (Redis) helyett a meglévő
 * adatbázist használjuk: egy olvasás és egy írás próbálkozásonként, ami a
 * belépés gyakoriságán elhanyagolható.
 *
 * ## Két kulcs egyszerre
 *
 * A belépésnél **e-mail-címre és IP-címre** is számolunk, mert a kettő más
 * támadás ellen véd:
 *
 * - **e-mail szerint:** egy fiók jelszavát sok gépről találgatják — ezt az
 *   IP-korlát nem fogná meg;
 * - **IP szerint:** egy gépről sok fiókot próbálgatnak — ezt az e-mail-korlát
 *   nem fogná meg.
 *
 * ## Adatvédelem
 *
 * Az IP-cím és az e-mail-cím személyes adat. A táblába ezért **csak a
 * hash-ük** kerül, és a sorok 24 óra után törlődnek.
 */

export type Szabaly = {
  /** A kulcs előtagja. A hash része, tehát két szabály nem akad össze. */
  nev: string;
  max: number;
  ablakPerc: number;
};

export const SZABALYOK = {
  belepesEmail: { nev: "belepes:email", max: 5, ablakPerc: 15 },
  belepesIp: { nev: "belepes:ip", max: 20, ablakPerc: 15 },
  regisztracioIp: { nev: "regisztracio:ip", max: 5, ablakPerc: 60 },
  jelszoEmail: { nev: "jelszo:email", max: 3, ablakPerc: 60 },
  jelszoIp: { nev: "jelszo:ip", max: 10, ablakPerc: 60 },
} satisfies Record<string, Szabaly>;

type Par = readonly [Szabaly, string];

const MEGORZES_MS = 24 * 60 * 60 * 1000;

function kulcs(szabaly: Szabaly, azonosito: string): string {
  return createHash("sha256")
    .update(`${szabaly.nev}:${azonosito.toLowerCase().trim()}`)
    .digest("hex");
}

/**
 * A kérés IP-címe.
 *
 * Vercelen az `x-forwarded-for` első eleme a kliens valódi címe — a Vercel
 * felülírja, amit a kliens küldene. ⚠️ Olyan proxy mögött, ami a kliens
 * által küldött fejlécet továbbengedi, az IP-korlát megkerülhető; az
 * e-mail-korlát ilyenkor is él.
 */
export async function kliensIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip")?.trim() ||
    "ismeretlen"
  );
}

/**
 * Túllépte-e valamelyik korlátot?
 *
 * @returns `null`, ha mehet; különben hány perc múlva próbálkozhat újra.
 */
export async function korlatozva(parok: Par[]): Promise<number | null> {
  const most = Date.now();
  let leghosszabbVaras = 0;

  for (const [szabaly, azonosito] of parok) {
    const ablakKezdete = most - szabaly.ablakPerc * 60_000;
    const sor = await db
      .select({
        darab: sql<number>`count(*)`,
        legregebbi: sql<number | null>`min(${probalkozasok.idopont})`,
      })
      .from(probalkozasok)
      .where(
        and(
          eq(probalkozasok.kulcs, kulcs(szabaly, azonosito)),
          gt(probalkozasok.idopont, ablakKezdete)
        )
      )
      .get();

    if (sor && sor.darab >= szabaly.max && sor.legregebbi !== null) {
      // Akkor nyílik újra, amikor a legrégebbi számolt próbálkozás kiesik az
      // ablakból — nem a teljes ablak végén.
      const nyilik = sor.legregebbi + szabaly.ablakPerc * 60_000;
      leghosszabbVaras = Math.max(leghosszabbVaras, nyilik - most);
    }
  }

  return leghosszabbVaras > 0 ? Math.ceil(leghosszabbVaras / 60_000) : null;
}

/** Egy próbálkozás rögzítése minden megadott kulcsra. */
export async function rogzit(parok: Par[]): Promise<void> {
  const most = Date.now();
  await db
    .insert(probalkozasok)
    .values(parok.map(([s, a]) => ({ kulcs: kulcs(s, a), idopont: most })));

  // Takarítás minden huszadik írásnál: a tábla kicsi marad, és nem kell
  // hozzá ütemezett feladat.
  if (Math.random() < 0.05) {
    await db
      .delete(probalkozasok)
      .where(lt(probalkozasok.idopont, most - MEGORZES_MS));
  }
}

/** Sikeres belépés után a fiók számlálója nullázódik. */
export async function nullaz(szabaly: Szabaly, azonosito: string) {
  await db
    .delete(probalkozasok)
    .where(eq(probalkozasok.kulcs, kulcs(szabaly, azonosito)));
}
