import Image from "next/image";
import { redirect } from "next/navigation";
import {
  Search,
  ShieldCheck,
  Clock,
  MoveRight,
  UserRoundPlus,
  Filter,
  Send,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/surfaces";
import { HeroMockup } from "@/components/hero-mockup";
import { SzakmaSzalag } from "@/components/szakma-szalag";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";

const LEPESEK = [
  {
    icon: UserRoundPlus,
    cim: "Beállítod, mit keresel",
    leiras:
      "Megadod, mit tudsz, milyen munka érdekel, hol és mennyiért. Ez lesz a te szűrőd.",
  },
  {
    icon: Filter,
    cim: "Mindkét irányban szűrünk",
    leiras:
      "A te feltételeid alapján ajánlunk neked munkát. A munkáltató a sajátjai alapján szűkít — sok száz jelöltből néhányra.",
  },
  {
    icon: Send,
    cim: "Találkoztok félúton",
    leiras:
      "Megkapod az ajánlásokat, és a munkáltatók is megkereshetnek. Te döntöd el, melyik érdekel.",
  },
];

export default async function Landing() {
  const felhasznalo = await belepettFelhasznalo();
  if (felhasznalo) redirect(kezdolap(felhasznalo.role));

  return (
    <main>
      <PublicHeader />

      {/* Hero — a megfordított toborzás ígérete.
          Háttérkép: szakmunkás laptoppal, azaz maga az üzenet. Erősen
          fátyolozva, hogy a szöveg kontrasztja ne romoljon (DESIGN.md: 7:1). */}
      <section className="relative overflow-hidden">
        <Image
          src="/hero-muhely.webp"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-30 object-cover object-[70%_center]
                     opacity-45 md:opacity-70"
        />

        {/* Mobil: egyenletes, erős fátyol — itt a szöveg a kép fölött fut */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.94) 55%, var(--color-surface-primary) 100%)",
          }}
        />

        {/* Asztali: balról erős, jobbra oldódik — a szöveg mögött szinte fehér,
            a mockup körül viszont látszik a műhely */}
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
        <div className="mx-auto max-w-[1180px] px-4 py-16 md:px-6 md:py-20">
          {/* A mockup oszlopa FIX szélességű. `auto` esetén a tartalomhoz
              igazodna, és minden ajánlatváltásnál — mert más hosszú a pozíció
              neve — arrébb ugrana az egész elrendezés. */}
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_348px] lg:gap-16">
            <div className="max-w-[56ch]">
              <p className="text-overline font-semibold uppercase tracking-wider text-accent-primary">
                Szakmunkásoknak
              </p>
              <h1 className="mt-4 text-[clamp(2rem,6vw,3rem)] font-semibold leading-[1.08] tracking-tight">
                Beállítod egyszer.{" "}
                <span className="text-accent-primary">
                  Utána jönnek a lehetőségek.
                </span>
              </h1>
              <p className="mt-5 max-w-[54ch] text-body-lg text-text-secondary">
                Megadod, milyen munka érdekel, hol és mennyiért — és mi ez
                alapján ajánlunk neked. Közben a munkáltatók is rád találnak, ha
                illesz a keresésükbe. Nem kell böngészned, és nem kell pályáznod.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/regisztracio?szerep=jelolt" size="lg" pill>
                  Profilt készítek
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink
                  href="/regisztracio?szerep=munkaltato"
                  size="lg"
                  variant="secondary"
                  pill
                >
                  Munkaerőt keresek
                </ButtonLink>
              </div>
              <p className="mt-4 text-caption text-text-tertiary">
                A regisztráció ingyenes, és bármikor törölheted a profilod.
              </p>
            </div>

            <HeroMockup />
          </div>
        </div>
      </section>

      {/* Szakmák — konkréttá teszi, kinek szól. Nem díszítés: aki itt
          meglátja a sajátját, tudja, hogy jó helyen jár. A szalag teljes
          szélességben fut, a cím viszont a tartalomsávban marad. */}
      <section className="overflow-hidden border-y border-border-subtle bg-surface-sunken py-10">
        <div className="mx-auto max-w-[1180px] px-4 md:px-6">
          <h2 className="text-caption font-semibold uppercase tracking-wider text-text-tertiary">
            Szakmák, amikre most keresnek embert
          </h2>
        </div>
        <div className="mt-4">
          <SzakmaSzalag />
        </div>
      </section>

      {/* Hogyan működik */}
      <section className="mx-auto max-w-[1180px] px-4 py-16 md:px-6">
        <h2 className="text-h2 font-semibold tracking-tight">
          Hogyan működik
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {LEPESEK.map(({ icon: Icon, cim, leiras }, i) => (
            <li key={cim} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex size-10 shrink-0 items-center justify-center
                             rounded-pill bg-accent-soft text-body-sm font-semibold
                             text-accent-primary tabular-nums"
                >
                  {i + 1}
                </span>
                <Icon className="size-5 text-text-tertiary" aria-hidden />
              </div>
              <h3 className="text-h3 font-semibold">{cim}</h3>
              <p className="max-w-[42ch] text-body-sm text-text-secondary">
                {leiras}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Miért más — ugyanaz a fátyolozás, mint a heroé: a fotó a jobb
          oldalon üt át, a bal oldalon, ahol a cím ül, szinte fehér. */}
      {/* Nincs saját háttérszín: a negatív z-indexű kép a szülő háttere MÖGÉ
          kerülne, és eltakarná. A hero szekció is emiatt színtelen. */}
      <section className="relative overflow-hidden border-t border-border-subtle">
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

        <div className="relative mx-auto max-w-[1180px] px-4 py-16 md:px-6">
          <h2 className="text-h2 font-semibold tracking-tight">
            Miért más, mint egy állásportál
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Card>
              <Clock className="size-5 text-accent-primary" aria-hidden />
              <h3 className="mt-4 text-h3 font-semibold">Egyszer töltöd ki</h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                Nincs önéletrajz-küldözgetés és nincs napi böngészés. Egyszer
                megadod a feltételeidet, és onnantól az dolgozik helyetted.
              </p>
            </Card>
            <Card>
              <Search className="size-5 text-accent-primary" aria-hidden />
              <h3 className="mt-4 text-h3 font-semibold">
                Kétfelől jönnek a lehetőségek
              </h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                Kapsz ajánlásokat a saját feltételeid alapján — és a munkáltatók
                is megkereshetnek, ha illesz ahhoz, amit keresnek.
              </p>
            </Card>
            <Card>
              <ShieldCheck className="size-5 text-accent-primary" aria-hidden />
              <h3 className="mt-4 text-h3 font-semibold">
                Te döntöd el, ki lát
              </h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                Az elérhetőséged rejtve marad. A munkáltató ajánlatot küld, és
                csak akkor lát többet, ha te elfogadod.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Záró CTA */}
      <section className="mx-auto max-w-[1180px] px-4 py-16 md:px-6">
        <div className="flex flex-col items-start gap-5 rounded-lg border border-border-default bg-surface-primary p-8 md:p-10">
          <h2 className="max-w-[26ch] text-h2 font-semibold tracking-tight">
            Húsz perc most — és utána magától jön a munka.
          </h2>
          <ButtonLink href="/regisztracio?szerep=jelolt" size="lg" pill>
            Profilt készítek
            <MoveRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
