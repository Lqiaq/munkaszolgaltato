import type { NextConfig } from "next";

/**
 * Biztonsági fejlécek — minden válaszra.
 *
 * A Content Security Policy nincs itt, mert kérésenként változó nonce kell
 * hozzá; azt a `middleware.ts` állítja be.
 *
 * | Fejléc | Mit akadályoz meg |
 * | --- | --- |
 * | `X-Content-Type-Options` | hogy a böngésző „kitalálja" a fájltípust, és pl. egy képet szkriptként futtasson |
 * | `X-Frame-Options` | hogy egy idegen oldal keretbe (iframe) töltse a miénket, és átlátszó réteggel kattintásra csalja a felhasználót |
 * | `Referrer-Policy` | hogy a teljes URL — benne pl. egy jelszó-visszaállító tokennel — kiszivárogjon egy külső oldalra |
 * | `Permissions-Policy` | hogy az oldal kamerát, mikrofont, helyadatot kérjen — egyik sem kell hozzá |
 * | `Strict-Transport-Security` | hogy a böngésző valaha is titkosítatlan kapcsolaton nyissa meg az oldalt |
 * | `Cross-Origin-Opener-Policy` | hogy egy általunk megnyitott idegen ablak hozzáférjen a miénkhez |
 */
const BIZTONSAGI_FEJLECEK = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Az `X-Powered-By: Next.js` fejléc csak azt árulja el egy támadónak, milyen
  // sebezhetőségeket érdemes kipróbálnia.
  poweredByHeader: false,

  async headers() {
    return [{ source: "/:path*", headers: BIZTONSAGI_FEJLECEK }];
  },
};

export default nextConfig;
