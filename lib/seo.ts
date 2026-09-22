import type { Metadata } from "next";
import {
  ALAPNYELV,
  NYELVEK,
  OG_TERULET,
  utvonal,
  type Nyelv,
} from "./i18n/beallitas";

/**
 * Keresőoptimalizálás — a közös metaadat-építő.
 *
 * ## Az oldal címe
 *
 * Az abszolút URL-ekhez (canonical, sitemap, megosztási kép) tudni kell a
 * nyilvános címet. Sorrend:
 *
 * 1. `NEXT_PUBLIC_SITE_URL` — ha be van állítva, ez nyer. **Élesítéskor ezt
 *    kell a végleges domainre állítani.**
 * 2. `VERCEL_PROJECT_PRODUCTION_URL` — a Vercel magától adja.
 * 3. `http://localhost:3000` — helyi fejlesztés.
 */
export const OLDAL_CIM = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const MARKA = "ReadyMatch";

/**
 * A három nyelvi változat összekapcsolása (`hreflang`).
 *
 * Enélkül a Google a magyar, angol és ukrán oldalt **duplikált tartalomnak**
 * nézné, és önkényesen választana közülük. Így viszont tudja, hogy egy oldal
 * három nyelven létezik, és mindenkinek a saját nyelvűt mutatja. Az
 * `x-default` a magyar — ezt kapja, akinek a nyelvét nem támogatjuk.
 */
export function nyelviValtozatok(ut: string): Record<string, string> {
  const valtozatok: Record<string, string> = {};
  for (const ny of NYELVEK) valtozatok[ny] = utvonal(ny, ut);
  valtozatok["x-default"] = utvonal(ALAPNYELV, ut);
  return valtozatok;
}

/**
 * Egy oldal metaadatai.
 *
 * @param ut           Az oldal útvonala nyelvi előtag nélkül (`/munkalehetosegek`).
 * @param indexelheto  `false` a belépés mögötti és a tranzakciós oldalakon —
 *                     azoknak semmi keresnivalójuk a találati listában.
 */
export function oldalMeta(
  nyelv: Nyelv,
  ut: string,
  {
    cim,
    leiras,
    indexelheto = true,
  }: { cim?: string; leiras?: string; indexelheto?: boolean }
): Metadata {
  const url = utvonal(nyelv, ut);
  return {
    ...(cim ? { title: cim } : {}),
    ...(leiras ? { description: leiras } : {}),
    alternates: {
      canonical: url,
      languages: nyelviValtozatok(ut),
    },
    openGraph: {
      ...(cim ? { title: cim } : {}),
      ...(leiras ? { description: leiras } : {}),
      url,
      siteName: MARKA,
      locale: OG_TERULET[nyelv],
      alternateLocale: NYELVEK.filter((n) => n !== nyelv).map((n) => OG_TERULET[n]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      ...(cim ? { title: cim } : {}),
      ...(leiras ? { description: leiras } : {}),
    },
    ...(indexelheto ? {} : { robots: { index: false, follow: false } }),
  };
}

/**
 * Strukturált adat a keresőnek (JSON-LD).
 *
 * ⚠️ A `<script>`-be írt JSON-ban a `<` karaktert escape-elni kell, különben
 * egy `</script>` alakú szöveg idő előtt lezárná a blokkot — ez XSS-rés
 * lenne. A `JSON.stringify` ezt nem teszi meg magától.
 */
export function jsonLd(adat: unknown): string {
  return JSON.stringify(adat).replace(/</g, "\\u003c");
}
