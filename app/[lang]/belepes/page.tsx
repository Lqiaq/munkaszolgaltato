import type { Metadata } from "next";
import { Suspense } from "react";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";
import { BelepesUrlap } from "./urlap";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/belepes", {
    cim: t.hitelesites.belepes.meta.cim,
    leiras: t.hitelesites.belepes.meta.leiras,
    indexelheto: false,
  });
}

export default async function BelepesOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);

  return (
    <Suspense>
      <BelepesUrlap
        szovegek={t.hitelesites}
        visszaCimke={t.kozos.gombok.visszaFooldalra}
        vagyCimke={t.kozos.vagy}
      />
    </Suspense>
  );
}
