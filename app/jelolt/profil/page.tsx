import { eq } from "drizzle-orm";
import { SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { ProfilUrlap } from "./profil-urlap";
import { LathatosagKapcsolo } from "./lathatosag-kapcsolo";

export default async function ProfilOldal() {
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
      <SectionTitle
        cim="Profilom"
        leiras="Ezt látják a munkáltatók, amikor keresnek. Az elérhetőséged rejtve marad, amíg el nem fogadsz egy ajánlatot."
      />
      <LathatosagKapcsolo kezdo={profil.lathato} />
      <ProfilUrlap profil={profil} felhasznalo={felhasznalo} />
    </div>
  );
}
