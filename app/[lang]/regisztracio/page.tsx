import type { Metadata } from "next";
import { Suspense } from "react";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret } from "@/components/ui/belepteto-keret";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";
import { RegisztracioUrlap } from "./urlap";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  // A regisztráció indexelhető: erre keresnek rá („regisztráció állás").
  return oldalMeta(nyelv, "/regisztracio", {
    cim: t.regisztracio.meta.cim,
    leiras: t.regisztracio.meta.leiras,
  });
}

/**
 * A regisztráció — szerveroldali keret, kliensoldali űrlap.
 *
 * A szétválasztás oka: a szótár csak a szerveren érhető el (`server-only`),
 * az űrlap viszont állapotot tart (szerepválasztó, jelszóerősség). Az oldal
 * betölti a szövegeket, és propként adja át.
 *
 * `Suspense`: az űrlap a `useSearchParams`-ból olvassa a kezdő szerepet és a
 * `tovabb` címet.
 */
export default async function RegisztracioOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);

  return (
    <BelepteteKeret szelesseg="szeles" szovegek={t.hitelesites.keret}>
      <div className="flex flex-col">
        <VisszaLink cimke={t.kozos.gombok.visszaFooldalra} />
        <Suspense>
          <RegisztracioUrlap
            szovegek={{
              oldal: t.regisztracio,
              jelszo: t.hitelesites.jelszoErosseg,
              telefonSugo: t.kozos.telefon.sugo,
            }}
          />
        </Suspense>
      </div>
    </BelepteteKeret>
  );
}
