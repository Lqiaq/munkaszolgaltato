import type { Metadata } from "next";
import Image from "next/image";
import {
  BellRing,
  Brain,
  Check,
  CircleCheck,
  Clock,
  Eye,
  ListOrdered,
  MoveRight,
  ShieldCheck,
  SlidersHorizontal,
  UserRoundPen,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/surfaces";
import { HeroMockup } from "@/components/hero-mockup";
import { HeroHatter } from "@/components/hero-hatter";
import { SzakmaSzalag } from "@/components/szakma-szalag";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";
import { szotar } from "@/lib/i18n";
import { atiranyit } from "@/lib/i18n/atiranyit";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return {
    // A nyitóoldal címe teljes, nem kap „ | ReadyMatch" utótagot.
    title: { absolute: t.fooldal.meta.cim },
    ...oldalMeta(nyelv, "/", {
      cim: t.fooldal.meta.cim,
      leiras: t.fooldal.meta.leiras,
    }),
  };
}

/** Az ikonok sorrendje a szótár lépéseinek sorrendjét követi. */
const JELOLT_IKONOK = [UserRoundPen, Clock, BellRing];
const MUNKALTATO_IKONOK = [SlidersHorizontal, Eye, ListOrdered];
const MIERT_IKONOK = [Clock, CircleCheck, ShieldCheck];

/**
 * A nyitóoldal.
 *
 * ## A felépítés a termékmodellt követi
 *
 * A ReadyMatch **fordított keresés** (DESIGN.md 8.). A lap ezért így halad:
 *
 * 1. **Hero** — az ígéret egy mondatban: nem neked kell keresni. A fő gomb a
 *    regisztráció, nem a böngészés.
 * 2. **Szakmák** — konkréttá teszi, kinek szól.
 * 3. **Jelöltnek** három lépés.
 * 4. **Munkáltatónak** egy külön, mélykék sáv. Ugyanaz a mélykék, mint a
 *    munkáltatói felületen — a két közönség vizuálisan is elválik, és a
 *    munkáltató már itt látja, milyen színű világba lép be.
 * 5. **Miért más** — és ott a személyiség-alapú párosítás, „Hamarosan"
 *    jelvénnyel, mert a tesztek még nem készültek el.
 * 6. **Záró felhívás** — mélykék kártya, rajta a mockup pipáinak visszhangja.
 *
 * ## Görgetés
 *
 * A hero alatti szakaszok görgetéskor finoman előúsznak (`.gorgetve-feltunik`,
 * tisztán CSS). A hero és a szakmaszalag nem — azok már betöltéskor látszanak,
 * és van saját mozgásuk.
 *
 * A böngészés (Munkalehetőségek) mellékút: a fejlécben és a láblécben elérhető,
 * de a nyitóoldalon nem ez a cselekvésre hívás.
 */
export default async function Nyitooldal({ params }: Props) {
  const felhasznalo = await belepettFelhasznalo();
  if (felhasznalo) await atiranyit(kezdolap(felhasznalo.role));

  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const f = t.fooldal;

  return (
    <>
      <PublicHeader />

      <main>
        {/* Hero. A háttér (fotó + fátylak) a HeroHatter-ben ül, mert ugyanez
            áll a belépett jelölt áttekintője mögött is.
            `isolate` nélkül a HeroHatter negatív z-indexű rétegei a body fehér
            háttere MÖGÉ kerülnek, és a fotó egyszerűen eltűnik. */}
        <section className="relative isolate overflow-hidden">
          <HeroHatter priority />

          <div className="mx-auto max-w-[1180px] px-4 py-16 md:px-6 md:py-20">
            {/* A mockup oszlopa FIX szélességű. `auto` esetén a tartalomhoz
                igazodna, és minden kártyaváltásnál arrébb ugrana a lap. */}
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_348px] lg:gap-16">
              <div className="max-w-[56ch]">
                <p className="text-overline font-semibold uppercase tracking-wider text-accent-primary">
                  {f.hero.felirat}
                </p>
                <h1 className="mt-4 text-balance text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.06] tracking-tight">
                  {f.hero.cimEleje}{" "}
                  <span className="text-accent-primary">{f.hero.cimKiemelt}</span>
                </h1>
                <p className="mt-5 max-w-[54ch] text-body-lg text-text-secondary">
                  {f.hero.bevezeto}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/regisztracio?szerep=jelolt" size="lg" pill>
                    {f.hero.fogomb}
                    <MoveRight className="size-4" aria-hidden />
                  </ButtonLink>
                  <ButtonLink
                    href="/regisztracio?szerep=munkaltato"
                    size="lg"
                    variant="secondary"
                    pill
                  >
                    {f.hero.masodgomb}
                  </ButtonLink>
                </div>
                <p className="mt-4 text-caption text-text-tertiary">{f.hero.apro}</p>
              </div>

              <HeroMockup szovegek={f.mockup} />
            </div>
          </div>
        </section>

        {/* Szakmák — konkréttá teszi, kinek szól. Aki itt meglátja a sajátját,
            tudja, hogy jó helyen jár. A szalag teljes szélességben fut. */}
        <section className="overflow-hidden border-y border-border-subtle bg-surface-sunken py-10">
          <div className="mx-auto max-w-[1180px] px-4 md:px-6">
            <h2 className="text-caption font-semibold uppercase tracking-wider text-text-tertiary">
              {f.szakmak.cim}
            </h2>
          </div>
          <div className="mt-4">
            <SzakmaSzalag cimkek={t.torzsadat.szakmak} />
          </div>
        </section>

        {/* Jelöltnek — három lépés. Ez valódi sorrend, ezért számozott. */}
        <section className="gorgetve-feltunik mx-auto max-w-[1180px] px-4 py-16 md:px-6 md:py-20">
          <p className="text-overline font-semibold uppercase tracking-wider text-accent-primary">
            {f.jeloltLepesek.felirat}
          </p>
          <h2 className="mt-3 max-w-[30ch] text-balance text-h2 font-semibold tracking-tight">
            {f.jeloltLepesek.cim}
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {f.jeloltLepesek.lepesek.map(({ cim, leiras }, i) => {
              const Ikon = JELOLT_IKONOK[i] ?? CircleCheck;
              return (
                <li key={cim} className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex size-10 shrink-0 items-center justify-center
                                 rounded-pill bg-accent-soft text-body-sm font-semibold
                                 tabular-nums text-accent-primary"
                    >
                      {i + 1}
                    </span>
                    <Ikon className="size-5 text-text-tertiary" aria-hidden />
                  </div>
                  <h3 className="text-h3 font-semibold">{cim}</h3>
                  <p className="max-w-[42ch] text-body-sm text-text-secondary">{leiras}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Munkáltatónak — mélykék sáv. Ugyanaz a felület, mint a munkáltatói
            áttekintő heroja és a lábléc: a munkáltató itt már a saját világát
            látja. A fehér szöveg kontrasztja mélykéken 11,8:1. */}
        <section className="melykek-lablec">
          <div className="gorgetve-feltunik mx-auto grid max-w-[1180px] gap-10 px-4 py-16 md:grid-cols-[1fr_1fr] md:gap-16 md:px-6 md:py-20">
            <div className="flex flex-col items-start gap-5">
              <p className="text-overline font-semibold uppercase tracking-wider text-accent-turquoise">
                {f.munkaltato.felirat}
              </p>
              <h2 className="text-balance text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-tight text-white">
                {f.munkaltato.cim}
              </h2>
              <p className="max-w-[48ch] text-body text-white/75">{f.munkaltato.bevezeto}</p>
              <ButtonLink
                href="/regisztracio?szerep=munkaltato"
                size="lg"
                pill
                className="!bg-white !text-accent-deep hover:!bg-white/90"
              >
                {f.munkaltato.gomb}
                <MoveRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>

            <ul className="flex flex-col gap-6 md:pt-10">
              {f.munkaltato.pontok.map(({ cim, leiras }, i) => {
                const Ikon = MUNKALTATO_IKONOK[i] ?? CircleCheck;
                return (
                  <li key={cim} className="flex gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-white/10">
                      <Ikon className="size-5 text-accent-turquoise" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-h3 font-semibold text-white">{cim}</h3>
                      <p className="mt-1 text-body-sm text-white/70">{leiras}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Miért más — ugyanaz a fátyolozás, mint a heroé: a fotó a jobb
            oldalon üt át, a bal oldalon, ahol a cím ül, szinte fehér.
            `isolate`: a negatív z-indexű kép különben a body mögé kerülne. */}
        <section className="relative isolate overflow-hidden">
          <Image
            src="/miert-mas.jpg"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="pointer-events-none -z-30 object-cover object-[60%_center]
                       opacity-45 md:opacity-70"
          />

          {/* Mobil: egyenletes, erős fátyol */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-20 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.94) 55%, var(--color-surface-primary) 100%)",
            }}
          />

          {/* Asztali: balról erős, jobbra oldódik */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-20 hidden md:block"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 60%, var(--color-surface-primary) 100%)," +
                "linear-gradient(100deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.94) 34%, rgba(255,255,255,0.74) 58%, rgba(255,255,255,0.58) 100%)",
            }}
          />

          {/* Égkék tónus — összeköti a fotót a rendszer színeivel */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 mix-blend-multiply"
            style={{
              background:
                "linear-gradient(180deg, var(--color-accent-wash) 0%, rgba(255,255,255,0) 70%)",
            }}
          />

          <div className="gorgetve-feltunik relative mx-auto max-w-[1180px] px-4 py-16 md:px-6 md:py-20">
            <h2 className="text-h2 font-semibold tracking-tight">{f.miertMas.cim}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {f.miertMas.kartyak.map(({ cim, leiras }, i) => {
                const Ikon = MIERT_IKONOK[i] ?? CircleCheck;
                return (
                  <Card key={cim}>
                    <Ikon className="size-5 text-accent-primary" aria-hidden />
                    <h3 className="mt-4 text-h3 font-semibold">{cim}</h3>
                    <p className="mt-2 text-body-sm text-text-secondary">{leiras}</p>
                  </Card>
                );
              })}
            </div>

            {/* A személyiség-alapú párosítás a termék része, de a tesztek még
                nincsenek kész — ezért „Hamarosan", nem ígéret. (DESIGN.md 8.) */}
            <div className="mt-4 flex flex-col gap-3 rounded-lg border border-dashed border-border-strong bg-surface-primary/80 p-6 sm:flex-row sm:items-center sm:gap-5">
              <Brain className="size-6 shrink-0 text-accent-primary" aria-hidden />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-h3 font-semibold">{f.miertMas.szemelyiseg.cim}</h3>
                  <Badge variant="warning">{t.kozos.gombok.hamarosan}</Badge>
                </div>
                <p className="mt-1 text-body-sm text-text-secondary">
                  {f.miertMas.szemelyiseg.leiras}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Záró felhívás — mélykék kártya. Jobbra a mockup feltételei, kipipálva:
            ugyanaz a gondolat, mint a hero telefonján, most állóképként. */}
        <section className="mx-auto max-w-[1180px] px-4 py-16 md:px-6">
          <div className="zaro-kartya gorgetve-feltunik grid gap-8 rounded-lg p-8 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:p-12">
            <div className="flex flex-col items-start gap-5">
              <h2 className="max-w-[24ch] text-balance text-[clamp(1.625rem,3.4vw,2.25rem)] font-semibold leading-tight tracking-tight text-white">
                {f.zaro.cim}
              </h2>
              <ButtonLink
                href="/regisztracio?szerep=jelolt"
                size="lg"
                pill
                className="!bg-white !text-accent-deep hover:!bg-white/90"
              >
                {f.zaro.gomb}
                <MoveRight className="size-4" aria-hidden />
              </ButtonLink>
              <p className="text-caption text-white/70">{f.hero.apro}</p>
            </div>

            {/* Illusztráció: a felolvasónak nem hordoz új információt. */}
            <div aria-hidden className="hidden flex-col gap-2.5 md:flex">
              <p className="text-overline font-semibold uppercase tracking-wider text-accent-turquoise">
                {f.mockup.feltetelekCim}
              </p>
              {f.mockup.peldak[0].feltetelek.map((feltetel, i) => (
                <span
                  key={feltetel}
                  className="inline-flex items-center gap-2.5 rounded-pill border border-white/15
                             bg-white/10 py-2 pl-2 pr-4 text-body-sm font-medium text-white"
                  style={{ marginLeft: `${i * 20}px` }}
                >
                  <span className="inline-flex size-6 items-center justify-center rounded-pill bg-status-success">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {feltetel}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
