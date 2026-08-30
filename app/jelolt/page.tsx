import { eq } from "drizzle-orm";
import { Sparkles, Eye, Inbox } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import {
  Card,
  Badge,
  ProgressMeter,
  SectionTitle,
  EmptyState,
} from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";

/**
 * A teljesség számítása. Ü1-ben ez a valódi mezőstruktúrához igazodik,
 * és szakmánként eltérő súlyokat kap.
 */
function teljesseg(profil: typeof jeloltProfilok.$inferSelect | undefined) {
  if (!profil) return 0;
  const mezok = [
    profil.szakma,
    profil.tapasztalatEv,
    profil.megye,
    profil.berigenyMin,
    profil.bejarasKm,
    profil.mikortol,
    profil.jogositvanyok,
    profil.bemutatkozas,
  ];
  const kitoltott = mezok.filter(
    (m) => m !== null && m !== undefined && m !== ""
  ).length;
  return (kitoltott / mezok.length) * 100;
}

export default async function JeloltAttekintes() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const profil = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.userId, felhasznalo.id))
    .get();

  const szazalek = teljesseg(profil);
  const keszE = szazalek >= 80;

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle
        cim={`Szia, ${felhasznalo.nev.split(" ")[0]}!`}
        leiras="Itt látod, hol tart a profilod, és ide érkeznek a munkáltatói ajánlatok."
      />

      <Card>
        <div className="flex flex-col gap-5">
          <ProgressMeter ertek={szazalek} />
          {keszE ? (
            <div className="flex items-start gap-3">
              <Eye className="mt-0.5 size-5 shrink-0 text-status-success" aria-hidden />
              <div>
                <p className="text-body-sm font-medium">
                  A profilod látható a munkáltatóknak.
                </p>
                <p className="mt-1 text-body-sm text-text-secondary">
                  Az elérhetőséged rejtve marad, amíg el nem fogadsz egy ajánlatot.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 size-5 shrink-0 text-accent-primary" aria-hidden />
              <div>
                <p className="text-body-sm font-medium">
                  Töltsd ki a profilod, hogy megtaláljanak.
                </p>
                <p className="mt-1 text-body-sm text-text-secondary">
                  Minél többet adsz meg, annál pontosabb ajánlatokat kapsz. Nem
                  kell egyszerre — bármikor folytathatod.
                </p>
              </div>
            </div>
          )}
          <div>
            <ButtonLink href="/jelolt/profil" size="lg">
              {szazalek === 0 ? "Profil kitöltése" : "Profil folytatása"}
            </ButtonLink>
          </div>
        </div>
      </Card>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-h2 font-semibold tracking-tight">Ajánlataid</h2>
          <Badge>0 új</Badge>
        </div>
        <EmptyState
          icon={Inbox}
          cim="Még nem érkezett ajánlat"
          leiras="Amint egy munkáltató rád talál, itt jelenik meg az ajánlata. Szólunk, amint történik valami."
        />
      </section>
    </div>
  );
}
