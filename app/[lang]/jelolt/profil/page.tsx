import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { ProfilUrlap } from "./profil-urlap";
import { LathatosagKapcsolo } from "./lathatosag-kapcsolo";
import { aktualisSzotar, szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return { title: t.jelolt.profil.meta.cim };
}

export default async function ProfilOldal() {
  const { t } = await aktualisSzotar();
  const p = t.jelolt.profil;
  const felhasznalo = (await belepettFelhasznalo())!;
  const profil = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.userId, felhasznalo.id))
    .get();

  if (!profil) return null;

  return (
    <div
      className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 pb-16 pt-8 md:px-6 md:pb-20"
    >
      <SectionTitle cim={p.cim} leiras={p.leiras} />
      <LathatosagKapcsolo kezdo={profil.lathato} szovegek={p.lathatosag} />
      <ProfilUrlap
        profil={profil}
        felhasznalo={felhasznalo}
        szovegek={p}
        torzsadat={t.torzsadat}
        telefonSugo={t.kozos.telefon.sugo}
      />
    </div>
  );
}
