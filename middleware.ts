import { NextResponse, type NextRequest } from "next/server";
import { MUNKAMENET_SUTI } from "@/lib/suti";

/**
 * Minden oldalkérés első állomása. Két dolga van:
 *
 * 1. **Content Security Policy** — kérésenként új nonce-szal.
 * 2. **Belépés-védelem** a védett útvonalakon, ami megjegyzi, hova tartott a
 *    felhasználó.
 *
 * ## A CSP és a nonce
 *
 * A CSP megmondja a böngészőnek, honnan futtathat szkriptet. A nonce egy
 * kérésenként véletlen érték: csak az a `<script>` fut le, amelyik ezt
 * hordozza. Ha egy támadó mégis HTML-t tudna becsempészni az oldalba (XSS),
 * a becsempészett szkript nem ismeri a nonce-ot — tehát a böngésző nem
 * futtatja le.
 *
 * A Next a kérés fejlécéből olvassa ki a nonce-ot, és maga teszi rá a saját
 * szkriptjeire. ⚠️ Ehhez **minden oldalnak dinamikusan kell renderelődnie**:
 * egy építéskor előre legyártott oldalban nincs nonce, és a szkriptjei nem
 * futnának. Ezt a gyökérlayout biztosítja, amelyik kiolvassa az `x-nonce`
 * fejlécet.
 *
 * `style-src 'unsafe-inline'`: a felület néhány helyen `style` attribútumot
 * használ (dinamikus szélességek, színátmenetek). Stílus-injektálással nem
 * lehet kódot futtatni, ezért ez elfogadható engedmény.
 *
 * ## A belépés-védelem munkamegosztása
 *
 * Itt **csak azt nézzük, van-e egyáltalán munkamenet-süti** — a middleware
 * edge futtatókörnyezetben fut, ahol nincs adatbázis-hozzáférés. A valódi
 * ellenőrzés (lejárt-e a munkamenet, jó szerepkör-e) a layoutokban és a
 * szerveroldali műveletekben történik. **Ez a réteg nem biztonsági határ**,
 * csak kényelmi: a süti nélküli látogatót a belépésre irányítja.
 */

const VEDETT = ["/jelolt", "/munkaltato", "/admin"];

function cspFejlec(nonce: string): string {
  const fejleszto = process.env.NODE_ENV === "development";
  return [
    "default-src 'self'",
    // A fejlesztői szerver `eval`-t használ a gyors frissítéshez — élesben nem.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${fejleszto ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    // `data:` a profilképek miatt kell: azok adat-URL-ként érkeznek.
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${fejleszto ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(fejleszto ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export function middleware(keres: NextRequest) {
  const utvonal = keres.nextUrl.pathname;

  // ---- Belépés-védelem ---------------------------------------------------
  const vedettE = VEDETT.some(
    (p) => utvonal === p || utvonal.startsWith(`${p}/`)
  );
  if (vedettE && !keres.cookies.has(MUNKAMENET_SUTI)) {
    const cel = new URL("/belepes", keres.url);
    // A keresési paramétereket is visszük — egy megkezdett keresés ne vesszen el.
    cel.searchParams.set("tovabb", utvonal + keres.nextUrl.search);
    return NextResponse.redirect(cel);
  }

  // ---- CSP ---------------------------------------------------------------
  const nonce = btoa(crypto.randomUUID());
  const csp = cspFejlec(nonce);

  const keresFejlecek = new Headers(keres.headers);
  keresFejlecek.set("x-nonce", nonce);
  keresFejlecek.set("Content-Security-Policy", csp);

  const valasz = NextResponse.next({ request: { headers: keresFejlecek } });
  valasz.headers.set("Content-Security-Policy", csp);
  return valasz;
}

export const config = {
  matcher: [
    /*
     * Minden oldal, kivéve a statikus erőforrásokat és a képoptimalizálót —
     * azokhoz nem kell CSP, és a middleware csak lassítaná őket. Az előre
     * betöltő (prefetch) kéréseket is kihagyjuk, ahogy a Next ajánlja.
     */
    {
      source:
        "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|webp|svg|ico)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
