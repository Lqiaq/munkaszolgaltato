import { eq } from "drizzle-orm";
import { Inbox, Search, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok, munkaltatoProfilok } from "@/lib/schema";
import { munkaltatoPoziciok } from "@/lib/ajanlas";

export default async function MunkaltatoAttekintes() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const ceg = await db
    .select()
    .from(munkaltatoProfilok)
    .where(eq(munkaltatoProfilok.userId, felhasznalo.id))
    .get();

  const elerheto = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.lathato, true))
    .all();

  const sajat = await munkaltatoPoziciok(felhasznalo.id);
  const jelentkezesek = sajat.reduce((n, s) => n + s.jelentkezesSzam, 0);

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle
        cim={ceg?.cegnev ?? "Munkáltatói fiók"}
        leiras="A beérkezett jelentkezéseket rangsorolva kapod meg, indoklással. Nem önéletrajzokat nézel át, hanem sorrendet."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <Users className="size-5 text-accent-primary" aria-hidden />
          <p className="mt-4 text-h1 font-semibold tabular-nums">
            {elerheto.length}
          </p>
          <p className="mt-1 text-body-sm text-text-secondary">
            elérhető jelölt az adatbázisban
          </p>
        </Card>
        <Card>
          <Inbox className="size-5 text-accent-primary" aria-hidden />
          <p className="mt-4 text-h1 font-semibold tabular-nums">
            {jelentkezesek}
          </p>
          <p className="mt-1 text-body-sm text-text-secondary">
            beérkezett jelentkezés
          </p>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <Search className="mt-0.5 size-5 shrink-0 text-accent-primary" aria-hidden />
            <div>
              <h2 className="text-h3 font-semibold">
                Kezdd a jelentkezésekkel
              </h2>
              <p className="mt-1 max-w-[60ch] text-body-sm text-text-secondary">
                A pozícióidra érkezett jelentkezéseket sorba rendezve mutatjuk:
                szakma, tapasztalat, bérigény, lakóhely alapján. Minden sor
                mellett ott áll, miért került oda.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/munkaltato/poziciok" size="lg">
              Pozícióim és jelentkezők
            </ButtonLink>
            <ButtonLink href="/munkaltato/kereses" size="lg" variant="secondary">
              Jelöltek keresése
            </ButtonLink>
          </div>
        </div>
      </Card>
    </div>
  );
}
