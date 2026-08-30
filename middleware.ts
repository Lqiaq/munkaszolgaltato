import { NextResponse, type NextRequest } from "next/server";

/**
 * Belépés-védelem, ami megjegyzi, hova tartott a felhasználó.
 *
 * ## Miért middleware és nem layout
 *
 * A layout nem ismeri a kért útvonalat, ezért nem tudná a belépés után
 * visszaküldeni a felhasználót oda, ahova indult. A middleware viszont igen.
 *
 * ## Munkamegosztás a layouttal
 *
 * Itt **csak azt nézzük, van-e egyáltalán munkamenet-süti** — a middleware
 * edge futtatókörnyezetben fut, ahol nincs adatbázis-hozzáférés. A valódi
 * ellenőrzés (lejárt-e a munkamenet, jó szerepkör-e) továbbra is a layoutban
 * történik. Ez a réteg tehát nem biztonsági határ, hanem kényelmi:
 * a süti nélküli látogatót irányítja a belépésre, a hova-tartott információval.
 */

const VEDETT = ["/jelolt", "/munkaltato", "/admin"];
const COOKIE = "munkaeropiac_session";

export function middleware(keres: NextRequest) {
  const utvonal = keres.nextUrl.pathname;

  const vedettE = VEDETT.some(
    (p) => utvonal === p || utvonal.startsWith(`${p}/`)
  );
  if (!vedettE) return NextResponse.next();

  if (keres.cookies.has(COOKIE)) return NextResponse.next();

  const cel = new URL("/belepes", keres.url);
  // A keresési paramétereket is visszük — pl. egy megkezdett keresés ne vesszen el.
  cel.searchParams.set("tovabb", utvonal + keres.nextUrl.search);
  return NextResponse.redirect(cel);
}

export const config = {
  matcher: ["/jelolt/:path*", "/munkaltato/:path*", "/admin/:path*"],
};
