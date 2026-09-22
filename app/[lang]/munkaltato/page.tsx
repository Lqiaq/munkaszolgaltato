import Link from "@/components/hivatkozas";
import Image from "next/image";
import { eq } from "drizzle-orm";
import { MoveRight, MapPin, Briefcase } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import {
  IlleszkedesJelzo,
  Megoszlas,
} from "@/components/ui/munkaltato-fej";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok, munkaltatoProfilok } from "@/lib/schema";
import {
  munkaltatoJelentkezesei,
  munkaltatoPoziciok,
} from "@/lib/ajanlas";

/**
 * Munkáltatói áttekintés.
 *
 * ## A lap tézise
 *
 * Ez az első, amit a munkáltató belépéskor lát — és ő az, aki fizet. Korábban
 * fehér lapon állt néhány szám és három szövegdoboz: nem mondta meg, hogy ez
 * komoly eszköz, és nem mutatta meg azt sem, amiért idejött.
 *
 * Három dolgot csinál most:
 *
 * 1. **Sötét hero duotónus fotóval** — súlya van, és folytatja a fejlécsávot
 * 2. **A legjobb jelentkezők**, bármelyik pozícióról, illeszkedéssel
 * 3. **Waffle-rács**: egy pont egy jelentkezés, sávok szerint színezve
 *
 * ## Ahol tudatosan megszegjük a saját szabályunkat
 *
 * A `DESIGN.md` addig azt mondta, hogy a tartalom mögött nincs színes háttér,
 * és a lábléc az egyetlen sötét felület. Itt mindkettő megdől — a `DESIGN.md`
 * ezt már kivételként rögzíti, indoklással.
 *
 * ## A mozgás
 *
 * Két animált elem van, és **mindkettő adatot kódol**: az illeszkedés-sávok a
 * saját értékükre nőnek ki, a waffle-pontok egyenként érkeznek. Egyik sem
 * dekoráció — a különbséget, illetve a mennyiséget teszik érzékelhetővé.
 * `prefers-reduced-motion` esetén egyik sem indul el.
 */
export default async function MunkaltatoAttekintes() {
  const felhasznalo = (await belepettFelhasznalo())!;

  const ceg = await db
    .select()
    .from(munkaltatoProfilok)
    .where(eq(munkaltatoProfilok.userId, felhasznalo.id))
    .get();

  const elerheto = await db
    .select({ userId: jeloltProfilok.userId })
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.lathato, true))
    .all();

  const sajat = await munkaltatoPoziciok(felhasznalo.id);
  const osszes = await munkaltatoJelentkezesei(felhasznalo.id);

  const legjobbak = osszes.slice(0, 4);
  const legfrissebb = osszes.reduce(
    (max, j) => Math.max(max, j.jelentkezes.createdAt),
    0
  );

  const savok = [
    {
      cimke: "70% fölött illeszkedik",
      darab: osszes.filter((j) => j.pontszam >= 70).length,
    },
    {
      cimke: "40–69% között",
      darab: osszes.filter((j) => j.pontszam >= 40 && j.pontszam < 70).length,
    },
    { cimke: "40% alatt", darab: osszes.filter((j) => j.pontszam < 40).length },
  ];

  return (
    <>
      {/*
        A műhelyfotó kifakítva, a képernyő széléig — a sötét hero KÖRÜL is ott
        van, a fehér margókban. `fixed`, mert a tartalomoszlop 1180 képpont
        széles, és egy belül elhelyezett réteg sosem érne ki a lap széléig.
        Indoklás: app/globals.css, `.munkaltato-hatter`.
      */}
      <div
        aria-hidden
        className="munkaltato-hatter pointer-events-none fixed inset-0 z-0"
      />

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
                Áttekintés
              </p>
              <h1 className="text-h1 font-semibold tracking-tight text-white">
                {ceg?.cegnev ?? "Munkáltatói fiók"}
              </h1>
              <p className="max-w-[54ch] text-body-sm text-white/75">
                Nem önéletrajzokat nézel át, hanem sorrendet: a jelentkezéseket
                rangsorolva és indoklással kapod meg.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-pill border border-white/25 px-3 py-1.5 text-caption font-medium uppercase tracking-[0.08em] text-white">
              <span
                aria-hidden
                className="size-1.5 rounded-pill bg-accent-turquoise"
              />
              Aktív fiók
            </span>
          </div>

          {/* Mérősor a hero alján, fehéren. Ugyanaz a szerkezet, mint a többi
              munkáltatói lapon — csak sötét alapon. */}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[
              {
                ertek: String(elerheto.length),
                cimke: "elérhető jelölt",
                alcimke: "az adatbázisban",
              },
              {
                ertek: String(osszes.length),
                cimke: "beérkezett",
                alcimke: "jelentkezés",
              },
              {
                ertek: String(sajat.length),
                cimke: "nyitott",
                alcimke: "pozíció",
              },
              {
                ertek: legfrissebb ? mikor(legfrissebb) : "—",
                cimke: "legutóbbi",
                alcimke: "jelentkezés",
              },
            ].map(({ ertek, cimke, alcimke }, i) => (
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

      {/* ---------- A termék maga: kik a legjobbak most ---------- */}
      {legjobbak.length > 0 && (
        <section className="grid gap-6 lg:grid-cols-[1fr_300px] lg:items-start">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-h2 font-semibold tracking-tight">
                Legjobb jelentkezők most
              </h2>
              <Link
                href="/munkaltato/poziciok"
                className="inline-flex min-h-11 items-center gap-1.5 text-body-sm
                           font-medium text-accent-primary underline-offset-4
                           hover:underline"
              >
                Összes jelentkező
                <MoveRight className="size-4" aria-hidden />
              </Link>
            </div>

            <ol className="overflow-hidden rounded-lg border border-border-default">
              {legjobbak.map(({ jelentkezes, pozicio, profil, pontszam }, i) => (
                <li
                  key={jelentkezes.id}
                  className="border-b border-border-subtle last:border-b-0"
                >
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
                        {profil?.szakma ?? "Nincs megadott szakma"}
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

                    <IlleszkedesJelzo pontszam={pontszam} keses={i} />
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          {/* ---------- Megoszlás ---------- */}
          <aside className="flex flex-col gap-5 rounded-lg border border-border-default bg-surface-primary p-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-h3 font-semibold tracking-tight">
                Illeszkedés megoszlása
              </h2>
              <p className="text-caption text-text-secondary">
                {osszes.length} jelentkezés, {sajat.length} pozícióra
              </p>
            </div>

            <Megoszlas sorok={savok} />

            <p className="border-t border-border-subtle pt-4 text-caption text-text-tertiary">
              A rendszer rangsorol és indokol, de nem utasít el senkit — a 40%
              alattiakat is látod.
            </p>
          </aside>
        </section>
      )}

      {/* ---------- A három lépés ---------- */}
      <ol className="grid gap-px overflow-hidden rounded-lg border border-border-default bg-border-subtle md:grid-cols-3">
        <Lepes
          szam="01"
          cim="Pozíció közzététele"
          leiras="Szakma, bérsáv, munkavégzés helye. Ennyi kell ahhoz, hogy indulhasson a párosítás."
          cselekves="Pozíció létrehozása"
          keszul
        />
        <Lepes
          szam="02"
          cim="Rangsorolt jelentkezők"
          leiras="Szakma, tapasztalat, bérigény és lakóhely alapján sorba rendezve — minden sor mellett az indoklás."
          cselekves="Pozícióim és jelentkezők"
          cel="/munkaltato/poziciok"
        />
        <Lepes
          szam="03"
          cim="Jelöltek keresése"
          leiras={`Nem várod meg a jelentkezést: a ${elerheto.length} elérhető jelölt között te kezdeményezel.`}
          cselekves="Jelöltek keresése"
          cel="/munkaltato/kereses"
        />
      </ol>

      {/* ---------- Elsődleges cselekvések ---------- */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/munkaltato/poziciok" size="lg">
          Pozícióim és jelentkezők
        </ButtonLink>
        <ButtonLink href="/munkaltato/kereses" size="lg" variant="secondary">
          Jelöltek keresése
        </ButtonLink>
      </div>
      </div>
    </>
  );
}

/**
 * „Mikor volt" emberi nyelven.
 *
 * A dátum („2026. 09. 05.") pontos, de a műszerfalon nem arra kíváncsi a
 * munkáltató, hanem arra, hogy **történik-e még valami.** A „3 napja" erre
 * válaszol, olvasás nélkül.
 */
function mikor(idopont: number): string {
  const nap = Math.floor((Date.now() - idopont) / (24 * 60 * 60 * 1000));
  if (nap <= 0) return "ma";
  if (nap === 1) return "tegnap";
  return `${nap} napja`;
}

/**
 * A munkáltató útjának egy lépése.
 *
 * A sorszám **nem dísz**: ez a három lépés valódi sorrend — hirdetés nélkül
 * nincs jelentkezés, jelentkezés nélkül nincs rangsor.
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
  keszul = false,
}: {
  szam: string;
  cim: string;
  leiras: string;
  cselekves: string;
  cel?: string;
  keszul?: boolean;
}) {
  return (
    <li className="flex flex-col gap-3 bg-surface-primary p-6">
      <span
        aria-hidden
        className="text-h2 font-semibold tabular-nums text-accent-primary"
      >
        {szam}
      </span>

      <div className="flex flex-1 flex-col gap-2">
        <h2 className="text-h3 font-semibold tracking-tight">{cim}</h2>
        <p className="text-body-sm text-text-secondary">{leiras}</p>
      </div>

      {keszul || !cel ? (
        <p className="inline-flex min-h-11 flex-wrap items-center gap-2 text-body-sm font-medium text-text-tertiary">
          {cselekves}
          <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-caption">
            Hamarosan
          </span>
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
