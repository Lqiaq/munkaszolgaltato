import type { Metadata } from "next";
import { ErtesitesekNezet } from "@/components/ertesitesek-nezet";
import { aktualisSzotar, szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return { title: t.jelolt.ertesitesek.meta.cim };
}

export default async function JeloltErtesitesek() {
  const { t } = await aktualisSzotar();
  const e = t.jelolt.ertesitesek;
  return (
    <div className="mx-auto max-w-[1180px] px-4 pb-16 pt-8 md:px-6 md:pb-20">
      <ErtesitesekNezet leiras={e.leiras} peldak={e.peldak} />
    </div>
  );
}
