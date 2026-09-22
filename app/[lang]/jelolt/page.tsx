import Link from "@/components/hivatkozas";
import { eq } from "drizzle-orm";
import {
  Sparkles,
  Search,
  Inbox,
  MoveRight,
  MapPin,
  Wallet,
  Clock,
  Home,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, Badge, ProgressMeter, EmptyState } from "@/components/ui/surfaces";
import { HeroMockup } from "@/components/hero-mockup";
import { HeroHatter } from "@/components/hero-hatter";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { ajanlasokJeloltnek, sajatJelentkezesek } from "@/lib/ajanlas";

/**
 * A teljesség számítása. Ü1-ben ez a valódi mezőstruktúrához igazodik,
 * és szakmánként eltérő súlyokat kap.
 *
 * A telefonszám is beleszámít: az űrlap 2. lépése ezt kéri, és enélkül a
 * mérő akkor is 100%-ot mutatna, ha a jelöltet nem lehet elérni. A nevet és
 * az e-mailt nem soroljuk ide — azok a regisztrációnál kötelezők.
 *
 * ⚠️ A **mikortól** szándékosan nincs a listán. Az űrlap maga írja ki, hogy
 * „hagyd üresen, ha azonnal" — az üres mező tehát ott válasz, nem hiány. Amíg
 * beleszámított, az azonnal kezdő jelölt sosem érte el a 100%-ot, és a
 * teljességmérő örökre kint maradt a kezdőlapján.
 *
 * A születési dátum, a fénykép, a végzettség és a nyelvtudás sem számít bele:
 * mind a négy megadható, de egyik sem kötelező.
 */
function teljesseg(
  profil: typeof jeloltProfilok.$inferSelect | undefined,
  telefon: string | null
) {
  if (!profil) return 0;
  const mezok = [
    profil.szakma,
    profil.tapasztalatEv,
    profil.erdeklodesiSzakmak,
    profil.megye,
    profil.berigenyMin,
    profil.bejarasKm,
    profil.jogositvanyok,
    profil.bemutatkozas,
    telefon,
  ];
  const kitoltott = mezok.filter(
    (m) => m !== null && m !== undefined && m !== ""
  ).length;
  return (kitoltott / mezok.length) * 100;
}

/**
 * A jelölt kezdőlapja.
 *
 * **A fő út a böngészés.** Ez egy állásportál: a jelölt keres, szűr és
 * jelentkezik. Az ajánlások segítenek, de nem helyettesítik a keresést —
 * ezért a „Munkák böngészése" az elsődleges cselekvés.
 *
 * A felület a nyitóoldal hangulatát viszi tovább (légkörsáv, ajánlatkártya),
 * hogy a belépés ne egy másik termékbe vezessen.
 */
export default async function JeloltAttekintes() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const profil = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.userId, felhasznalo.id))
    .get();

  const szazalek = teljesseg(profil, felhasznalo.telefon);
  const ajanlasok = profil ? (await ajanlasokJeloltnek(profil)).slice(0, 3) : [];
  const jelentkezesek = await sajatJelentkezesek(felhasznalo.id);

  return (
    <>
      {/* Fejrész — teljes szélességben, ugyanazzal a háttérrel, mint a
          nyitóoldalon. Szándékosan nem `.oldalfej`: a belépés ne vezessen
          átmenetbe egy másik felületre. A fotó a képernyő széléig fut — ha a
          tartalomoszlopba lenne szorítva, fehér sáv maradna mellette. */}
      <section className="relative isolate overflow-hidden">
        <HeroHatter priority />

        <div className="mx-auto max-w-[1180px] px-4 py-14 md:px-6 md:py-20">
          {/* A jobb oszlop szélessége egyezik a nyitóoldaléval (348px): a
              HeroMockup `w-full`, tehát szűkebb oszlopban összementt volna. */}
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_348px] lg:gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-caption font-semibold uppercase tracking-[0.08em] text-accent-deep">
                Álláskereső
              </p>
              <h1 className="max-w-[20ch] text-h1 font-semibold tracking-tight">
                Szia, {felhasznalo.nev.split(" ")[0]}!
              </h1>
              <span className="jelzovonal" aria-hidden />
              <p className="max-w-[56ch] text-body-lg text-text-secondary">
                Böngéssz a munkák között, szűrj a feltételeidre, és jelentkezz egy
                kattintással. Önéletrajz nem kell hozzá.
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/munkalehetosegek" size="lg" pill>
                  Munkák böngészése
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink
                  href="/jelolt/jelentkezeseim"
                  size="lg"
                  variant="secondary"
                  pill
                >
                  Jelentkezéseim
                  {jelentkezesek.length > 0 && ` (${jelentkezesek.length})`}
                </ButtonLink>
              </div>
            </div>

            <div className="hidden lg:block">
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* A hero alatt minden a szokásos tartalomoszlopban ül. */}
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 px-4 pb-16 pt-10
                      md:px-6 md:pb-20">
        {/* Profil teljessége — a signature elem.
            Száz százaléknál eltűnik: onnantól nincs mit mondania, és
            minden belépéskor ott ülne egy kártya, ami csak annyit közöl,
            hogy nincs teendő. A profil a menüből ugyanúgy elérhető. */}
        {szazalek < 100 && (
          <Card>
            <div className="flex flex-col gap-5">
              <ProgressMeter ertek={szazalek} />
              <div className="flex items-start gap-3">
                <Sparkles
                  className="mt-0.5 size-5 shrink-0 text-accent-primary"
                  aria-hidden
                />
                <div>
                  <p className="text-body-sm font-medium">
                    {szazalek >= 80
                      ? "Már csak egy-két mező, és kész a profilod."
                      : "Töltsd ki a profilod, hogy előrébb kerülj."}
                  </p>
                  <p className="mt-1 max-w-[68ch] text-body-sm text-text-secondary">
                    A munkáltató a jelentkezéseket rangsorolva látja, és a sorrendet
                    a profilod adatai adják: szakma, tapasztalat, bérigény,
                    lakóhely. Minél pontosabb, annál előrébb kerülsz.
                  </p>
                </div>
              </div>
              <div>
                <ButtonLink href="/jelolt/profil" variant="secondary">
                  {szazalek === 0 ? "Profil kitöltése" : "Profil folytatása"}
                </ButtonLink>
              </div>
            </div>
          </Card>
        )}

        {/* Ajánlások — segítség a böngészéshez, nem helyette */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Sparkles className="size-5 text-accent-primary" aria-hidden />
              <h2 className="text-h2 font-semibold tracking-tight">
                Neked ajánljuk
              </h2>
              {ajanlasok.length > 0 && (
                <Badge variant="accent">{ajanlasok.length} találat</Badge>
              )}
            </div>
            <Link
              href="/munkalehetosegek"
              className="inline-flex min-h-11 items-center gap-1.5 text-body-sm
                         font-medium text-accent-primary underline-offset-4 hover:underline"
            >
              Összes munka
              <MoveRight className="size-4" aria-hidden />
            </Link>
          </div>

          {ajanlasok.length === 0 ? (
            <EmptyState
              icon={Search}
              cim="Még nincs ajánlásunk"
              leiras="Töltsd ki a profilod, és ide kerülnek a hozzád illő munkák. Addig is böngészhetsz a teljes kínálatban."
            >
              <ButtonLink href="/munkalehetosegek">Munkák böngészése</ButtonLink>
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
                          <dl className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-text-secondary">
                            <div className="inline-flex items-center gap-1.5">
                              <MapPin className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">Helyszín</dt>
                              <dd>
                                {z.telepules ? `${z.telepules}, ` : ""}
                                {z.megye}
                              </dd>
                            </div>
                            {z.berMin !== null && (
                              <div className="inline-flex items-center gap-1.5">
                                <Wallet className="size-4 shrink-0" aria-hidden />
                                <dt className="sr-only">Bér</dt>
                                <dd className="font-medium text-text-primary tabular-nums">
                                  {z.berMin.toLocaleString("hu-HU")}
                                  {z.berMax
                                    ? ` – ${z.berMax.toLocaleString("hu-HU")}`
                                    : ""}{" "}
                                  Ft
                                </dd>
                              </div>
                            )}
                            {z.muszak && (
                              <div className="inline-flex items-center gap-1.5">
                                <Clock className="size-4 shrink-0" aria-hidden />
                                <dt className="sr-only">Műszak</dt>
                                <dd>{z.muszak}</dd>
                              </div>
                            )}
                            {z.szallas && (
                              <div className="inline-flex items-center gap-1.5">
                                <Home className="size-4 shrink-0" aria-hidden />
                                <dd>Szállás</dd>
                              </div>
                            )}
                          </dl>
                          {indokok.length > 0 && (
                            <ul className="flex flex-col gap-1">
                              {indokok.slice(0, 3).map((i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-caption text-text-secondary"
                                >
                                  <span
                                    aria-hidden
                                    className="mt-1.5 size-1 shrink-0 rounded-pill bg-accent-primary"
                                  />
                                  {i}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-caption text-text-tertiary">
                            Illeszkedés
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
        </section>

        {/* Jelentkezések — rövid összefoglaló */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Inbox className="size-5 text-text-tertiary" aria-hidden />
            <h2 className="text-h2 font-semibold tracking-tight">
              Jelentkezéseid
            </h2>
          </div>
          {jelentkezesek.length === 0 ? (
            <EmptyState
              icon={Inbox}
              cim="Még nem jelentkeztél sehova"
              leiras="Ha találsz valamit, egy kattintás az egész. A jelentkezésed a munkáltatónál rangsorolva jelenik meg."
            >
              <ButtonLink href="/munkalehetosegek" variant="secondary">
                Munkák böngészése
              </ButtonLink>
            </EmptyState>
          ) : (
            <Card>
              <p className="text-body">
                <strong className="tabular-nums">{jelentkezesek.length}</strong>{" "}
                munkára jelentkeztél. Az állapotukat a Jelentkezéseim oldalon
                követheted.
              </p>
              <div className="mt-4">
                <ButtonLink href="/jelolt/jelentkezeseim" variant="secondary">
                  Jelentkezéseim
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            </Card>
          )}
        </section>
      </div>
    </>
  );
}
