import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import type { Metadata } from "next";
import {
  MapPin,
  Wallet,
  Route,
  Clock,
  Home,
  Moon,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { VisszaLink } from "@/components/ui/vissza-link";
import { Badge, Card } from "@/components/ui/surfaces";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { aktualisSzotar } from "@/lib/i18n";
import { kitolt, szam, tobbes } from "@/lib/i18n/sablon";
import { szakmaCimke } from "@/lib/i18n/cimkek";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await aktualisSzotar();
  return { title: t.munkaltato.jeloltAdatlap.meta.cim };
}

/**
 * Jelölt részletes adatlapja a munkáltatónak.
 *
 * ⚠️ Szándékosan NINCS benne név, e-mail, telefon és pontos cím. A termék
 * ígérete az, hogy az elérhetőség csak elfogadott ajánlat után derül ki —
 * ezt itt, az adatlekérdezés szintjén tartjuk be, nem csak a felületen:
 * a `users` táblához hozzá sem nyúlunk.
 */
export default async function JeloltAdatlap({ params }: Props) {
  const { id } = await params;
  const { nyelv, t } = await aktualisSzotar();
  const ja = t.munkaltato.jeloltAdatlap;

  const j = await db
    .select()
    .from(jeloltProfilok)
    .where(and(eq(jeloltProfilok.userId, id), eq(jeloltProfilok.lathato, true)))
    .get();

  if (!j) notFound();

  const tulajdonsagok = [
    j.vallalSzallast && { icon: Home, cimke: ja.vallalSzallasosMunkat },
    j.vallalMuszakot && { icon: Moon, cimke: ja.vallalTobbMuszakot },
  ].filter(Boolean) as { icon: typeof Home; cimke: string }[];

  return (
    <div className="flex flex-col gap-8">
      <VisszaLink href="/munkaltato/kereses" cimke={ja.visszaCimke} />

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-h1 font-semibold tracking-tight">
            {j.szakma ? szakmaCimke(t.torzsadat, j.szakma) : ja.szakmaHianyzik}
          </h1>
          {j.tapasztalatEv !== null && (
            <Badge variant="accent">{tobbes(nyelv, j.tapasztalatEv, ja.tapasztalat)}</Badge>
          )}
        </div>
        <p className="text-body-sm text-text-secondary">
          {ja.azonositoCimke}{" "}
          <span className="font-mono text-caption">{j.userId.slice(0, 8)}</span>
        </p>
      </header>

      {/* Feltételek — ez az, ami alapján dönteni lehet */}
      <Card>
        <h2 className="text-h3 font-semibold">{ja.feltetelei}</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <Adat
            icon={Wallet}
            cimke={ja.adat.berigeny}
            ertek={
              j.berigenyMin
                ? kitolt(ja.berigenySablon, { osszeg: szam(nyelv, j.berigenyMin) })
                : ja.nincsMegadva
            }
            kiemelt
          />
          <Adat
            icon={MapPin}
            cimke={ja.adat.holLakik}
            ertek={
              j.megye
                ? `${j.telepules ? `${j.telepules}, ` : ""}${j.megye}`
                : ja.nincsMegadva
            }
          />
          <Adat
            icon={Route}
            cimke={ja.adat.vallaltBejaras}
            ertek={
              j.bejarasKm !== null
                ? kitolt(ja.bejarasSablon, { n: j.bejarasKm })
                : ja.nincsMegadva
            }
          />
          <Adat icon={Clock} cimke={ja.adat.mikortol} ertek={j.mikortol ?? ja.azonnal} />
        </dl>

        {tulajdonsagok.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
            {tulajdonsagok.map(({ icon: Icon, cimke }) => (
              <li key={cimke}>
                <Badge variant="success">
                  <Icon className="mr-1.5 inline size-3" aria-hidden />
                  {cimke}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {j.jogositvanyok && (
        <Card>
          <h2 className="inline-flex items-center gap-2 text-h3 font-semibold">
            <BadgeCheck className="size-5 text-accent-primary" aria-hidden />
            {ja.jogositvanyokCim}
          </h2>
          <p className="mt-3 text-body text-text-secondary">{j.jogositvanyok}</p>
        </Card>
      )}

      {j.bemutatkozas && (
        <Card>
          <h2 className="text-h3 font-semibold">{ja.bemutatkozasCim}</h2>
          <p className="mt-3 max-w-[68ch] text-body text-text-secondary">
            {j.bemutatkozas}
          </p>
        </Card>
      )}

      {/* Kapcsolatfelvétel — Ü4 */}
      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <div>
              <h2 className="text-h3 font-semibold">{ja.kapcsolatfelvetel.cim}</h2>
              <p className="mt-1 max-w-[68ch] text-body-sm text-text-secondary">
                {ja.kapcsolatfelvetel.leiras}
              </p>
            </div>
          </div>
          <div>
            <Button size="lg" disabled>
              {ja.kapcsolatfelvetel.gomb}
            </Button>
          </div>
          <p className="text-caption text-text-tertiary">
            {ja.kapcsolatfelvetel.labjegyzet}
          </p>
        </div>
      </Card>
    </div>
  );
}

function Adat({
  icon: Icon,
  cimke,
  ertek,
  kiemelt,
}: {
  icon: typeof Home;
  cimke: string;
  ertek: string;
  kiemelt?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
        <Icon className="size-4" aria-hidden />
        {cimke}
      </dt>
      <dd
        className={`text-body ${
          kiemelt ? "font-semibold tabular-nums text-text-primary" : ""
        }`}
      >
        {ertek}
      </dd>
    </div>
  );
}
