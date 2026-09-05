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
import { Badge, Card, EmptyState, SectionTitle } from "@/components/ui/surfaces";
import { VisszaLink } from "@/components/ui/vissza-link";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { poziciok } from "@/lib/schema";
import { jelentkezokRangsorolva } from "@/lib/ajanlas";
import { nyelvekBeolvas, szintCimke } from "@/lib/nyelvtudas";

type Props = { params: Promise<{ id: string }> };

/**
 * A jelentkezők rangsora — **ezért fizet a munkáltató.**
 *
 * Nem önéletrajzokat néz át: rangsorolt listát kap, és minden sor mellett ott
 * áll, **miért** van ott. A rendszer nem utasít el senkit — minden jelentkezés
 * megjelenik, csak a sorrend és az indoklás segít.
 *
 * Az elérhetőség itt sem látszik. Az a kapcsolatfelvétel után jár, amit az
 * Ü4 ütem hoz.
 */
export default async function RangsorOldal({ params }: Props) {
  const { id } = await params;
  const felhasznalo = (await belepettFelhasznalo())!;

  const z = await db.select().from(poziciok).where(eq(poziciok.id, id)).get();
  if (!z) notFound();
  // Csak a saját pozíciója rangsorát láthatja.
  if (z.munkaltatoId !== felhasznalo.id) notFound();

  const jelentkezok = await jelentkezokRangsorolva(id);

  return (
    <div className="flex flex-col gap-8">
      <VisszaLink href="/munkaltato/poziciok" cimke="Vissza a pozícióimhoz" />

      <SectionTitle
        cim={z.pozicio}
        leiras={`${z.telepules ? `${z.telepules}, ` : ""}${z.megye} · ${
          z.berMin
            ? `${z.berMin.toLocaleString("hu-HU")}${
                z.berMax ? ` – ${z.berMax.toLocaleString("hu-HU")}` : ""
              } Ft / hó`
            : "Megegyezés szerint"
        }`}
      />

      <Card className="bg-accent-wash">
        <div className="flex items-start gap-3">
          <Users className="mt-0.5 size-5 shrink-0 text-accent-primary" aria-hidden />
          <div>
            <p className="text-body font-medium text-text-primary">
              {jelentkezok.length} jelentkezés, sorba rendezve
            </p>
            <p className="mt-1 max-w-[72ch] text-body-sm text-text-secondary">
              A sorrendet a jelöltek megadott adatai adják: szakma, tapasztalat,
              bérigény, lakóhely, műszak- és szállásvállalás. Minden sor mellett
              ott áll, miért került oda.
            </p>
          </div>
        </div>
      </Card>

      {jelentkezok.length === 0 ? (
        <EmptyState
          icon={Users}
          cim="Még nem jelentkezett senki"
          leiras="Amint érkezik jelentkezés, itt jelenik meg — a legjobban illőkkel kezdve."
        />
      ) : (
        <ol className="flex flex-col gap-3">
          {jelentkezok.map(({ jelentkezes, profil, pontszam, indokok }, i) => (
            <li key={jelentkezes.id}>
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <span
                      aria-hidden
                      className="mt-1 inline-flex size-8 shrink-0 items-center justify-center
                                 rounded-pill bg-surface-secondary text-body-sm
                                 font-semibold text-text-secondary tabular-nums"
                    >
                      {i + 1}
                    </span>

                    <div className="flex flex-col gap-3">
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
                        <dl className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-text-secondary">
                          {profil.megye && (
                            <div className="inline-flex items-center gap-1.5">
                              <MapPin className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">Lakóhely</dt>
                              <dd>
                                {profil.telepules ? `${profil.telepules}, ` : ""}
                                {profil.megye}
                              </dd>
                            </div>
                          )}
                          {profil.berigenyMin !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Wallet className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">Bérigény</dt>
                              <dd className="tabular-nums">
                                {profil.berigenyMin.toLocaleString("hu-HU")} Ft-tól
                              </dd>
                            </div>
                          )}
                          {profil.bejarasKm !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Route className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">Bejárás</dt>
                              <dd className="tabular-nums">
                                {profil.bejarasKm} km
                              </dd>
                            </div>
                          )}
                          {profil.vegzettseg && (
                            <div className="inline-flex items-center gap-1.5">
                              <GraduationCap className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">Végzettség</dt>
                              <dd>{profil.vegzettseg}</dd>
                            </div>
                          )}
                          {nyelvekBeolvas(profil.nyelvek).length > 0 && (
                            <div className="inline-flex items-center gap-1.5">
                              <Languages className="size-4 shrink-0" aria-hidden />
                              <dt className="sr-only">Nyelvtudás</dt>
                              <dd>
                                {nyelvekBeolvas(profil.nyelvek)
                                  .map((t) => `${t.nyelv} (${szintCimke(t.szint).toLowerCase()})`)
                                  .join(" · ")}
                              </dd>
                            </div>
                          )}
                          {profil.vallalMuszakot && (
                            <div className="inline-flex items-center gap-1.5">
                              <Clock className="size-4 shrink-0" aria-hidden />
                              <dd>Vállal műszakot</dd>
                            </div>
                          )}
                          {profil.vallalSzallast && (
                            <div className="inline-flex items-center gap-1.5">
                              <Home className="size-4 shrink-0" aria-hidden />
                              <dd>Vállal szállást</dd>
                            </div>
                          )}
                        </dl>
                      )}

                      {/* Az indoklás — soha ne álljon ott magában egy százalék */}
                      <ul className="flex flex-col gap-1">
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
                              className="flex items-start gap-2 text-caption text-text-secondary"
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
                        <p className="max-w-[68ch] rounded-md border border-border-subtle bg-surface-sunken px-4 py-3 text-body-sm text-text-secondary">
                          {jelentkezes.uzenet}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="text-caption text-text-tertiary">
                      Illeszkedés
                    </span>
                    <span className="text-h2 font-semibold tabular-nums text-accent-primary">
                      {pontszam}%
                    </span>
                    <span className="text-caption text-text-tertiary">
                      {new Date(jelentkezes.createdAt).toLocaleDateString("hu-HU")}
                    </span>
                  </div>
                </div>
              </Card>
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
