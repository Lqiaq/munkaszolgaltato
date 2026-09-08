import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { MoveRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  jelentkezesek,
  jeloltProfilok,
  munkaltatoProfilok,
  poziciok,
} from "@/lib/schema";
import { munkaltatoPoziciok } from "@/lib/ajanlas";

/**
 * Munkáltatói áttekintés — **design-kísérlet elrendezése.**
 *
 * A korábbi verzió kártyák halmaza volt: két számlap, alattuk egy nagy kártya
 * két gombbal. Semmi nem mondta meg, mi a sorrend.
 *
 * Ez az elrendezés három sávra bontja a lapot:
 *
 * 1. **Fejrész** — kinek a fiókja ez, és mit ígér a termék
 * 2. **Mérősor** — négy szám egy vonalon, elválasztó hajszálvonalakkal.
 *    Nem kártyák: a szám nem külön tárgy, hanem a fiók állapota egy pillantásra.
 * 3. **Három sorszámozott lépés** — a számozás itt **jelent valamit**: ez a
 *    munkáltató útja a hirdetéstől a jelöltig, ebben a sorrendben.
 *
 * A minta betűtípusát és apró részleteit **szándékosan nem vettük át** —
 * csak az elrendezést. Minden szín és méret a `DESIGN.md` tokenjeiből jön.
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
  const jelentkezesSzam = sajat.reduce((n, s) => n + s.jelentkezesSzam, 0);

  /**
   * Az első beérkezett jelentkezés ideje — ekkor állt össze az első rangsor.
   * Valódi adat: ha még nincs jelentkezés, gondolatjel áll a helyén, nem
   * kitalált dátum.
   */
  const elso = await db
    .select({ mikor: jelentkezesek.createdAt })
    .from(jelentkezesek)
    .innerJoin(poziciok, eq(poziciok.id, jelentkezesek.pozicioId))
    .where(eq(poziciok.munkaltatoId, felhasznalo.id))
    .orderBy(asc(jelentkezesek.createdAt))
    .limit(1)
    .get();

  return (
    <div className="flex flex-col gap-10">
      {/* ---------- Fejrész ---------- */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-caption font-semibold uppercase tracking-[0.12em] text-text-tertiary">
            Áttekintés
          </p>
          <h1 className="text-h1 font-semibold tracking-tight">
            {ceg?.cegnev ?? "Munkáltatói fiók"}
          </h1>
          <p className="max-w-[62ch] text-body-sm text-text-secondary">
            Nem önéletrajzokat nézel át, hanem sorrendet: a jelentkezéseket
            rangsorolva és indoklással kapod meg.
          </p>
        </div>

        <span
          className="inline-flex items-center rounded-md border border-border-default
                     px-3 py-1.5 text-caption font-medium uppercase
                     tracking-[0.08em] text-text-secondary"
        >
          Aktív fiók
        </span>
      </header>

      {/* ---------- Mérősor ---------- */}
      <dl
        className="grid grid-cols-2 gap-y-6 border-y border-border-default py-6
                   sm:grid-cols-4"
      >
        <Mero
          ertek={String(elerheto.length)}
          cimke="elérhető jelölt"
          alcimke="az adatbázisban"
          elso
        />
        <Mero
          ertek={String(jelentkezesSzam)}
          cimke="beérkezett"
          alcimke="jelentkezés"
        />
        <Mero ertek={String(sajat.length)} cimke="nyitott" alcimke="pozíció" />
        <Mero
          ertek={elso ? new Date(elso.mikor).toLocaleDateString("hu-HU") : "—"}
          cimke="első rangsor"
          alcimke="elkészülte"
        />
      </dl>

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
 * Egy mérőszám a fejléc alatti sorban.
 *
 * A címke két sorba tördelve érkezik, mert a mérősor akkor olvasható, ha a
 * számok egy vonalon állnak — ehhez a címkék magasságának is egyeznie kell.
 */
function Mero({
  ertek,
  cimke,
  alcimke,
  elso = false,
}: {
  ertek: string;
  cimke: string;
  alcimke: string;
  /**
   * Az első cellának nincs bal oldali vonala és térköze — a lap széléhez igazodik.
   *
   * A vonal közvetlenül a cellán ül, nem `divide-x`-szel: az csak a színt adta
   * meg, a vastagságot nem, és a vonalak láthatatlanok maradtak.
   */
  elso?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-1 ${
        elso ? "sm:pr-6" : "sm:border-l sm:border-border-default sm:px-6"
      }`}
    >
      <dd className="text-[2rem] font-semibold leading-none tabular-nums text-text-primary">
        {ertek}
      </dd>
      <dt className="text-body-sm leading-snug text-text-secondary">
        {cimke}
        <br />
        {alcimke}
      </dt>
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
