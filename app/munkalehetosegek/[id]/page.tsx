import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import {
  MapPin,
  Wallet,
  Clock,
  Home,
  CheckCircle2,
  MoveRight,
  Info,
} from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { ButtonLink } from "@/components/ui/button";
import { VisszaLink } from "@/components/ui/vissza-link";
import { Badge, Card } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { poziciok } from "@/lib/schema";

type Props = { params: Promise<{ id: string }> };

async function pozicioBetolt(id: string) {
  return db.select().from(poziciok).where(eq(poziciok.id, id)).get();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const z = await pozicioBetolt(id);
  if (!z) return { title: "Nem található — Munkaerőpiac" };
  return {
    title: `${z.pozicio} — ${z.telepules ?? z.megye} | Munkaerőpiac`,
    description: z.leiras ?? undefined,
  };
}

export default async function PozicioOldal({ params }: Props) {
  const { id } = await params;
  const z = await pozicioBetolt(id);
  if (!z || !z.publikus) notFound();

  // A belépett jelöltnek nincs mit „elkészítenie" — neki más zárás jár.
  const felhasznalo = await belepettFelhasznalo();
  const beleptJelolt = felhasznalo?.role === "jelolt";

  const elvarasLista = z.elvarasok?.split("·").map((e) => e.trim()) ?? [];

  return (
    <>
      <PublicHeader />

      <main className="mx-auto flex max-w-[820px] flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
        <VisszaLink href="/munkalehetosegek" cimke="Vissza a lehetőségekhez" />

        <header className="flex flex-col gap-3">
          <p className="text-body-sm font-medium text-text-tertiary">
            {z.cegnev}
          </p>
          <h1 className="text-h1 font-semibold tracking-tight">{z.pozicio}</h1>
          <div className="flex flex-wrap gap-2">
            {z.azonnali && <Badge variant="accent">Azonnali kezdés</Badge>}
            {z.szallas && (
              <Badge>
                <Home className="mr-1 inline size-3" aria-hidden />
                Szállás biztosított
              </Badge>
            )}
            {z.muszak && <Badge>{z.muszak}</Badge>}
          </div>
        </header>

        {/* Alapadatok */}
        <Card>
          <dl className="grid gap-5 sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
                <Wallet className="size-4" aria-hidden />
                Bér
              </dt>
              <dd className="text-body font-semibold tabular-nums">
                {z.berMin
                  ? `${z.berMin.toLocaleString("hu-HU")}${
                      z.berMax ? ` – ${z.berMax.toLocaleString("hu-HU")}` : ""
                    } Ft / hó`
                  : "Megegyezés szerint"}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
                <MapPin className="size-4" aria-hidden />
                Helyszín
              </dt>
              <dd className="text-body">
                {z.telepules ? `${z.telepules}, ` : ""}
                {z.megye}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
                <Clock className="size-4" aria-hidden />
                Munkarend
              </dt>
              <dd className="text-body">{z.muszak ?? "Egyeztetés szerint"}</dd>
            </div>
          </dl>
        </Card>

        {z.leiras && (
          <section className="flex flex-col gap-3">
            <h2 className="text-h2 font-semibold tracking-tight">A munkáról</h2>
            <p className="max-w-[68ch] text-body text-text-secondary">
              {z.leiras}
            </p>
          </section>
        )}

        {elvarasLista.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-h2 font-semibold tracking-tight">
              Mit várnak el
            </h2>
            <ul className="flex flex-col gap-2">
              {elvarasLista.map((e) => (
                <li
                  key={e}
                  className="flex items-start gap-3 text-body text-text-secondary"
                >
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-status-success"
                    aria-hidden
                  />
                  {e}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* A konverziós pont — itt derül ki, hogy nem pályázni kell */}
        <section className="flex flex-col items-start gap-4 rounded-lg border border-accent-primary/25 bg-accent-soft p-8">
          {beleptJelolt ? (
            <>
              <h2 className="max-w-[34ch] text-h2 font-semibold tracking-tight text-text-primary">
                Ilyen munkákat ajánlunk neked a feltételeid alapján.
              </h2>
              <p className="max-w-[60ch] text-body text-text-secondary">
                Minél pontosabban adod meg, mi érdekel, hol és mennyiért,
                annál jobban fognak illeni hozzád az ajánlásaink.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/jelolt/ajanlatok" size="lg" pill>
                  Ajánlataim
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink href="/jelolt/profil" size="lg" variant="secondary" pill>
                  Feltételek módosítása
                </ButtonLink>
              </div>
            </>
          ) : (
            <>
              <h2 className="max-w-[30ch] text-h2 font-semibold tracking-tight text-text-primary">
                Érdekel egy ilyen munka?
              </h2>
              <p className="max-w-[60ch] text-body text-text-secondary">
                Készíts profilt — megadod, mit tudsz, milyen munka érdekel, hol
                és mennyiért. Onnantól az ehhez hasonló lehetőségeket
                automatikusan kiajánljuk neked, és a munkáltatók is
                megkereshetnek. Nagyjából húsz perc, egyszer.
              </p>
              <ButtonLink href="/regisztracio?szerep=jelolt" size="lg" pill>
                Profilt készítek
                <MoveRight className="size-4" aria-hidden />
              </ButtonLink>
              <p className="text-caption text-text-tertiary">
                Ingyenes, és bármikor törölheted.
              </p>
            </>
          )}
        </section>

        {/* Őszinteség: ez minta */}
        {z.munkaltatoId === null && (
          <p className="inline-flex items-start gap-2 text-caption text-text-tertiary">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Ez egy minta-pozíció, amit a rendszer bemutatásához készítettünk —
            nem valódi álláshirdetés.
          </p>
        )}
      </main>

      <PublicFooter />
    </>
  );
}
