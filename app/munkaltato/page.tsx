import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { MoveRight, MapPin, Briefcase } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import {
  IlleszkedesJelzo,
  Megoszlas,
  MunkaltatoFej,
  Merosor,
} from "@/components/ui/munkaltato-fej";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  jelentkezesek,
  jeloltProfilok,
  munkaltatoProfilok,
  poziciok,
} from "@/lib/schema";
import {
  munkaltatoJelentkezesei,
  munkaltatoPoziciok,
} from "@/lib/ajanlas";

/**
 * Munkáltatói áttekintés.
 *
 * ## A lap tézise
 *
 * Az áttekintő korábban **beszélt** a rangsorolásról, de nem mutatta meg. Egy
 * menü volt: számok, három lépés, két gomb. A munkáltató viszont nem menüért
 * lép be, hanem azért, hogy megtudja: **van-e most valaki, akivel érdemes
 * foglalkozni.**
 *
 * Ezért a lap közepén a termék maga áll: a **legjobb jelentkezők**, bármelyik
 * pozícióról, illeszkedéssel — és mellette a **megoszlás**, amiből egy
 * pillantás alatt látszik, hány emberrel érdemes kezdeni.
 *
 * ## A lap egyetlen mozgása
 *
 * Az illeszkedés-sávok betöltéskor a saját értékükre nőnek ki, soronként 45 ms
 * lépcsővel. Ez nem dísz: a **különbségeket** teszi érzékelhetővé — statikus
 * sávsorban a szem leolvassa a számokat, kinövő sávoknál viszont *látja*,
 * mennyivel jobb az első a másodiknál.
 *
 * Rajta kívül semmi nem mozog. `prefers-reduced-motion` esetén ez sem.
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
  const jelentkezesSzam = osszes.length;

  /**
   * Az első beérkezett jelentkezés ideje — ekkor állt össze az első rangsor.
   * Valódi adat: ha még nincs jelentkezés, gondolatjel áll a helyén.
   */
  const elso = await db
    .select({ mikor: jelentkezesek.createdAt })
    .from(jelentkezesek)
    .innerJoin(poziciok, eq(poziciok.id, jelentkezesek.pozicioId))
    .where(eq(poziciok.munkaltatoId, felhasznalo.id))
    .orderBy(asc(jelentkezesek.createdAt))
    .limit(1)
    .get();

  const legjobbak = osszes.slice(0, 4);

  /** Megoszlás sávonként. Az arány a legnépesebb sávhoz képest értendő. */
  const savok = [
    { cimke: "70% fölött", darab: osszes.filter((j) => j.pontszam >= 70).length },
    {
      cimke: "40–69% között",
      darab: osszes.filter((j) => j.pontszam >= 40 && j.pontszam < 70).length,
    },
    { cimke: "40% alatt", darab: osszes.filter((j) => j.pontszam < 40).length },
  ];
  const legtobb = Math.max(1, ...savok.map((s) => s.darab));
  const szinek = ["bg-accent-primary", "bg-accent-turquoise", "bg-border-strong"];

  return (
    <div className="flex flex-col gap-10">
      <MunkaltatoFej
        hol="Áttekintés"
        cim={ceg?.cegnev ?? "Munkáltatói fiók"}
        leiras="Nem önéletrajzokat nézel át, hanem sorrendet: a jelentkezéseket rangsorolva és indoklással kapod meg."
        jobbra={
          <span
            className="inline-flex items-center rounded-md border border-border-default
                       px-3 py-1.5 text-caption font-medium uppercase
                       tracking-[0.08em] text-text-secondary"
          >
            Aktív fiók
          </span>
        }
      />

      <Merosor
        tetelek={[
          {
            ertek: String(elerheto.length),
            cimke: "elérhető jelölt",
            alcimke: "az adatbázisban",
          },
          {
            ertek: String(jelentkezesSzam),
            cimke: "beérkezett",
            alcimke: "jelentkezés",
          },
          { ertek: String(sajat.length), cimke: "nyitott", alcimke: "pozíció" },
          {
            ertek: elso
              ? new Date(elso.mikor).toLocaleDateString("hu-HU")
              : "—",
            cimke: "első rangsor",
            alcimke: "elkészülte",
          },
        ]}
      />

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
                        {/* Briefcase, nem Wallet: itt a pozíció neve áll,
                            nem pénzösszeg. */}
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
          <aside className="flex flex-col gap-4 rounded-lg border border-border-default bg-surface-primary p-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-h3 font-semibold tracking-tight">
                Illeszkedés megoszlása
              </h2>
              <p className="text-caption text-text-secondary">
                {jelentkezesSzam} jelentkezés, {sajat.length} pozícióra
              </p>
            </div>

            <Megoszlas
              sorok={savok.map((s, i) => ({
                ...s,
                arany: (s.darab / legtobb) * 100,
                szin: szinek[i],
              }))}
            />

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
  );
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
