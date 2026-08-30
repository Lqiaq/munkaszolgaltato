import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import {
  MapPin,
  Wallet,
  Route,
  Clock,
  Home,
  Moon,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { VisszaLink } from "@/components/ui/vissza-link";
import { Badge, Card } from "@/components/ui/surfaces";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";

type Props = { params: Promise<{ id: string }> };

/**
 * Jelölt részletes adatlapja a munkáltatónak.
 *
 * ⚠️ Szándékosan NINCS benne név, e-mail, telefon és pontos cím. A termék
 * ígérete az, hogy az elérhetőség csak elfogadott ajánlat után derül ki —
 * ezt itt, az adatlekérdezés szintjén tartjuk be, nem csak a felületen:
 * a `users` táblához hozzá sem nyúlunk.
 */
export default async function JeloltAdatlap({ params }: Props) {
  const { id } = await params;

  const j = await db
    .select()
    .from(jeloltProfilok)
    .where(and(eq(jeloltProfilok.userId, id), eq(jeloltProfilok.lathato, true)))
    .get();

  if (!j) notFound();

  const tulajdonsagok = [
    j.vallalSzallast && { icon: Home, cimke: "Vállal szállásos munkát" },
    j.vallalMuszakot && { icon: Moon, cimke: "Vállal több műszakot" },
  ].filter(Boolean) as { icon: typeof Home; cimke: string }[];

  return (
    <div className="flex flex-col gap-8">
      <VisszaLink href="/munkaltato/kereses" cimke="Vissza a találatokhoz" />

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-h1 font-semibold tracking-tight">
            {j.szakma ?? "Szakma nincs megadva"}
          </h1>
          {j.tapasztalatEv !== null && (
            <Badge variant="accent">{j.tapasztalatEv} év tapasztalat</Badge>
          )}
        </div>
        <p className="text-body-sm text-text-secondary">
          Jelölt azonosító:{" "}
          <span className="font-mono text-caption">{j.userId.slice(0, 8)}</span>
        </p>
      </header>

      {/* Feltételek — ez az, ami alapján dönteni lehet */}
      <Card>
        <h2 className="text-h3 font-semibold">Feltételei</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <Adat
            icon={Wallet}
            cimke="Bérigény"
            ertek={
              j.berigenyMin
                ? `${j.berigenyMin.toLocaleString("hu-HU")} Ft-tól`
                : "Nincs megadva"
            }
            kiemelt
          />
          <Adat
            icon={MapPin}
            cimke="Hol lakik"
            ertek={
              j.megye
                ? `${j.telepules ? `${j.telepules}, ` : ""}${j.megye}`
                : "Nincs megadva"
            }
          />
          <Adat
            icon={Route}
            cimke="Vállalt bejárás"
            ertek={j.bejarasKm !== null ? `${j.bejarasKm} km` : "Nincs megadva"}
          />
          <Adat
            icon={Clock}
            cimke="Mikortól"
            ertek={j.mikortol ?? "Azonnal"}
          />
        </dl>

        {tulajdonsagok.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
            {tulajdonsagok.map(({ icon: Icon, cimke }) => (
              <li key={cimke}>
                <Badge variant="success">
                  <Icon className="mr-1.5 inline size-3" aria-hidden />
                  {cimke}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {j.jogositvanyok && (
        <Card>
          <h2 className="inline-flex items-center gap-2 text-h3 font-semibold">
            <BadgeCheck className="size-5 text-accent-primary" aria-hidden />
            Jogosítványok, engedélyek
          </h2>
          <p className="mt-3 text-body text-text-secondary">{j.jogositvanyok}</p>
        </Card>
      )}

      {j.bemutatkozas && (
        <Card>
          <h2 className="text-h3 font-semibold">Amit magáról írt</h2>
          <p className="mt-3 max-w-[68ch] text-body text-text-secondary">
            {j.bemutatkozas}
          </p>
        </Card>
      )}

      {/* Kapcsolatfelvétel — Ü4 */}
      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <div>
              <h2 className="text-h3 font-semibold">Kapcsolatfelvétel</h2>
              <p className="mt-1 max-w-[68ch] text-body-sm text-text-secondary">
                A jelölt neve és elérhetősége rejtve marad. Küldj ajánlatot — ha
                a jelölt érdeklődik, onnantól látod az adatait, és fel tudod
                venni vele a kapcsolatot.
              </p>
            </div>
          </div>
          <div>
            <Button size="lg" disabled>
              Ajánlat küldése
            </Button>
          </div>
          <p className="text-caption text-text-tertiary">
            Az ajánlatküldés az Ü4 ütemben készül el.
          </p>
        </div>
      </Card>
    </div>
  );
}

function Adat({
  icon: Icon,
  cimke,
  ertek,
  kiemelt,
}: {
  icon: typeof Home;
  cimke: string;
  ertek: string;
  kiemelt?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="inline-flex items-center gap-2 text-caption font-medium text-text-tertiary">
        <Icon className="size-4" aria-hidden />
        {cimke}
      </dt>
      <dd
        className={`text-body ${
          kiemelt ? "font-semibold tabular-nums text-text-primary" : ""
        }`}
      >
        {ertek}
      </dd>
    </div>
  );
}
