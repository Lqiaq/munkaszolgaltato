import type { MetadataRoute } from "next";
import { and, eq, isNotNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { poziciok } from "@/lib/schema";
import { NYELVEK, utvonal } from "@/lib/i18n/beallitas";
import { OLDAL_CIM, nyelviValtozatok } from "@/lib/seo";

/**
 * `sitemap.xml` — a keresőnek szóló oldaltérkép.
 *
 * Minden publikus oldal mindhárom nyelven szerepel, és mindegyik bejegyzés
 * megmondja a másik két nyelvi változatát is (`hreflang`). Így a Google
 * egy oldal három változatát egy oldalnak tekinti, nem három duplikátumnak.
 *
 * ## A hirdetések — szándékosan kikapcsolva
 *
 * A mostani hirdetések **kitalált bemutatóadatok**. Ha a térképbe tennénk
 * őket, a Google valódi álláshirdetésként indexelné őket — egy nem létező
 * munkára jelentkező látogató pedig a termék hitelét viszi el.
 *
 * Éles adatnál: `SITEMAP_HIRDETESEK=1` környezeti változó. Ekkor csak a
 * publikus, valódi munkáltatóhoz tartozó hirdetések kerülnek be.
 *
 * `dynamic`: a térkép kérésenként épül, mert a hirdetések az adatbázisból
 * jönnek — építéskor nem kell élő adatbázis.
 */
export const dynamic = "force-dynamic";

/** A publikus oldalak, előtag nélkül — és hogy milyen gyakran változnak. */
const OLDALAK: { ut: string; gyakorisag: "daily" | "weekly" | "monthly"; fontossag: number }[] = [
  { ut: "/", gyakorisag: "weekly", fontossag: 1 },
  { ut: "/regisztracio", gyakorisag: "monthly", fontossag: 0.9 },
  { ut: "/hogyan-mukodik", gyakorisag: "monthly", fontossag: 0.8 },
  { ut: "/munkalehetosegek", gyakorisag: "daily", fontossag: 0.7 },
  { ut: "/ugyfelszolgalat", gyakorisag: "monthly", fontossag: 0.5 },
  { ut: "/adatkezeles", gyakorisag: "monthly", fontossag: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const bejegyzesek: MetadataRoute.Sitemap = [];

  for (const { ut, gyakorisag, fontossag } of OLDALAK) {
    bejegyzesek.push(
      ...mindenNyelven(ut, { changeFrequency: gyakorisag, priority: fontossag })
    );
  }

  if (process.env.SITEMAP_HIRDETESEK === "1") {
    const hirdetesek = await db
      .select({ id: poziciok.id, createdAt: poziciok.createdAt })
      .from(poziciok)
      .where(and(eq(poziciok.publikus, true), isNotNull(poziciok.munkaltatoId)))
      .all();

    for (const h of hirdetesek) {
      bejegyzesek.push(
        ...mindenNyelven(`/munkalehetosegek/${h.id}`, {
          lastModified: new Date(h.createdAt),
          changeFrequency: "weekly",
          priority: 0.6,
        })
      );
    }
  }

  return bejegyzesek;
}

type Bejegyzes = MetadataRoute.Sitemap[number];

/** Egy oldal bejegyzése mindhárom nyelven, a többi nyelvi változatra mutatva. */
function mindenNyelven(
  ut: string,
  adat: Omit<Bejegyzes, "url" | "alternates">
): Bejegyzes[] {
  const alternates = { languages: abszolut(nyelviValtozatok(ut)) };
  return NYELVEK.map((ny) => ({
    url: `${OLDAL_CIM}${utvonal(ny, ut)}`,
    ...adat,
    alternates,
  }));
}

function abszolut(valtozatok: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(valtozatok).map(([ny, ut]) => [ny, `${OLDAL_CIM}${ut}`])
  );
}
