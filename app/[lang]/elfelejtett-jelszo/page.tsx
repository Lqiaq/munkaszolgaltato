import type { Metadata } from "next";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";
import { ElfelejtettJelszoUrlap } from "./urlap";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/elfelejtett-jelszo", {
    cim: t.hitelesites.elfelejtettJelszo.meta.cim,
    leiras: t.hitelesites.elfelejtettJelszo.meta.leiras,
    indexelheto: false,
  });
}

export default async function ElfelejtettJelszoOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);

  return <ElfelejtettJelszoUrlap szovegek={t.hitelesites} />;
}
