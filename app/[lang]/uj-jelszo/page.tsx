import type { Metadata } from "next";
import { Suspense } from "react";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";
import { UjJelszoUrlap } from "./urlap";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/uj-jelszo", {
    cim: t.hitelesites.ujJelszo.meta.cim,
    leiras: t.hitelesites.ujJelszo.meta.leiras,
    indexelheto: false,
  });
}

export default async function UjJelszoOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);

  return (
    <Suspense>
      <UjJelszoUrlap szovegek={t.hitelesites} />
    </Suspense>
  );
}
