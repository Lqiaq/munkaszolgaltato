import Link from "@/components/hivatkozas";
import {
  Briefcase,
  MapPin,
  Wallet,
  Clock,
  Home,
  MoveRight,
  Info,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/surfaces";
import { MunkaltatoFej, Merosor } from "@/components/ui/munkaltato-fej";
import { belepettFelhasznalo } from "@/lib/auth";
import { munkaltatoPoziciok } from "@/lib/ajanlas";

/**
 * A munkáltató pozíciói, jelentkezésszámmal.
 *
 * **Sűrű sorok, nem kártyák.** Innen egyetlen kérdésre kell választ kapni:
 * *hol van jelentkezés, amivel foglalkozni kell?* A jelentkezésszám ezért a
 * sor jobb szélén, nagyban áll, és a nulla halvány — így a szem magától
 * megtalálja, ami dolgozik.
 *
 * Innen vezet az út a termék lényegéhez: egy pozícióra kattintva a
 * jelentkezők **rangsorolva** jelennek meg, indoklással.
 */
export default async function PoziciokOldal() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const sajat = await munkaltatoPoziciok(felhasznalo.id);
  const osszesJelentkezes = sajat.reduce((n, s) => n + s.jelentkezesSzam, 0);
  const varakozik = sajat.filter((s) => s.jelentkezesSzam > 0).length;

  return (
    <div className="flex flex-col gap-8">
      <MunkaltatoFej
        hol="Pozícióim"
        cim="Meghirdetett munkáid"
        leiras="A jelentkezőket rangsorolva mutatjuk, indoklással. Nyisd meg azt a pozíciót, ahol van mit átnézni."
      />

      {sajat.length > 0 && (
        <Merosor
          tetelek={[
            {
              ertek: String(sajat.length),
              cimke: "meghirdetett",
              alcimke: "pozíció",
            },
            {
              ertek: String(osszesJelentkezes),
              cimke: "beérkezett",
              alcimke: "jelentkezés",
            },
            {
              ertek: String(varakozik),
              cimke: "pozíció vár",
              alcimke: "átnézésre",
            },
          ]}
        />
      )}

      {sajat.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          cim="Még nincs meghirdetett pozíciód"
          leiras="A pozíciók feladása még készül. Addig a mintapozíciókon lehet megnézni, hogyan működik a jelentkezők rangsorolása."
        >
          <ButtonLink href="/munkalehetosegek" variant="secondary">
            Mintapozíciók megtekintése
          </ButtonLink>
        </EmptyState>
      ) : (
        <ul className="overflow-hidden rounded-lg border border-border-default">
          {sajat.map(({ pozicio: z, jelentkezesSzam }) => (
            <li
              key={z.id}
              className="border-b border-border-subtle last:border-b-0"
            >
              <Link
                href={`/munkaltato/poziciok/${z.id}`}
                className="flex flex-col gap-4 bg-surface-primary p-5
                           transition-colors duration-150 ease-out
                           hover:bg-surface-sunken sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <h2 className="text-h3 font-semibold">{z.pozicio}</h2>
                  <dl className="flex flex-wrap gap-x-5 gap-y-1.5 text-body-sm text-text-secondary">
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

                {/*
                  A jelentkezésszám a sor horgonya. A nulla halvány marad: ott
                  nincs teendő, és nem szabad ugyanakkora súllyal odavonzania a
                  szemet, mint annak, ahol tizenöt jelentkezés vár.
                */}
                <div className="flex shrink-0 items-center justify-between gap-4 sm:w-44 sm:justify-end">
                  <div className="flex flex-col sm:items-end">
                    <span
                      className={`text-h2 font-semibold leading-none tabular-nums ${
                        jelentkezesSzam > 0
                          ? "text-accent-primary"
                          : "text-text-tertiary"
                      }`}
                    >
                      {jelentkezesSzam}
                    </span>
                    <span className="mt-1 text-caption text-text-tertiary">
                      jelentkezés
                    </span>
                  </div>
                  <MoveRight
                    className="size-5 shrink-0 text-text-tertiary"
                    aria-hidden
                  />
                </div>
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
