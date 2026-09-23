import type { Metadata } from "next";
import { and, eq, gte, lte, isNotNull, like, or, sql, type SQL } from "drizzle-orm";
import Link from "@/components/hivatkozas";
import { SearchX, MapPin, Wallet, Route, Clock, MoveRight } from "lucide-react";
import { Badge, Card, EmptyState } from "@/components/ui/surfaces";
import { MunkaltatoFej } from "@/components/ui/munkaltato-fej";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { aktualisSzotar } from "@/lib/i18n";
import { kitolt, szam, tobbes } from "@/lib/i18n/sablon";
import { szakmaCimke } from "@/lib/i18n/cimkek";
import { Szurok } from "./szurok";
import { Kereso } from "./kereso";

type Params = Promise<Record<string, string | undefined>>;

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await aktualisSzotar();
  return { title: t.munkaltato.kereses.meta.cim };
}

export default async function KeresesOldal({
  searchParams,
}: {
  searchParams: Params;
}) {
  const p = await searchParams;
  const { nyelv, t } = await aktualisSzotar();
  const k = t.munkaltato.kereses;

  /**
   * A kemény szűrés SQL-ben fut — ez a DESIGN-döntés lényege: a strukturált
   * adaton nem kell AI. Az LLM majd csak a leszűrt halmazon rangsorol (Ü6).
   */
  const feltetelek: SQL[] = [eq(jeloltProfilok.lathato, true)];

  // Szabad szöveges keresés: egyszerre néz a szakmába, településbe,
  // jogosítványokba és a bemutatkozásba.
  const kulcsszo = p.q?.trim();
  if (kulcsszo) {
    const minta = `%${kulcsszo}%`;
    const szabadSzoveg = or(
      like(jeloltProfilok.szakma, minta),
      like(jeloltProfilok.telepules, minta),
      like(jeloltProfilok.megye, minta),
      like(jeloltProfilok.jogositvanyok, minta),
      like(jeloltProfilok.bemutatkozas, minta)
    );
    if (szabadSzoveg) feltetelek.push(szabadSzoveg);
  }

  if (p.szakma) feltetelek.push(eq(jeloltProfilok.szakma, p.szakma));
  if (p.megye) feltetelek.push(eq(jeloltProfilok.megye, p.megye));

  // A munkáltató bérkerete: csak az jön be, akinek az igénye ezt nem haladja meg.
  const ber = Number(p.ber);
  if (Number.isFinite(ber) && ber > 0) {
    feltetelek.push(lte(jeloltProfilok.berigenyMin, ber));
  }

  // A munkahely távolsága: csak az jön be, aki ennyit vállal.
  const tavolsag = Number(p.tavolsag);
  if (Number.isFinite(tavolsag) && tavolsag > 0) {
    feltetelek.push(gte(jeloltProfilok.bejarasKm, tavolsag));
  }

  if (p.szallas === "1") feltetelek.push(eq(jeloltProfilok.vallalSzallast, true));
  if (p.muszak === "1") feltetelek.push(eq(jeloltProfilok.vallalMuszakot, true));
  if (p.azonnal === "1") feltetelek.push(isNotNull(jeloltProfilok.szakma));

  const talalatok = await db
    .select()
    .from(jeloltProfilok)
    .where(and(...feltetelek))
    .limit(50)
    .all();

  // A tölcsér látható legyen: ennyi jelöltből szűkítettek le ennyire.
  // Ez a rendszer belső szűrője — a munkáltatónak nem kell 300 profilt néznie.
  const lathatoSor = await db
    .select({ darab: sql<number>`count(*)` })
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.lathato, true))
    .get();
  const osszesJelolt = lathatoSor?.darab ?? 0;

  return (
    <div className="flex flex-col gap-8">
      <MunkaltatoFej hol={k.hol} cim={k.cim} leiras={k.leiras} />

      <Kereso szovegek={k.kereso} kozos={t.kozos.kereso} />

      <div className="grid gap-6 md:grid-cols-[320px_1fr] md:items-start">
        <Szurok talalatok={talalatok.length} szovegek={k.szurok} torzsadat={t.torzsadat} />

        <section className="flex flex-col gap-4">
          <div className="hidden items-baseline justify-between md:flex">
            <h2 className="text-h3 font-semibold">
              {tobbes(nyelv, talalatok.length, k.talalat)}
            </h2>
            <p className="text-body-sm text-text-secondary tabular-nums">
              {tobbes(nyelv, osszesJelolt, k.szurve)}
            </p>
          </div>

          {talalatok.length === 0 ? (
            <EmptyState
              icon={SearchX}
              cim={k.ures.cim}
              leiras={
                kulcsszo
                  ? kitolt(k.ures.kulcsszavas, { kulcsszo })
                  : k.ures.altalanos
              }
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {talalatok.map((j) => (
                <li key={j.userId}>
                  <Card interactive>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-h3 font-semibold">
                            {j.szakma ? szakmaCimke(t.torzsadat, j.szakma) : k.szakmaHianyzik}
                          </h3>
                          {j.tapasztalatEv !== null && (
                            <Badge variant="accent">
                              {tobbes(nyelv, j.tapasztalatEv, k.tapasztalat)}
                            </Badge>
                          )}
                        </div>

                        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-text-secondary">
                          {j.megye && (
                            <div className="inline-flex items-center gap-1.5">
                              <MapPin className="size-4" aria-hidden />
                              <dt className="sr-only">{k.helyszinCimke}</dt>
                              <dd>
                                {j.telepules ? `${j.telepules}, ` : ""}
                                {j.megye}
                              </dd>
                            </div>
                          )}
                          {j.berigenyMin !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Wallet className="size-4" aria-hidden />
                              <dt className="sr-only">{k.berigenyCimke}</dt>
                              <dd className="tabular-nums">
                                {kitolt(k.berigenySablon, { osszeg: szam(nyelv, j.berigenyMin) })}
                              </dd>
                            </div>
                          )}
                          {j.bejarasKm !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Route className="size-4" aria-hidden />
                              <dt className="sr-only">{k.bejarasCimke}</dt>
                              <dd className="tabular-nums">
                                {kitolt(k.bejarasSablon, { n: j.bejarasKm })}
                              </dd>
                            </div>
                          )}
                          {j.mikortol && (
                            <div className="inline-flex items-center gap-1.5">
                              <Clock className="size-4" aria-hidden />
                              <dt className="sr-only">{k.mikortolCimke}</dt>
                              <dd>{j.mikortol}</dd>
                            </div>
                          )}
                        </dl>

                        <div className="flex flex-wrap gap-2">
                          {j.vallalSzallast && <Badge>{k.vallalSzallast}</Badge>}
                          {j.vallalMuszakot && <Badge>{k.vallalMuszakot}</Badge>}
                          {j.jogositvanyok && <Badge>{j.jogositvanyok}</Badge>}
                        </div>

                        {j.bemutatkozas && (
                          <p className="max-w-[68ch] text-body-sm text-text-secondary">
                            {j.bemutatkozas}
                          </p>
                        )}
                      </div>

                      <Link
                        href={`/munkaltato/jelolt/${j.userId}`}
                        className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md
                                   border border-border-default bg-surface-secondary px-5
                                   text-body font-medium text-text-primary
                                   transition-colors duration-150 ease-out
                                   hover:border-border-strong"
                      >
                        {k.megnezem}
                        <MoveRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}

          <p className="text-caption text-text-tertiary">{k.labjegyzet}</p>
        </section>
      </div>
    </div>
  );
}
