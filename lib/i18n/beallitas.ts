/**
 * Nyelvi beállítások — egyetlen forrás.
 *
 * Ez a fájl **nem** importál semmit a szerverről, mert a `middleware.ts` is
 * használja, az pedig edge futtatókörnyezetben fut.
 *
 * ## Az URL-szerkezet
 *
 * ```
 * /munkalehetosegek        magyar   (előtag nélkül)
 * /en/munkalehetosegek     angol
 * /uk/munkalehetosegek     ukrán
 * ```
 *
 * **Miért nincs `/hu` előtag.** A termék magyar, a látogatók döntő többsége
 * magyar, és a magyar keresőben a rövid, tiszta URL a jobb. A `/hu/...` címet
 * a middleware 308-cal az előtag nélkülire irányítja, hogy egy oldalnak ne
 * legyen két címe.
 *
 * **Automatikus nyelv — óvatosan, és csak ukránra.** Aki előtag nélküli
 * (magyar) címre érkezik, és a böngészője elsősorban ukránt kér, magyart pedig
 * **egyáltalán nem** sorol fel, azt a middleware egyből az ukrán oldalra
 * irányítja ({@link bongeszoNyelve}). Angolra nem: sok magyar gép és telefon
 * angol rendszerrel fut, és csak `en-US`-t küld.
 * A kézi választás (a nyelvválasztó sütije) mindig erősebb a böngészőnél.
 *
 * A Google aggálya az ilyen átirányítással az, hogy a robot soha nem látná a
 * magyar oldalt. Ezért robotot **nem** irányítunk át, és a robot amúgy sem
 * küld nyelvi fejlécet. A keresőben a nyelvi változatot a `hreflang` választja
 * ki — ukrán keresésre az ukrán oldal jön.
 *
 * **Miért magyarok az útvonalnevek minden nyelven.** Lefordított URL-ekhez
 * (`/en/jobs`) útvonaltérkép kellene nyelvenként, és minden hivatkozásnak
 * azon kellene átmennie. Ha később az angol és ukrán keresőforgalom indokolja,
 * ez utólag bevezethető.
 */

export const NYELVEK = ["hu", "en", "uk"] as const;
export type Nyelv = (typeof NYELVEK)[number];
export const ALAPNYELV: Nyelv = "hu";

/** A nyelv neve a saját nyelvén — így a választóban mindenki a sajátját ismeri fel. */
export const NYELV_NEV: Record<Nyelv, string> = {
  hu: "Magyar",
  en: "English",
  uk: "Українська",
};

/** Rövid jelölés a választó gombjára. */
export const NYELV_ROVID: Record<Nyelv, string> = {
  hu: "HU",
  en: "EN",
  uk: "UA",
};

/** Open Graph területkód — a megosztási előnézethez. */
export const OG_TERULET: Record<Nyelv, string> = {
  hu: "hu_HU",
  en: "en_US",
  uk: "uk_UA",
};

/** A számok, dátumok formázásához. */
export const TERULET: Record<Nyelv, string> = {
  hu: "hu-HU",
  en: "en-US",
  uk: "uk-UA",
};

/**
 * A böngésző nyelvi fejlécéből (`Accept-Language`) a felület nyelve — vagy
 * `null`, ha maradjon a magyar.
 *
 * ```
 * "uk-UA,uk;q=0.9,ru;q=0.8"          →  "uk"
 * "en-US,en;q=0.9"                   →  "en"
 * "en-US,en;q=0.9,hu;q=0.8"          →  null   (a magyar szerepel → marad)
 * "de-DE,de;q=0.9"                   →  null   (nincs támogatott → magyar)
 * ```
 *
 * A sorrend a `q` súly szerint dől el, egyenlő súlynál a felsorolás szerint.
 * Az országkód nem számít (`en-GB` = `en`).
 */
export function bongeszoNyelve(fejlec: string | null): Nyelv | null {
  if (!fejlec) return null;

  const nyelvek = fejlec
    .split(",")
    .map((resz, sorszam) => {
      const [cimke, ...parameterek] = resz.trim().split(";");
      const q = parameterek.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return {
        kod: cimke.trim().toLowerCase().split("-")[0],
        suly: q ? Number(q.slice(2)) : 1,
        sorszam,
      };
    })
    .filter((n) => n.kod && n.kod !== "*" && Number.isFinite(n.suly) && n.suly > 0)
    .sort((a, b) => b.suly - a.suly || a.sorszam - b.sorszam);

  if (nyelvek.some((n) => n.kod === ALAPNYELV)) return null;
  const elso = nyelvek.find((n) => nyelvE(n.kod));
  return elso ? (elso.kod as Nyelv) : null;
}

export function nyelvE(ertek: unknown): ertek is Nyelv {
  return typeof ertek === "string" && (NYELVEK as readonly string[]).includes(ertek);
}

/** Érvénytelen értékre az alapnyelvet adja — sosem dob. */
export function nyelvVagyAlap(ertek: unknown): Nyelv {
  return nyelvE(ertek) ? ertek : ALAPNYELV;
}

/**
 * Egy belső útvonal az adott nyelven.
 *
 * ```
 * utvonal("hu", "/jelolt")  →  "/jelolt"
 * utvonal("en", "/jelolt")  →  "/en/jelolt"
 * utvonal("en", "/")        →  "/en"
 * ```
 *
 * **Minden belső hivatkozásnak ezen kell átmennie.** Egy kódolt `/jelolt`
 * angol oldalról a magyar változatra dobná a látogatót.
 */
export function utvonal(nyelv: Nyelv, ut: string): string {
  const tiszta = ut.startsWith("/") ? ut : `/${ut}`;
  if (nyelv === ALAPNYELV) return tiszta;
  return tiszta === "/" ? `/${nyelv}` : `/${nyelv}${tiszta}`;
}

/**
 * Egy tetszőleges `href` az adott nyelvre fordítva — ha belső oldalra mutat.
 *
 * Ezt használja a nyelvtudatos `Link` és `router`. Érintetlenül hagyja:
 *
 * - a külső címet (`https://…`, `mailto:`, `tel:`) és a horgonyt (`#…`),
 * - a protokoll-relatív címet (`//…`),
 * - az API-t és a Next belső útvonalait (`/api/…`, `/_next/…`),
 * - azt, ami **már** nyelvi előtaggal kezdődik — így kétszer nem kap előtagot.
 *
 * A keresési paramétert és a horgonyt megtartja:
 * `lokalizal("en", "/?szerep=jelolt")` → `"/en?szerep=jelolt"`.
 */
export function lokalizal(nyelv: Nyelv, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (href.startsWith("/api/") || href.startsWith("/_next/")) return href;

  const vege = href.search(/[?#]/);
  const ut = vege === -1 ? href : href.slice(0, vege);
  const maradek = vege === -1 ? "" : href.slice(vege);

  if (nyelvNelkul(ut).nyelv !== null) return href;
  return utvonal(nyelv, ut) + maradek;
}

/**
 * Az útvonal nyelvi előtag nélkül — a nyelvválasztóhoz és a middleware-hez.
 *
 * ```
 * nyelvNelkul("/en/jelolt")  →  { nyelv: "en", ut: "/jelolt" }
 * nyelvNelkul("/jelolt")     →  { nyelv: null, ut: "/jelolt" }
 * ```
 */
export function nyelvNelkul(ut: string): { nyelv: Nyelv | null; ut: string } {
  const [, elso, ...tobbi] = ut.split("/");
  if (nyelvE(elso)) {
    return { nyelv: elso, ut: "/" + tobbi.join("/") };
  }
  return { nyelv: null, ut: ut || "/" };
}
