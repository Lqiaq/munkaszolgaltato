import Link from "next/link";
import {
  Briefcase,
  Users,
  MapPin,
  Wallet,
  Clock,
  Home,
  MoveRight,
  Info,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, EmptyState, SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { munkaltatoPoziciok } from "@/lib/ajanlas";

/**
 * A munkáltató pozíciói, jelentkezésszámmal.
 *
 * Innen vezet az út a termék lényegéhez: egy pozícióra kattintva a
 * jelentkezők **rangsorolva** jelennek meg, indoklással.
 */
export default async function PoziciokOldal() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const sajat = await munkaltatoPoziciok(felhasznalo.id);
  const osszesJelentkezes = sajat.reduce((n, s) => n + s.jelentkezesSzam, 0);

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle
        cim="Pozícióim"
        leiras="A meghirdetett munkáid és a rájuk érkezett jelentkezések. A jelentkezőket rangsorolva mutatjuk, indoklással."
      />

      {sajat.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <Briefcase className="size-5 text-accent-primary" aria-hidden />
            <p className="mt-4 text-h1 font-semibold tabular-nums">
              {sajat.length}
            </p>
            <p className="mt-1 text-body-sm text-text-secondary">
              meghirdetett pozíció
            </p>
          </Card>
          <Card>
            <Users className="size-5 text-accent-primary" aria-hidden />
            <p className="mt-4 text-h1 font-semibold tabular-nums">
              {osszesJelentkezes}
            </p>
            <p className="mt-1 text-body-sm text-text-secondary">
              beérkezett jelentkezés
            </p>
          </Card>
        </div>
      )}

      {sajat.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          cim="Még nincs meghirdetett pozíciód"
          leiras="A pozíciók feladása az Ü4 ütemben készül el. Addig a mintapozíciókon lehet megnézni, hogyan működik a jelentkezők rangsorolása."
        >
          <ButtonLink href="/munkalehetosegek" variant="secondary">
            Mintapozíciók megtekintése
          </ButtonLink>
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-3">
          {sajat.map(({ pozicio: z, jelentkezesSzam }) => (
            <li key={z.id}>
              <Link href={`/munkaltato/poziciok/${z.id}`} className="block">
                <Card interactive>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <h2 className="text-h3 font-semibold">{z.pozicio}</h2>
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
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="text-h2 font-semibold tabular-nums text-accent-primary">
                        {jelentkezesSzam}
                      </span>
                      <span className="text-caption text-text-tertiary">
                        {jelentkezesSzam === 1 ? "jelentkezés" : "jelentkezés"}
                      </span>
                      {jelentkezesSzam > 0 && (
                        <span className="mt-1 inline-flex items-center gap-1 text-caption font-medium text-accent-primary">
                          Rangsor megnyitása
                          <MoveRight className="size-3.5" aria-hidden />
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="inline-flex items-start gap-2 text-caption text-text-tertiary">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        A rendszer rangsorol és indokol, de nem utasít el senkit — minden
        jelentkezést látsz. A döntés a tiéd.
      </p>
    </div>
  );
}
