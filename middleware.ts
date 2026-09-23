import { NextResponse, type NextRequest } from "next/server";
import { MUNKAMENET_SUTI } from "@/lib/suti";
import { ALAPNYELV, nyelvNelkul, utvonal } from "@/lib/i18n/beallitas";

/**
 * Minden oldalkérés első állomása. Három dolga van:
 *
 * 1. **Nyelv** — az URL előtagjából (`/en`, `/uk`), vagy magyar, ha nincs.
 * 2. **Belépés-védelem** a védett útvonalakon.
 * 3. **Content Security Policy** — kérésenként új nonce-szal.
 *
 * ## A nyelv
 *
 * A magyar oldalak előtag nélkül élnek (`/munkalehetosegek`), belül viszont a
 * `[lang]` szegmens alatt futnak. Ezért az előtag nélküli kérést
 * **átírjuk** (rewrite) `/hu/...`-ra — a látogató ebből semmit nem lát, az URL
 * nem változik. A kifejezetten `/hu/...` alakú címet viszont **átirányítjuk**
 * az előtag nélkülire, hogy egy oldalnak ne legyen két címe.
 *
 * A nyelvet az `x-nyelv` kérésfejlécbe is beírjuk: a szerveroldali műveletek
 * és a mélyen beágyazott komponensek innen tudják, milyen nyelven
 * válaszoljanak (`lib/i18n/index.ts` → `aktualisNyelv`).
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
 * futnának. Ezt a gyökérlayout biztosítja, amelyik kiolvassa a fejléceket.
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
  const { pathname, search } = keres.nextUrl;
  const { nyelv: elotag, ut } = nyelvNelkul(pathname);

  // ---- /hu/... → előtag nélküli cím --------------------------------------
  // Kivétel a megosztási kép: a Next a belső (`/hu/...`) útvonalra hivatkozik
  // vele az `og:image`-ben, és a megosztó robotok egy része nem követi az
  // átirányítást — a kép ott üres maradna.
  if (elotag === ALAPNYELV && ut.endsWith("/opengraph-image")) {
    return NextResponse.next();
  }
  if (elotag === ALAPNYELV) {
    const cel = keres.nextUrl.clone();
    cel.pathname = ut;
    return NextResponse.redirect(cel, 308);
  }

  const nyelv = elotag ?? ALAPNYELV;

  // ---- Belépés-védelem ---------------------------------------------------
  const vedettE = VEDETT.some((p) => ut === p || ut.startsWith(`${p}/`));
  if (vedettE && !keres.cookies.has(MUNKAMENET_SUTI)) {
    const cel = new URL(utvonal(nyelv, "/belepes"), keres.url);
    // A keresési paramétereket is visszük — egy megkezdett keresés ne vesszen el.
    cel.searchParams.set("tovabb", pathname + search);
    return NextResponse.redirect(cel);
  }

  // ---- Fejlécek ------------------------------------------------------------
  const nonce = btoa(crypto.randomUUID());
  const csp = cspFejlec(nonce);

  const keresFejlecek = new Headers(keres.headers);
  keresFejlecek.set("x-nonce", nonce);
  keresFejlecek.set("x-nyelv", nyelv);
  keresFejlecek.set("Content-Security-Policy", csp);

  let valasz: NextResponse;
  if (elotag === null) {
    // Magyar oldal: belül a /hu alatt fut, kívül előtag nélkül látszik.
    const cel = keres.nextUrl.clone();
    cel.pathname = ut === "/" ? `/${ALAPNYELV}` : `/${ALAPNYELV}${ut}`;
    valasz = NextResponse.rewrite(cel, { request: { headers: keresFejlecek } });
  } else {
    valasz = NextResponse.next({ request: { headers: keresFejlecek } });
  }

  valasz.headers.set("Content-Security-Policy", csp);
  return valasz;
}

export const config = {
  matcher: [
    /*
     * Minden oldal, kivéve az API-t, a statikus erőforrásokat, a
     * képoptimalizálót és a keresőrobotoknak szóló fájlokat.
     *
     * ⚠️ Az előre betöltő (prefetch) kéréseket NEM hagyjuk ki, pedig a Next ezt
     * ajánlja a CSP-hez: a magyar oldalak csak az átíráson keresztül érhetők
     * el, és egy átírás nélküli prefetch 404-et kapna.
     */
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|webp|svg|ico|txt|xml)$).*)",
  ],
};
