import type { Metadata } from "next";
import Link from "@/components/hivatkozas";
import Image from "next/image";
import { eq, sql } from "drizzle-orm";
import { Briefcase, MapPin, MoveRight, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { IlleszkedesJelzo, Megoszlas } from "@/components/ui/munkaltato-fej";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok, munkaltatoProfilok } from "@/lib/schema";
import { munkaltatoJelentkezesei, munkaltatoPoziciok } from "@/lib/ajanlas";
import { szotar, type Szotar } from "@/lib/i18n";
import { nyelvVagyAlap, type Nyelv } from "@/lib/i18n/beallitas";
import { szakmaCimke } from "@/lib/i18n/cimkek";
import { kitolt, szam, tobbes } from "@/lib/i18n/sablon";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = szotar(nyelvVagyAlap((await params).lang));
  return { title: t.munkaltatoAttekintes.meta.cim };
}

/**
 * Munkáltatói áttekintés.
 *
 * ## A lap tézise
 *
 * Ez az első, amit a munkáltató belépéskor lát — és ő az, aki fizet.
 *
 * A ReadyMatch **fordított keresés** (DESIGN.md 8.): a munkáltató nem hirdet
 * és vár, hanem keres. Ezért:
 *
 * 1. **A fő cselekvés a heroban van** — „Jelöltkeresés indítása".
 * 2. **A mérősor első száma az elérhető jelölteké** — az adatbázis maga a
 *    termék, ezt kell először látnia.
 * 3. **A három lépés** a keresés útját mutatja. Az első kettő ma is működik; a
 *    harmadik (elérhetőség feloldása csomaggal) még „Hamarosan".
 * 4. **A hirdetésekre érkezett jelentkezések rangsora** alul marad: működik,
 *    és jól mutatja a rangsoroló motort — de mellékút.
 *
 * ## Ahol tudatosan megszegjük a saját szabályunkat
 *
 * Sötét hero duotónus fotóval és kifakított laphátter — a `DESIGN.md` ezt
 * kivételként rögzíti, indoklással.
 *
 * ## A mozgás
 *
 * Az illeszkedés-sávok a saját értékükre nőnek ki — ez adatot kódol, nem
 * dekoráció. `prefers-reduced-motion` esetén nem indul el.
 */
export default async function MunkaltatoAttekintes({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const a = t.munkaltatoAttekintes;

  const felhasznalo = (await belepettFelhasznalo())!;

  const ceg = await db
    .select()
    .from(munkaltatoProfilok)
    .where(eq(munkaltatoProfilok.userId, felhasznalo.id))
    .get();

  const elerhetoSor = await db
    .select({ darab: sql<number>`count(*)` })
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.lathato, true))
    .get();
  const elerheto = elerhetoSor?.darab ?? 0;

  const sajat = await munkaltatoPoziciok(felhasznalo.id);
  const osszes = await munkaltatoJelentkezesei(felhasznalo.id);

  const legjobbak = osszes.slice(0, 4);
  const legfrissebb = osszes.reduce(
    (max, j) => Math.max(max, j.jelentkezes.createdAt),
    0
  );

  const savok = [
    { cimke: a.megoszlas.felett70, darab: osszes.filter((j) => j.pontszam >= 70).length },
    {
      cimke: a.megoszlas.kozott,
      darab: osszes.filter((j) => j.pontszam >= 40 && j.pontszam < 70).length,
    },
    { cimke: a.megoszlas.alatt40, darab: osszes.filter((j) => j.pontszam < 40).length },
  ];

  const merok = [
    { ertek: szam(nyelv, elerheto), cimke: a.mero.elerhetoCimke, alcimke: a.mero.elerhetoAl },
    { ertek: szam(nyelv, sajat.length), cimke: a.mero.poziciokCimke, alcimke: a.mero.poziciokAl },
    { ertek: szam(nyelv, osszes.length), cimke: a.mero.jelentkezesCimke, alcimke: a.mero.jelentkezesAl },
    {
      ertek: legfrissebb ? mikor(legfrissebb, nyelv, t) : "—",
      cimke: a.mero.legutobbiCimke,
      alcimke: a.mero.legutobbiAl,
    },
  ];

  return (
    <>
      {/*
        A műhelyfotó kifakítva, a képernyő széléig — a sötét hero KÖRÜL is ott
        van, a fehér margókban. `fixed`, mert a tartalomoszlop 1180 képpont
        széles, és egy belül elhelyezett réteg sosem érne ki a lap széléig.
        Indoklás: app/globals.css, `.munkaltato-hatter`.
      */}
      <div aria-hidden className="munkaltato-hatter pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10 flex flex-col gap-10">
        {/* ---------- Hero ---------- */}
        <section className="munkaltato-hero rounded-lg">
          <Image
            src="/hero-muhely.webp"
            alt=""
            aria-hidden
            fill
            priority
            sizes="(max-width: 1180px) 100vw, 1180px"
            className="object-cover object-[60%_center]"
          />

          <div className="relative z-[3] flex flex-col gap-8 p-6 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="text-caption font-semibold uppercase tracking-[0.14em] text-white/60">
                  {a.hero.felirat}
                </p>
                <h1 className="text-h1 font-semibold tracking-tight text-white">
                  {ceg?.cegnev ?? a.hero.cegTartalek}
                </h1>
                <p className="max-w-[54ch] text-body-sm text-white/75">{a.hero.bevezeto}</p>
              </div>

              <span className="inline-flex items-center gap-2 rounded-pill border border-white/25 px-3 py-1.5 text-caption font-medium uppercase tracking-[0.08em] text-white">
                <span aria-hidden className="size-1.5 rounded-pill bg-accent-turquoise" />
                {a.hero.aktiv}
              </span>
            </div>

            {/* A fő cselekvés — a heroban, fehér gombbal a sötét alapon.
                Mért kontraszt 11,8:1 (DESIGN.md, Mélykék felületek). */}
            <div>
              <ButtonLink
                href="/munkaltato/kereses"
                size="lg"
                pill
                className="!bg-white !text-accent-deep hover:!bg-white/90"
              >
                <Search className="size-4" aria-hidden />
                {a.hero.gomb}
              </ButtonLink>
            </div>

            {/* Mérősor a hero alján, fehéren. Az első szám az elérhető
                jelölteké: az adatbázis maga a termék. */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-4">
              {merok.map(({ ertek, cimke, alcimke }, i) => (
                <div
                  key={cimke + alcimke}
                  className={`flex flex-col gap-1 ${
                    i === 0 ? "sm:pr-6" : "sm:border-l sm:border-white/15 sm:px-6"
                  }`}
                >
                  <dd className="text-[1.5rem] font-semibold leading-none tabular-nums text-white sm:text-[2rem]">
                    {ertek}
                  </dd>
                  <dt className="text-body-sm leading-snug text-white/70">
                    {cimke}
                    <br />
                    {alcimke}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- A keresés útja — három lépés ---------- */}
        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">{a.lepesek.cim}</h2>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-border-default bg-border-subtle md:grid-cols-3">
            <Lepes
              szam="01"
              cim={a.lepesek.elso.cim}
              leiras={a.lepesek.elso.leiras}
              cselekves={a.lepesek.elso.cselekves}
              cel="/munkaltato/kereses"
              hamarosan={t.kozos.gombok.hamarosan}
            />
            <Lepes
              szam="02"
              cim={a.lepesek.masodik.cim}
              leiras={kitolt(a.lepesek.masodik.leiras, { n: szam(nyelv, elerheto) })}
              cselekves={a.lepesek.masodik.cselekves}
              cel="/munkaltato/kereses"
              hamarosan={t.kozos.gombok.hamarosan}
            />
            <Lepes
              szam="03"
              cim={a.lepesek.harmadik.cim}
              leiras={a.lepesek.harmadik.leiras}
              cselekves={a.lepesek.harmadik.cselekves}
              hamarosan={t.kozos.gombok.hamarosan}
              keszul
            />
          </ol>
        </section>

        {/* ---------- Mellékút: a hirdetésekre érkezett jelentkezők ---------- */}
        {legjobbak.length > 0 ? (
          <section className="grid gap-6 lg:grid-cols-[1fr_300px] lg:items-start">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-h2 font-semibold tracking-tight">{a.jelentkezok.cim}</h2>
                <Link
                  href="/munkaltato/poziciok"
                  className="inline-flex min-h-11 items-center gap-1.5 text-body-sm
                             font-medium text-accent-primary underline-offset-4
                             hover:underline"
                >
                  {a.jelentkezok.osszes}
                  <MoveRight className="size-4" aria-hidden />
                </Link>
              </div>

              <ol className="overflow-hidden rounded-lg border border-border-default">
                {legjobbak.map(({ jelentkezes, pozicio, profil, pontszam }, i) => (
                  <li key={jelentkezes.id} className="border-b border-border-subtle last:border-b-0">
                    <Link
                      href={`/munkaltato/poziciok/${pozicio.id}`}
                      className="flex flex-col gap-3 bg-surface-primary p-4
                                 transition-colors duration-150 ease-out
                                 hover:bg-surface-sunken sm:flex-row sm:items-center sm:gap-5"
                    >
                      <span
                        aria-hidden
                        className="w-6 shrink-0 text-body font-semibold tabular-nums text-text-tertiary"
                      >
                        {i + 1}
                      </span>

                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <p className="text-body font-semibold">
                          {profil?.szakma
                            ? szakmaCimke(t.torzsadat, profil.szakma)
                            : a.jelentkezok.nincsSzakma}
                        </p>
                        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-text-secondary">
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="size-3.5 shrink-0" aria-hidden />
                            {pozicio.pozicio}
                          </span>
                          {profil?.megye && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="size-3.5 shrink-0" aria-hidden />
                              {profil.megye}
                            </span>
                          )}
                        </p>
                      </div>

                      <IlleszkedesJelzo pontszam={pontszam} cimke={t.kozos.illeszkedes} keses={i} />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            {/* ---------- Megoszlás ---------- */}
            <aside className="flex flex-col gap-5 rounded-lg border border-border-default bg-surface-primary p-5">
              <div className="flex flex-col gap-1">
                <h2 className="text-h3 font-semibold tracking-tight">{a.megoszlas.cim}</h2>
                <p className="text-caption text-text-secondary">
                  {kitolt(a.megoszlas.osszegzes, {
                    n: szam(nyelv, osszes.length),
                    m: szam(nyelv, sajat.length),
                  })}
                </p>
              </div>

              <Megoszlas sorok={savok} />

              <p className="border-t border-border-subtle pt-4 text-caption text-text-tertiary">
                {a.megoszlas.lablec}
              </p>
            </aside>
          </section>
        ) : (
          <section className="flex flex-col items-start gap-3 rounded-lg border border-border-default bg-surface-primary p-6">
            <h2 className="text-h3 font-semibold tracking-tight">{a.mellekut.cim}</h2>
            <p className="max-w-[60ch] text-body-sm text-text-secondary">{a.mellekut.leiras}</p>
            <ButtonLink href="/munkaltato/poziciok" variant="secondary">
              {a.mellekut.gomb}
            </ButtonLink>
          </section>
        )}
      </div>
    </>
  );
}

/**
 * „Mikor volt" emberi nyelven.
 *
 * A dátum pontos, de a műszerfalon nem arra kíváncsi a munkáltató, hanem arra,
 * hogy **történik-e még valami.** A „3 napja" erre válaszol, olvasás nélkül.
 */
function mikor(idopont: number, nyelv: Nyelv, t: Szotar): string {
  const nap = Math.floor((Date.now() - idopont) / (24 * 60 * 60 * 1000));
  if (nap <= 0) return t.kozos.idopont.ma;
  if (nap === 1) return t.kozos.idopont.tegnap;
  return tobbes(nyelv, nap, t.kozos.idopont.napja);
}

/**
 * A munkáltató útjának egy lépése.
 *
 * A sorszám **nem dísz**: ez a három lépés valódi sorrend — keresés nélkül
 * nincs találat, találat nélkül nincs kit kiválasztani.
 *
 * A `keszul` állapotban a cselekvés **nem link, hanem szöveg.** Kattinthatónak
 * látszó, de sehova nem vivő elemet nem teszünk a felületre; a hely viszont
 * megmarad, hogy az elrendezés kész legyen, amikor a funkció is az lesz.
 */
function Lepes({
  szam,
  cim,
  leiras,
  cselekves,
  cel,
  hamarosan,
  keszul = false,
}: {
  szam: string;
  cim: string;
  leiras: string;
  cselekves: string;
  cel?: string;
  hamarosan: string;
  keszul?: boolean;
}) {
  return (
    <li className="flex flex-col gap-3 bg-surface-primary p-6">
      <span aria-hidden className="text-h2 font-semibold tabular-nums text-accent-primary">
        {szam}
      </span>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-h3 font-semibold tracking-tight">{cim}</h3>
        <p className="text-body-sm text-text-secondary">{leiras}</p>
      </div>

      {keszul || !cel ? (
        <p className="inline-flex min-h-11 flex-wrap items-center gap-2 text-body-sm font-medium text-text-tertiary">
          {cselekves}
          <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-caption">{hamarosan}</span>
        </p>
      ) : (
        <Link
          href={cel}
          className="inline-flex min-h-11 items-center gap-1.5 text-body-sm
                     font-medium text-accent-primary underline-offset-4
                     hover:underline"
        >
          {cselekves}
          <MoveRight className="size-4" aria-hidden />
        </Link>
      )}
    </li>
  );
}
