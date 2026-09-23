import type { Metadata } from "next";
import Link from "@/components/hivatkozas";
import { eq } from "drizzle-orm";
import {
  Bell,
  BellOff,
  Briefcase,
  Clock,
  Eye,
  EyeOff,
  Home,
  Inbox,
  MapPin,
  MoveRight,
  Sparkles,
  Wallet,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Card, EmptyState, ProgressMeter } from "@/components/ui/surfaces";
import { HeroHatter } from "@/components/hero-hatter";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { ajanlasokJeloltnek, sajatJelentkezesek } from "@/lib/ajanlas";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { muszakCimke, szakmaCimke } from "@/lib/i18n/cimkek";
import { forint, kitolt, tobbes } from "@/lib/i18n/sablon";
import { indokSzoveg } from "@/lib/i18n/indok";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = szotar(nyelvVagyAlap((await params).lang));
  return { title: t.jeloltAttekintes.meta.cim };
}

/**
 * A teljesség számítása. Ü1-ben ez a valódi mezőstruktúrához igazodik,
 * és szakmánként eltérő súlyokat kap.
 *
 * A telefonszám is beleszámít: enélkül a mérő akkor is 100%-ot mutatna, ha a
 * jelöltet nem lehet elérni. A nevet és az e-mailt nem soroljuk ide — azok a
 * regisztrációnál kötelezők.
 *
 * ⚠️ A **mikortól** szándékosan nincs a listán: az űrlap maga írja ki, hogy
 * „hagyd üresen, ha azonnal" — az üres mező tehát ott válasz, nem hiány.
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
 * Hol tart a jelölt: a profilja hiányos, kitöltött de rejtett, vagy
 * megtalálható. A kulcsok a `jeloltAttekintes.hero` mondatainak nevei.
 */
function profilAllapot(
  kitoltve: boolean,
  lathato: boolean
): "hianyos" | "rejtett" | "lathato" {
  if (!kitoltve) return "hianyos";
  return lathato ? "lathato" : "rejtett";
}

/**
 * A jelölt kezdőlapja.
 *
 * ## Mit mond el először
 *
 * A ReadyMatch **fordított keresés** (DESIGN.md 8.): a jelöltet megtalálják.
 * Ezért a jelölt első kérdése itt nem az, hogy „mit böngésszek", hanem:
 *
 * 1. **Megtalálhatnak-e?** — látható-e a profilom. Ez a hero mondata.
 * 2. **Mi alapján?** — a jobb oldali kártya: pontosan azok a feltételek,
 *    amikre a munkáltató szűr. A jelölt így látja, *milyennek* látszik.
 * 3. **Keresett-e már valaki?** — a megkeresések.
 *
 * Az ajánlott munkák és a jelentkezések hátul jönnek: a böngészés mellékút.
 *
 * ## Miért nincs itt a nyitóoldal telefon-mockupja
 *
 * A nyitóoldalon az egyértelműen bemutató. Belépett felhasználónál viszont
 * úgy nézne ki, mintha **neki** jött volna egy valódi megkeresés — ez
 * félrevezető lenne. Helyette a saját, valódi adatai állnak ott.
 */
export default async function JeloltAttekintes({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const a = t.jeloltAttekintes;

  const felhasznalo = (await belepettFelhasznalo())!;
  const profil = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.userId, felhasznalo.id))
    .get();

  const szazalek = teljesseg(profil, felhasznalo.telefon);
  const ajanlasok = profil ? (await ajanlasokJeloltnek(profil)).slice(0, 3) : [];
  const jelentkezesek = await sajatJelentkezesek(felhasznalo.id);

  const lathato = profil?.lathato ?? false;
  /** A két mező, ami nélkül a keresés nem talál meg: mit, és mennyiért. */
  const kitoltve = !!(profil?.szakma && profil?.berigenyMin);
  const megtalalhato = kitoltve && lathato;

  const allapot = profilAllapot(kitoltve, lathato);
  const kitoltesGomb = szazalek === 0 ? a.hero.gombKitoltes : a.hero.gombFolytatas;

  return (
    <>
      {/* Fejrész — teljes szélességben, ugyanazzal a háttérrel, mint a
          nyitóoldalon, hogy a belépés ne egy másik termékbe vezessen.
          `isolate`: a HeroHatter negatív z-indexű rétegei különben a body
          fehér háttere mögé kerülnének. */}
      <section className="relative isolate overflow-hidden">
        <HeroHatter priority />

        <div className="mx-auto max-w-[1180px] px-4 py-14 md:px-6 md:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-caption font-semibold uppercase tracking-[0.08em] text-accent-deep">
                {a.hero.felirat}
              </p>
              <h1 className="max-w-[20ch] text-h1 font-semibold tracking-tight">
                {kitolt(a.hero.udvozles, { nev: felhasznalo.nev.split(" ")[0] })}
              </h1>
              <span className="jelzovonal" aria-hidden />

              {/* Az állapot — ez a jelölt első kérdése. Ikon és szöveg együtt,
                  a szín nem hordoz egyedül jelentést. */}
              <p className="inline-flex max-w-[56ch] items-start gap-2.5 text-body-lg text-text-secondary">
                {megtalalhato ? (
                  <Eye className="mt-1 size-5 shrink-0 text-status-success" aria-hidden />
                ) : (
                  <EyeOff className="mt-1 size-5 shrink-0 text-text-tertiary" aria-hidden />
                )}
                {a.hero[allapot]}
              </p>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                {allapot === "hianyos" && (
                  <ButtonLink href="/jelolt/profil" size="lg" pill>
                    {kitoltesGomb}
                    <MoveRight className="size-4" aria-hidden />
                  </ButtonLink>
                )}
                {allapot === "rejtett" && (
                  <ButtonLink href="/jelolt/profil" size="lg" pill>
                    <Eye className="size-4" aria-hidden />
                    {a.hero.gombLathatova}
                  </ButtonLink>
                )}
                {allapot === "lathato" && (
                  <ButtonLink href="/jelolt/profil" size="lg" variant="secondary" pill>
                    {a.hero.gombProfil}
                  </ButtonLink>
                )}
              </div>
            </div>

            {/* Amit a munkáltató lát. Pontosan azok a feltételek, amikre
                szűrni fog — a jelölt így látja, *milyennek* látszik. */}
            <Card>
              <h2 className="text-caption font-semibold uppercase tracking-wider text-text-tertiary">
                {a.allapot.cim}
              </h2>
              <dl className="mt-4 flex flex-col divide-y divide-border-subtle">
                <AllapotSor
                  ikon={lathato ? Eye : EyeOff}
                  cimke={a.allapot.lathatosag}
                  ertek={
                    <Badge variant={lathato ? "success" : "neutral"}>
                      {lathato ? a.allapot.lathatoIgen : a.allapot.lathatoNem}
                    </Badge>
                  }
                />
                <AllapotSor
                  ikon={Briefcase}
                  cimke={a.allapot.szakma}
                  ertek={
                    profil?.szakma ? (
                      szakmaCimke(t.torzsadat, profil.szakma)
                    ) : (
                      <Hianyzik>{a.allapot.nincsMegadva}</Hianyzik>
                    )
                  }
                />
                <AllapotSor
                  ikon={Wallet}
                  cimke={a.allapot.berigeny}
                  ertek={
                    profil?.berigenyMin ? (
                      <span className="tabular-nums">
                        {kitolt(a.allapot.berigenyErtek, {
                          ber: forint(nyelv, profil.berigenyMin),
                        })}
                      </span>
                    ) : (
                      <Hianyzik>{a.allapot.nincsMegadva}</Hianyzik>
                    )
                  }
                />
                <AllapotSor
                  ikon={MapPin}
                  cimke={a.allapot.hely}
                  ertek={
                    profil?.megye ? (
                      [profil.telepules, profil.megye].filter(Boolean).join(", ")
                    ) : (
                      <Hianyzik>{a.allapot.nincsMegadva}</Hianyzik>
                    )
                  }
                />
              </dl>
              <Link
                href="/jelolt/profil"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-body-sm
                           font-medium text-accent-primary underline-offset-4 hover:underline"
              >
                {a.allapot.modosit}
                <MoveRight className="size-4" aria-hidden />
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1180px] flex-col gap-12 px-4 pb-16 pt-10 md:px-6 md:pb-20">
        {/* Profil teljessége. Száz százaléknál eltűnik: onnantól nincs mit
            mondania. A profil a menüből ugyanúgy elérhető. */}
        {szazalek < 100 && (
          <Card>
            <div className="flex flex-col gap-5">
              <ProgressMeter ertek={szazalek} cimke={a.teljesseg.cimke} />
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 size-5 shrink-0 text-accent-primary" aria-hidden />
                <div>
                  <p className="text-body-sm font-medium">
                    {szazalek >= 80 ? a.teljesseg.majdnem : a.teljesseg.tolts}
                  </p>
                  <p className="mt-1 max-w-[68ch] text-body-sm text-text-secondary">
                    {a.teljesseg.magyarazat}
                  </p>
                </div>
              </div>
              <div>
                <ButtonLink href="/jelolt/profil" variant="secondary">
                  {kitoltesGomb}
                </ButtonLink>
              </div>
            </div>
          </Card>
        )}

        {/* Megkeresések — a fordított keresés eseménye. Ma még nincs mögötte
            funkció, ezért becsületes üres állapot: nem ígér, csak elmondja,
            mi történik addig. */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Bell className="size-5 text-accent-primary" aria-hidden />
            <h2 className="text-h2 font-semibold tracking-tight">{a.megkeresesek.cim}</h2>
          </div>
          <EmptyState icon={BellOff} cim={a.megkeresesek.uresCim} leiras={a.megkeresesek.uresLeiras}>
            <ButtonLink href="/jelolt/ertesitesek" variant="secondary">
              {a.megkeresesek.ertesitesek}
            </ButtonLink>
          </EmptyState>
        </section>

        {/* Ajánlott munkák — mellékút. Ha valami megtetszik, a jelölt
            jelentkezhet is; a profilja közben tovább dolgozik. */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-3">
                <Sparkles className="size-5 text-text-tertiary" aria-hidden />
                <h2 className="text-h3 font-semibold tracking-tight">{a.ajanlasok.cim}</h2>
                {ajanlasok.length > 0 && (
                  <Badge variant="accent">
                    {tobbes(nyelv, ajanlasok.length, a.ajanlasok.talalat)}
                  </Badge>
                )}
              </div>
              <p className="max-w-[64ch] text-body-sm text-text-secondary">{a.ajanlasok.leiras}</p>
            </div>
            <Link
              href="/munkalehetosegek"
              className="inline-flex min-h-11 items-center gap-1.5 text-body-sm
                         font-medium text-accent-primary underline-offset-4 hover:underline"
            >
              {a.ajanlasok.osszes}
              <MoveRight className="size-4" aria-hidden />
            </Link>
          </div>

          {ajanlasok.length === 0 ? (
            <EmptyState icon={Sparkles} cim={a.ajanlasok.uresCim} leiras={a.ajanlasok.uresLeiras}>
              <ButtonLink href="/munkalehetosegek" variant="secondary">
                {a.ajanlasok.bongeszes}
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
                            <p className="text-caption font-medium text-text-tertiary">{z.cegnev}</p>
                            <h3 className="text-h3 font-semibold">{z.pozicio}</h3>
                          </div>
                          <dl className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-text-secondary">
                            <div className="inline-flex items-center gap-1.5">
                              <MapPin className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">{a.ajanlasok.helyszin}</dt>
                              <dd>{[z.telepules, z.megye].filter(Boolean).join(", ")}</dd>
                            </div>
                            {z.berMin !== null && (
                              <div className="inline-flex items-center gap-1.5">
                                <Wallet className="size-4 shrink-0" aria-hidden />
                                <dt className="sr-only">{a.ajanlasok.ber}</dt>
                                <dd className="font-medium tabular-nums text-text-primary">
                                  {forint(nyelv, z.berMin)}
                                  {z.berMax ? ` – ${forint(nyelv, z.berMax)}` : ""}
                                </dd>
                              </div>
                            )}
                            {z.muszak && (
                              <div className="inline-flex items-center gap-1.5">
                                <Clock className="size-4 shrink-0" aria-hidden />
                                <dt className="sr-only">{a.ajanlasok.muszak}</dt>
                                <dd>{muszakCimke(t.torzsadat, z.muszak)}</dd>
                              </div>
                            )}
                            {z.szallas && (
                              <div className="inline-flex items-center gap-1.5">
                                <Home className="size-4 shrink-0" aria-hidden />
                                <dd>{a.ajanlasok.szallas}</dd>
                              </div>
                            )}
                          </dl>
                          {indokok.length > 0 && (
                            <ul className="flex flex-col gap-1">
                              {indokok.slice(0, 3).map((i) => (
                                <li key={i.kod} className="flex items-start gap-2 text-caption text-text-secondary">
                                  <span aria-hidden className="mt-1.5 size-1 shrink-0 rounded-pill bg-accent-primary" />
                                  {indokSzoveg(nyelv, t, i)}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-caption text-text-tertiary">{a.ajanlasok.illeszkedes}</span>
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

        {/* Jelentkezések — csak ha van. Üres állapottal nem tereljük a
            böngészés felé: az a mellékút. */}
        {jelentkezesek.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Inbox className="size-5 text-text-tertiary" aria-hidden />
              <h2 className="text-h3 font-semibold tracking-tight">{a.jelentkezesek.cim}</h2>
            </div>
            <Card>
              <p className="text-body">
                {tobbes(nyelv, jelentkezesek.length, a.jelentkezesek.osszegzes)}
              </p>
              <div className="mt-4">
                <ButtonLink href="/jelolt/jelentkezeseim" variant="secondary">
                  {a.jelentkezesek.gomb}
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            </Card>
          </section>
        )}
      </div>
    </>
  );
}

function AllapotSor({
  ikon: Ikon,
  cimke,
  ertek,
}: {
  ikon: typeof Eye;
  cimke: string;
  ertek: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <dt className="inline-flex items-center gap-2 text-body-sm text-text-secondary">
        <Ikon className="size-4 shrink-0 text-text-tertiary" aria-hidden />
        {cimke}
      </dt>
      <dd className="text-right text-body-sm font-medium text-text-primary">{ertek}</dd>
    </div>
  );
}

function Hianyzik({ children }: { children: React.ReactNode }) {
  return <span className="font-normal italic text-text-tertiary">{children}</span>;
}
