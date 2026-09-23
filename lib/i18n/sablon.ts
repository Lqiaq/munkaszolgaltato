import { TERULET, type Nyelv } from "./beallitas";

/**
 * Szövegsablon-segédek — a szerveren és a böngészőben is futnak.
 *
 * ## Miért nincs függvény a szótárban
 *
 * Kézenfekvő lenne a szótárba függvényt tenni (`talalat: (n) => ...`), de a
 * kliensoldali komponensek a szövegeket **propként** kapják a szervertől, és
 * függvényt nem lehet propként átadni a határon. Ezért minden behelyettesítés
 * `{helyőrző}`-vel történik, és ez a fájl tölti ki.
 */

/**
 * Többes szám.
 *
 * A magyar nem ragoz a számnév után („3 találat"), az angol igen („1 result",
 * „3 results"), az ukrán **háromféleképpen** (1 результат, 2–4 результати,
 * 5+ результатів). A forma kiválasztását a böngésző beépített
 * `Intl.PluralRules`-a végzi — nem mi találgatjuk.
 */
export type Tobbes = {
  one: string;
  other: string;
  few?: string;
  many?: string;
};

/** Szótárbejegyzés többes számú formákkal. A típus miatt kell. */
export function tobb(formak: Tobbes): Tobbes {
  return formak;
}

/** `{kulcs}` helyőrzők kitöltése. */
export function kitolt(
  sablon: string,
  ertekek: Record<string, string | number>
): string {
  return sablon.replace(/\{(\w+)\}/g, (egesz, kulcs: string) =>
    kulcs in ertekek ? String(ertekek[kulcs]) : egesz
  );
}

const szabalyok = new Map<Nyelv, Intl.PluralRules>();

/** A megfelelő többes számú forma, `{n}` kitöltve. */
export function tobbes(
  nyelv: Nyelv,
  n: number,
  formak: Tobbes,
  tovabbi: Record<string, string | number> = {}
): string {
  let szabaly = szabalyok.get(nyelv);
  if (!szabaly) {
    szabaly = new Intl.PluralRules(TERULET[nyelv]);
    szabalyok.set(nyelv, szabaly);
  }
  const kategoria = szabaly.select(n) as keyof Tobbes;
  const sablon = formak[kategoria] ?? formak.other;
  return kitolt(sablon, { n: szam(nyelv, n), ...tovabbi });
}

/** Egész szám ezres tagolással, a nyelv szokása szerint. */
export function szam(nyelv: Nyelv, n: number): string {
  return new Intl.NumberFormat(TERULET[nyelv]).format(n);
}

/**
 * Forintösszeg, a nyelv szokása szerint.
 *
 * ```
 * hu  →  450 000 Ft
 * en  →  HUF 450,000
 * uk  →  450 000 Ft
 * ```
 *
 * Az ukrán böngésző alapból `HUF`-ot írna. Az ukrán célközönség viszont
 * Magyarországon dolgozik, és a bérpapírján `Ft` áll — ezért ott a rövid
 * jel (`narrowSymbol`) kell. Az angolban a nemzetközi `HUF` az érthetőbb.
 */
export function forint(nyelv: Nyelv, n: number): string {
  return new Intl.NumberFormat(TERULET[nyelv], {
    style: "currency",
    currency: "HUF",
    currencyDisplay: nyelv === "en" ? "symbol" : "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(n);
}
