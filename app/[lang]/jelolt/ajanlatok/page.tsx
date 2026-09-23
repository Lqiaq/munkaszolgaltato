import { indokSzoveg } from "@/lib/i18n/indok";
import type { Metadata } from "next";
import Link from "@/components/hivatkozas";
import { eq } from "drizzle-orm";
import {
  Inbox,
  Sparkles,
  MapPin,
  Wallet,
  Clock,
  Home,
  SearchX,
  MoveRight,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import {
  Badge,
  Card,
  EmptyState,
  SectionTitle,
} from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { ajanlasokJeloltnek } from "@/lib/ajanlas";
import { aktualisSzotar, szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { szam, tobbes } from "@/lib/i18n/sablon";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return { title: t.jelolt.ajanlatok.meta.cim };
}

/**
 * Neked ajánljuk — a böngészés mellé, nem helyette.
 *
 * A termék fő útja a keresés és a jelentkezés. Ez az oldal azt gyűjti össze,
 * ami a profil alapján illik a jelölthöz — segítségként, hogy ne kelljen
 * mindent végignéznie.
 */
export default async function AjanlatokOldal() {
  const { nyelv, t } = await aktualisSzotar();
  const a = t.jelolt.ajanlatok;
  const felhasznalo = (await belepettFelhasznalo())!;
  const profil = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.userId, felhasznalo.id))
    .get();

  const ajanlasok = profil ? await ajanlasokJeloltnek(profil) : [];
  const vanErdeklodes = !!profil?.erdeklodesiSzakmak?.trim();

  return (
    <div
      className="mx-auto flex max-w-[1180px] flex-col gap-10 px-4 pb-16 pt-8 md:px-6 md:pb-20"
    >
      <SectionTitle cim={a.cim} leiras={a.leiras} />

      {/* 1. Amit mi ajánlunk */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Sparkles className="size-5 text-accent-primary" aria-hidden />
          <h2 className="text-h2 font-semibold tracking-tight">{a.cim}</h2>
          {ajanlasok.length > 0 && (
            <Badge variant="accent">
              {tobbes(nyelv, ajanlasok.length, a.talalat)}
            </Badge>
          )}
        </div>

        {!vanErdeklodes ? (
          <EmptyState
            icon={SearchX}
            cim={a.nincsErdeklodes.cim}
            leiras={a.nincsErdeklodes.leiras}
          >
            <ButtonLink href="/jelolt/profil">{a.nincsErdeklodes.gomb}</ButtonLink>
          </EmptyState>
        ) : ajanlasok.length === 0 ? (
          <EmptyState
            icon={SearchX}
            cim={a.nincsIlleszkedes.cim}
            leiras={a.nincsIlleszkedes.leiras}
          >
            <ButtonLink href="/jelolt/profil" variant="secondary">
              {a.nincsIlleszkedes.gomb}
            </ButtonLink>
          </EmptyState>
        ) : (
          <ul className="flex flex-col gap-3">
            {ajanlasok.map(({ pozicio: z, pontszam, indokok }) => (
              <li key={z.id}>
                <Link href={`/munkalehetosegek/${z.id}`} className="block">
                  <Card interactive>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <p className="text-caption font-medium text-text-tertiary">
                            {z.cegnev}
                          </p>
                          <h3 className="text-h3 font-semibold">{z.pozicio}</h3>
                        </div>

                        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-text-secondary">
                          <div className="inline-flex items-center gap-1.5">
                            <MapPin className="size-4" aria-hidden />
                            <dt className="sr-only">{a.helyszinSrOnly}</dt>
                            <dd>
                              {z.telepules ? `${z.telepules}, ` : ""}
                              {z.megye}
                            </dd>
                          </div>
                          {z.berMin !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Wallet className="size-4" aria-hidden />
                              <dt className="sr-only">{a.berSrOnly}</dt>
                              <dd className="font-medium text-text-primary tabular-nums">
                                {szam(nyelv, z.berMin)}
                                {z.berMax
                                  ? ` – ${szam(nyelv, z.berMax)}`
                                  : ""}{" "}
                                {a.penznemRovidites}
                              </dd>
                            </div>
                          )}
                          {z.muszak && (
                            <div className="inline-flex items-center gap-1.5">
                              <Clock className="size-4" aria-hidden />
                              <dt className="sr-only">{a.muszakSrOnly}</dt>
                              <dd>{z.muszak}</dd>
                            </div>
                          )}
                          {z.szallas && (
                            <div className="inline-flex items-center gap-1.5">
                              <Home className="size-4" aria-hidden />
                              <dd>{a.szallas}</dd>
                            </div>
                          )}
                        </dl>

                        {/* Az indoklás — ne csak egy százalék álljon ott */}
                        {indokok.length > 0 && (
                          <ul className="flex flex-col gap-1">
                            {indokok.map((i) => (
                              <li
                                key={i.kod}
                                className="flex items-start gap-2 text-caption text-text-secondary"
                              >
                                <span
                                  aria-hidden
                                  className="mt-1.5 size-1 shrink-0 rounded-pill bg-accent-primary"
                                />
                                {indokSzoveg(nyelv, t, i)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="text-caption text-text-tertiary">
                          {a.illeszkedes}
                        </span>
                        <span className="text-h2 font-semibold tabular-nums text-accent-primary">
                          {pontszam}%
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="text-caption text-text-tertiary">{a.lablec}</p>
      </section>

      <p className="text-caption text-text-tertiary">{a.also}</p>
    </div>
  );
}
