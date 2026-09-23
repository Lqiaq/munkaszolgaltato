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
import { jelentkezettE } from "@/lib/ajanlas";
import { JelentkezesGomb } from "@/components/jelentkezes-gomb";
import { db } from "@/lib/db";
import { poziciok } from "@/lib/schema";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap, utvonal } from "@/lib/i18n/beallitas";
import { szam } from "@/lib/i18n/sablon";
import { muszakCimke } from "@/lib/i18n/cimkek";
import { oldalMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; id: string }> };

async function pozicioBetolt(id: string) {
  return db.select().from(poziciok).where(eq(poziciok.id, id)).get();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const nyelv = nyelvVagyAlap(lang);
  const t = szotar(nyelv);
  const z = await pozicioBetolt(id);
  const ut = `/munkalehetosegek/${id}`;
  if (!z) {
    return oldalMeta(nyelv, ut, { cim: t.allasok.reszletek.meta.nemTalalhato });
  }
  return oldalMeta(nyelv, ut, {
    cim: `${z.pozicio} — ${z.telepules ?? z.megye}`,
    leiras: z.leiras ?? undefined,
  });
}

export default async function PozicioOldal({ params }: Props) {
  const { lang, id } = await params;
  const nyelv = nyelvVagyAlap(lang);
  const t = szotar(nyelv);
  const z = await pozicioBetolt(id);
  if (!z || !z.publikus) notFound();

  const felhasznalo = await belepettFelhasznalo();
  const beleptJelolt = felhasznalo?.role === "jelolt";
  const marJelentkezett = beleptJelolt
    ? await jelentkezettE(z.id, felhasznalo!.id)
    : false;

  const elvarasLista = z.elvarasok?.split("·").map((e) => e.trim()) ?? [];

  return (
    <>
      <PublicHeader />

      <main className="mx-auto flex max-w-[820px] flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
        <VisszaLink href="/munkalehetosegek" cimke={t.allasok.reszletek.vissza} />

        <header className="flex flex-col gap-3">
          <p className="text-body-sm font-medium text-text-tertiary">
            {z.cegnev}
          </p>
          <h1 className="text-h1 font-semibold tracking-tight">{z.pozicio}</h1>
          <div className="flex flex-wrap gap-2">
            {z.azonnali && (
              <Badge variant="accent">{t.allasok.reszletek.azonnaliKezdes}</Badge>
            )}
            {z.szallas && (
              <Badge>
                <Home className="mr-1 inline size-3" aria-hidden />
                {t.allasok.reszletek.szallasBiztositott}
              </Badge>
            )}
            {z.muszak && <Badge>{muszakCimke(t.torzsadat, z.muszak)}</Badge>}
          </div>
        </header>

        {/* Alapadatok */}
        <Card>
          <dl className="grid gap-5 sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
                <Wallet className="size-4" aria-hidden />
                {t.allasok.ber.cimke}
              </dt>
              <dd className="text-body font-semibold tabular-nums">
                {z.berMin
                  ? `${szam(nyelv, z.berMin)}${
                      z.berMax ? ` – ${szam(nyelv, z.berMax)}` : ""
                    } ${t.allasok.ber.havonta}`
                  : t.allasok.ber.megegyezesSzerint}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
                <MapPin className="size-4" aria-hidden />
                {t.allasok.reszletek.helyszinCimke}
              </dt>
              <dd className="text-body">
                {z.telepules ? `${z.telepules}, ` : ""}
                {z.megye}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
                <Clock className="size-4" aria-hidden />
                {t.allasok.reszletek.munkarendCimke}
              </dt>
              <dd className="text-body">
                {z.muszak
                  ? muszakCimke(t.torzsadat, z.muszak)
                  : t.allasok.reszletek.munkarendEgyeztetesSzerint}
              </dd>
            </div>
          </dl>
        </Card>

        {z.leiras && (
          <section className="flex flex-col gap-3">
            <h2 className="text-h2 font-semibold tracking-tight">
              {t.allasok.reszletek.munkarolCim}
            </h2>
            <p className="max-w-[68ch] text-body text-text-secondary">
              {z.leiras}
            </p>
          </section>
        )}

        {elvarasLista.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-h2 font-semibold tracking-tight">
              {t.allasok.reszletek.elvarasokCim}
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

        {/* A cselekvés: jelentkezés. Ez a termék fő útja. */}
        <section className="flex flex-col items-start gap-4 rounded-lg border border-accent-primary/25 bg-accent-soft p-8">
          {beleptJelolt ? (
            <>
              <h2 className="max-w-[30ch] text-h2 font-semibold tracking-tight text-text-primary">
                {t.allasok.reszletek.cta.cim}
              </h2>
              <p className="max-w-[60ch] text-body text-text-secondary">
                {t.allasok.reszletek.cta.beleptSzoveg}
              </p>
              <JelentkezesGomb
                pozicioId={z.id}
                marJelentkezett={marJelentkezett}
                szovegek={t.allasok.jelentkezesGomb}
              />
            </>
          ) : (
            <>
              <h2 className="max-w-[30ch] text-h2 font-semibold tracking-tight text-text-primary">
                {t.allasok.reszletek.cta.cim}
              </h2>
              <p className="max-w-[60ch] text-body text-text-secondary">
                {t.allasok.reszletek.cta.nincsBeleptSzoveg}
              </p>
              <ButtonLink
                href={`/belepes?tovabb=${encodeURIComponent(utvonal(nyelv, `/munkalehetosegek/${z.id}`))}`}
                size="lg"
                pill
              >
                {t.allasok.reszletek.cta.jelentkezem}
                <MoveRight className="size-4" aria-hidden />
              </ButtonLink>
              <p className="text-caption text-text-tertiary">
                {t.allasok.reszletek.cta.ingyenes}
              </p>
            </>
          )}
        </section>

        {/* Őszinteség: ez minta */}
        {z.munkaltatoId === null && (
          <p className="inline-flex items-start gap-2 text-caption text-text-tertiary">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {t.allasok.reszletek.mintaMegjegyzes}
          </p>
        )}
      </main>

      <PublicFooter />
    </>
  );
}
