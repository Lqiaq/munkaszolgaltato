import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import {
  MapPin,
  Wallet,
  Route,
  Clock,
  Home,
  GraduationCap,
  Languages,
  Users,
  Info,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Badge, EmptyState } from "@/components/ui/surfaces";
import { VisszaLink } from "@/components/ui/vissza-link";
import {
  IlleszkedesJelzo,
  MunkaltatoFej,
  Merosor,
} from "@/components/ui/munkaltato-fej";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { poziciok } from "@/lib/schema";
import { jelentkezokRangsorolva } from "@/lib/ajanlas";
import { nyelvekBeolvas, szintCimke } from "@/lib/nyelvtudas";

type Props = { params: Promise<{ id: string }> };

/**
 * A jelentkezők rangsora — **ezért fizet a munkáltató.**
 *
 * ## Miért így néz ki
 *
 * Ez a lap **munkaeszköz**, nem böngészőfelület: valaki végigfut egy listán,
 * dönt, és továbbmegy. Ezért nem kártyák halmaza, hanem **egyetlen keret,
 * osztott sorokkal** — így a szem függőlegesen tud haladni, és minden sor
 * ugyanott kezdődik.
 *
 * Egy sor anatómiája mindig azonos:
 *
 * ```
 * 01 │ szakma + tapasztalat        │ 97%
 *    │ tények egy sorban           │ ▇▇▇▇▇▇▇░
 *    │ indoklás, pipával/jelzéssel │ dátum
 * ```
 *
 * **A százalék mellé sáv jár.** A szám pontos, de nem mondja meg, hogy ez sok
 * vagy kevés a lista többi eleméhez képest — a sáv egy pillantás alatt
 * összehasonlíthatóvá teszi a sorokat. A szín önmagában viszont nem hordoz
 * jelentést: ezért van ott a szám **és** az indoklás is.
 *
 * ## Amit tudatosan nem teszünk bele
 *
 * **Nincs belépő animáció a soroknál.** A `DESIGN.md` tiltja azt a mozgást,
 * ami nem jelez állapotváltást — egy szépen beúszó lista itt csak késleltetné
 * azt, amiért a munkáltató idejött.
 *
 * Az elérhetőség itt sem látszik. Az a kapcsolatfelvétel után jár (Ü4).
 */
export default async function RangsorOldal({ params }: Props) {
  const { id } = await params;
  const felhasznalo = (await belepettFelhasznalo())!;

  const z = await db.select().from(poziciok).where(eq(poziciok.id, id)).get();
  if (!z) notFound();
  // Csak a saját pozíciója rangsorát láthatja.
  if (z.munkaltatoId !== felhasznalo.id) notFound();

  const jelentkezok = await jelentkezokRangsorolva(id);

  /** A rangsor akkor hasznos, ha van mit a tetejéről levenni. */
  const jol = jelentkezok.filter((j) => j.pontszam >= 70).length;
  const legfrissebb = jelentkezok.reduce(
    (max, j) => Math.max(max, j.jelentkezes.createdAt),
    0
  );

  return (
    <div className="flex flex-col gap-8">
      <VisszaLink href="/munkaltato/poziciok" cimke="Vissza a pozícióimhoz" />

      <MunkaltatoFej
        hol="Jelentkezők"
        cim={z.pozicio}
        leiras={`${z.telepules ? `${z.telepules}, ` : ""}${z.megye} · ${
          z.berMin
            ? `${z.berMin.toLocaleString("hu-HU")}${
                z.berMax ? ` – ${z.berMax.toLocaleString("hu-HU")}` : ""
              } Ft / hó`
            : "Megegyezés szerint"
        }${z.muszak ? ` · ${z.muszak}` : ""}`}
        jobbra={
          <span
            className="inline-flex items-center rounded-md border border-border-default
                       px-3 py-1.5 text-caption font-medium uppercase
                       tracking-[0.08em] text-text-secondary"
          >
            {z.publikus ? "Meghirdetve" : "Nem publikus"}
          </span>
        }
      />

      {jelentkezok.length > 0 && (
        <Merosor
          tetelek={[
            {
              ertek: String(jelentkezok.length),
              cimke: "jelentkezés",
              alcimke: "összesen",
            },
            {
              ertek: String(jol),
              cimke: "70% fölött",
              alcimke: "illeszkedik",
            },
            {
              ertek: new Date(legfrissebb).toLocaleDateString("hu-HU"),
              cimke: "legutóbbi",
              alcimke: "jelentkezés",
            },
          ]}
        />
      )}

      {/* Egy mondat arról, mit lát — a rangsor csak akkor ér valamit, ha a
          munkáltató tudja, mi alapján állt össze. */}
      <p className="flex max-w-[76ch] items-start gap-3 text-body-sm text-text-secondary">
        <Users className="mt-0.5 size-4 shrink-0 text-accent-primary" aria-hidden />
        A sorrendet a jelöltek megadott adatai adják: szakma, tapasztalat,
        bérigény, lakóhely, műszak- és szállásvállalás. Minden sor mellett ott
        áll, miért került oda.
      </p>

      {jelentkezok.length === 0 ? (
        <EmptyState
          icon={Users}
          cim="Még nem jelentkezett senki"
          leiras="Amint érkezik jelentkezés, itt jelenik meg — a legjobban illőkkel kezdve."
        />
      ) : (
        <ol className="overflow-hidden rounded-lg border border-border-default">
          {jelentkezok.map(({ jelentkezes, profil, pontszam, indokok }, i) => (
            <li
              key={jelentkezes.id}
              className="border-b border-border-subtle bg-surface-primary
                         transition-colors duration-150 ease-out last:border-b-0
                         hover:bg-surface-sunken"
            >
              <article className="flex flex-col gap-4 p-5 sm:flex-row sm:gap-6">
                {/* Helyezés — a sor bal széle, fix szélességgel, hogy a
                    szakmanevek egy vonalban kezdődjenek */}
                <span
                  aria-hidden
                  className="w-8 shrink-0 text-h3 font-semibold tabular-nums text-text-tertiary"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-h3 font-semibold">
                      {profil?.szakma ?? "Nincs megadott szakma"}
                    </h2>
                    {profil?.tapasztalatEv !== null &&
                      profil?.tapasztalatEv !== undefined && (
                        <Badge variant="accent">
                          {profil.tapasztalatEv} év tapasztalat
                        </Badge>
                      )}
                  </div>

                  {profil && (
                    <dl className="flex flex-wrap gap-x-5 gap-y-1.5 text-body-sm text-text-secondary">
                      {profil.megye && (
                        <Teny ikon={MapPin} cimke="Lakóhely">
                          {profil.telepules ? `${profil.telepules}, ` : ""}
                          {profil.megye}
                        </Teny>
                      )}
                      {profil.berigenyMin !== null && (
                        <Teny ikon={Wallet} cimke="Bérigény" szam>
                          {profil.berigenyMin.toLocaleString("hu-HU")} Ft-tól
                        </Teny>
                      )}
                      {profil.bejarasKm !== null && (
                        <Teny ikon={Route} cimke="Bejárás" szam>
                          {profil.bejarasKm} km
                        </Teny>
                      )}
                      {profil.vegzettseg && (
                        <Teny ikon={GraduationCap} cimke="Végzettség">
                          {profil.vegzettseg}
                        </Teny>
                      )}
                      {nyelvekBeolvas(profil.nyelvek).length > 0 && (
                        <Teny ikon={Languages} cimke="Nyelvtudás">
                          {nyelvekBeolvas(profil.nyelvek)
                            .map(
                              (t) =>
                                `${t.nyelv} (${szintCimke(t.szint).toLowerCase()})`
                            )
                            .join(" · ")}
                        </Teny>
                      )}
                      {profil.vallalMuszakot && (
                        <Teny ikon={Clock} cimke="Műszak">
                          Vállal műszakot
                        </Teny>
                      )}
                      {profil.vallalSzallast && (
                        <Teny ikon={Home} cimke="Szállás">
                          Vállal szállást
                        </Teny>
                      )}
                    </dl>
                  )}

                  {/* Az indoklás — soha ne álljon ott magában egy százalék */}
                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {indokok.map((szoveg) => {
                      const negativ =
                        szoveg.startsWith("Más szakma") ||
                        szoveg.startsWith("Kevesebb a bér") ||
                        szoveg.startsWith("Nem vállal") ||
                        szoveg.includes("nem vállal szállást");
                      const Ikon = negativ ? AlertTriangle : CheckCircle2;
                      return (
                        <li
                          key={szoveg}
                          className="inline-flex items-start gap-1.5 text-caption text-text-secondary"
                        >
                          <Ikon
                            aria-hidden
                            className={`mt-0.5 size-3.5 shrink-0 ${
                              negativ
                                ? "text-status-warning"
                                : "text-status-success"
                            }`}
                          />
                          {szoveg}
                        </li>
                      );
                    })}
                  </ul>

                  {jelentkezes.uzenet && (
                    <p className="max-w-[68ch] border-l-2 border-border-default pl-3 text-body-sm text-text-secondary">
                      {jelentkezes.uzenet}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-row items-end justify-between gap-4 sm:flex-col sm:items-end">
                  <IlleszkedesJelzo pontszam={pontszam} />
                  <span className="text-caption text-text-tertiary">
                    {new Date(jelentkezes.createdAt).toLocaleDateString("hu-HU")}
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}

      <p className="inline-flex items-start gap-2 text-caption text-text-tertiary">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        A jelöltek neve, fényképe és elérhetősége nem látszik. A
        kapcsolatfelvétel az Ü4 ütemben készül el — akkor is csak akkor kapod
        meg, ha a jelölt megerősíti.
      </p>
    </div>
  );
}

/**
 * Egy tény a jelöltről: ikon + érték.
 *
 * A címke `sr-only` — a képernyőn az ikon hordozza, felolvasva viszont kell a
 * szó, különben a felolvasó csak egy számot mond.
 */
function Teny({
  ikon: Ikon,
  cimke,
  szam = false,
  children,
}: {
  ikon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  cimke: string;
  /** Számoszlopoknál tabuláris számjegy, hogy ne ugráljanak a sorok. */
  szam?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="inline-flex items-center gap-1.5">
      <Ikon className="size-4 shrink-0" aria-hidden />
      <dt className="sr-only">{cimke}</dt>
      <dd className={szam ? "tabular-nums" : undefined}>{children}</dd>
    </div>
  );
}
