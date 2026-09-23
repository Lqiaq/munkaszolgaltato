import type { Metadata } from "next";
import Link from "@/components/hivatkozas";
import { MapPin, Wallet, Clock, SearchX, MoveRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Card, EmptyState, SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { sajatJelentkezesek } from "@/lib/ajanlas";
import { aktualisSzotar, szotar } from "@/lib/i18n";
import { nyelvVagyAlap, TERULET } from "@/lib/i18n/beallitas";
import { szam } from "@/lib/i18n/sablon";
import type { Szotar } from "@/lib/i18n/szotar/hu";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return { title: t.jelolt.jelentkezeseim.meta.cim };
}

/** Az állapotok emberi nevei. A jelölt ne kódokat lásson. */
function allapotok(t: Szotar): Record<string, { cimke: string; magyarazat: string }> {
  return t.jelolt.jelentkezeseim.allapotok;
}

export default async function JelentkezeseimOldal() {
  const { nyelv, t } = await aktualisSzotar();
  const j = t.jelolt.jelentkezeseim;
  const ALLAPOT = allapotok(t);
  const felhasznalo = (await belepettFelhasznalo())!;
  const sorok = await sajatJelentkezesek(felhasznalo.id);
  sorok.sort((a, b) => b.jelentkezes.createdAt - a.jelentkezes.createdAt);

  return (
    <div
      className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 pb-16 pt-8 md:px-6 md:pb-20"
    >
      <SectionTitle cim={j.cim} leiras={j.leiras} />

      {sorok.length === 0 ? (
        <EmptyState icon={SearchX} cim={j.ures.cim} leiras={j.ures.leiras}>
          <ButtonLink href="/munkalehetosegek" size="lg">
            {j.ures.gomb}
            <MoveRight className="size-4" aria-hidden />
          </ButtonLink>
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-3">
          {sorok.map(({ jelentkezes, pozicio: z }) => {
            const allapot = ALLAPOT[jelentkezes.allapot] ?? ALLAPOT.uj;
            return (
              <li key={jelentkezes.id}>
                <Link href={`/munkalehetosegek/${z.id}`} className="block">
                  <Card interactive>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <p className="text-caption font-medium text-text-tertiary">
                            {z.cegnev}
                          </p>
                          <h2 className="text-h3 font-semibold">{z.pozicio}</h2>
                        </div>

                        <dl className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-text-secondary">
                          <div className="inline-flex items-center gap-1.5">
                            <MapPin className="size-4 shrink-0" aria-hidden />
                            <dt className="sr-only">{j.helyszinSrOnly}</dt>
                            <dd>
                              {z.telepules ? `${z.telepules}, ` : ""}
                              {z.megye}
                            </dd>
                          </div>
                          {z.berMin !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Wallet className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">{j.berSrOnly}</dt>
                              <dd className="font-medium text-text-primary tabular-nums">
                                {szam(nyelv, z.berMin)}
                                {z.berMax
                                  ? ` – ${szam(nyelv, z.berMax)}`
                                  : ""}{" "}
                                {j.penznemRovidites}
                              </dd>
                            </div>
                          )}
                          <div className="inline-flex items-center gap-1.5">
                            <Clock className="size-4 shrink-0" aria-hidden />
                            <dt className="sr-only">{j.jelentkezesIdejeSrOnly}</dt>
                            <dd>
                              {new Date(
                                jelentkezes.createdAt
                              ).toLocaleDateString(TERULET[nyelv])}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-col items-start gap-2 sm:items-end">
                        <Badge
                          variant={
                            jelentkezes.allapot === "meghivva"
                              ? "success"
                              : jelentkezes.allapot === "elutasitva"
                                ? "neutral"
                                : "accent"
                          }
                        >
                          {allapot.cimke}
                        </Badge>
                        <p className="max-w-[28ch] text-caption text-text-tertiary sm:text-right">
                          {allapot.magyarazat}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <p className="text-caption text-text-tertiary">{j.lablec}</p>
    </div>
  );
}
