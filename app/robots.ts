import type { MetadataRoute } from "next";
import { NYELVEK, utvonal } from "@/lib/i18n/beallitas";
import { OLDAL_CIM } from "@/lib/seo";

/**
 * `robots.txt` — mit járhat be a keresőrobot.
 *
 * A belépés mögötti területeket kizárjuk: a robot ott úgyis csak a
 * belépőoldalra jutna, és feleslegesen pazarolná rá a bejárási keretet.
 * Mindhárom nyelvi változatot felsoroljuk (`/jelolt`, `/en/jelolt`, …).
 *
 * ⚠️ A `robots.txt` **nem biztonsági határ** — csak kérés a jól nevelt
 * robotoknak. A védelmet a middleware és a layoutok adják.
 */
export default function robots(): MetadataRoute.Robots {
  const tiltott = ["/jelolt", "/munkaltato", "/admin", "/ui"].flatMap((ut) =>
    NYELVEK.map((ny) => utvonal(ny, ut))
  );

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [...tiltott, "/api/"],
      },
    ],
    sitemap: `${OLDAL_CIM}/sitemap.xml`,
    host: OLDAL_CIM,
  };
}
