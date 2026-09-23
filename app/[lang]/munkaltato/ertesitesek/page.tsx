import type { Metadata } from "next";
import { ErtesitesekNezet } from "@/components/ertesitesek-nezet";
import { aktualisSzotar } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await aktualisSzotar();
  return { title: t.munkaltato.ertesitesek.meta.cim };
}

export default async function MunkaltatoErtesitesek() {
  const { t } = await aktualisSzotar();
  const e = t.munkaltato.ertesitesek;
  return <ErtesitesekNezet leiras={e.leiras} peldak={e.peldak} />;
}
