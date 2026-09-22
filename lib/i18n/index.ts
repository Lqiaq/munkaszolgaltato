import "server-only";
import { headers } from "next/headers";
import { hu, type Szotar } from "./szotar/hu";
import { en } from "./szotar/en";
import { uk } from "./szotar/uk";
import { ALAPNYELV, nyelvVagyAlap, type Nyelv } from "./beallitas";

export type { Szotar };

/**
 * A szótárak betöltése — **csak a szerveren**.
 *
 * Mindhárom nyelv itt van, ezért egy kliensoldali komponens nem importálhatja
 * (a `server-only` meg is akadályozza): a böngészőbe csak az a néhány szöveg
 * jusson el, amit az adott komponens megjelenít. A kliensoldali komponensek a
 * szövegeiket **propként** kapják.
 */
const SZOTARAK: Record<Nyelv, Szotar> = { hu, en, uk };

export function szotar(nyelv: Nyelv): Szotar {
  return SZOTARAK[nyelv];
}

/**
 * Az aktuális kérés nyelve.
 *
 * A `middleware.ts` minden kéréshez beírja az `x-nyelv` fejlécet. Ebből
 * olvassuk ki ott, ahol nincs kéznél az útvonal paramétere: mélyen beágyazott
 * szerverkomponensekben és **szerveroldali műveletekben** (a hibaüzenet ott
 * is a látogató nyelvén jöjjön).
 */
export async function aktualisNyelv(): Promise<Nyelv> {
  const h = await headers();
  return nyelvVagyAlap(h.get("x-nyelv") ?? ALAPNYELV);
}

/** Nyelv és szótár egyszerre — a leggyakoribb eset. */
export async function aktualisSzotar(): Promise<{ nyelv: Nyelv; t: Szotar }> {
  const nyelv = await aktualisNyelv();
  return { nyelv, t: szotar(nyelv) };
}
