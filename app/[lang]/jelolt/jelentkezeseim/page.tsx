import Link from "@/components/hivatkozas";
import { MapPin, Wallet, Clock, SearchX, MoveRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Card, EmptyState, SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { sajatJelentkezesek } from "@/lib/ajanlas";

/** Az állapotok emberi nevei. A jelölt ne kódokat lásson. */
const ALLAPOT: Record<string, { cimke: string; magyarazat: string }> = {
  uj: {
    cimke: "Elküldve",
    magyarazat: "A munkáltató még nem nézte meg.",
  },
  megnezve: {
    cimke: "Megnézték",
    magyarazat: "A munkáltató megnyitotta a jelentkezésed.",
  },
  meghivva: {
    cimke: "Meghívtak",
    magyarazat: "A munkáltató fel akarja venni veled a kapcsolatot.",
  },
  elutasitva: {
    cimke: "Nem folytatják",
    magyarazat: "Ezúttal mást választottak. Ez nem rólad szól.",
  },
};

export default async function JelentkezeseimOldal() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const sorok = await sajatJelentkezesek(felhasznalo.id);
  sorok.sort((a, b) => b.jelentkezes.createdAt - a.jelentkezes.createdAt);

  return (
    <div
      className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 pb-16 pt-8 md:px-6 md:pb-20"
    >
      <SectionTitle
        cim="Jelentkezéseim"
        leiras="Ide gyűlnek a munkák, amikre jelentkeztél. Itt látod, hol tart mindegyik."
      />

      {sorok.length === 0 ? (
        <EmptyState
          icon={SearchX}
          cim="Még nem jelentkeztél sehova"
          leiras="Nézz körül a munkák között, szűrj a feltételeidre, és jelentkezz egy kattintással. Önéletrajz nem kell hozzá."
        >
          <ButtonLink href="/munkalehetosegek" size="lg">
            Munkák böngészése
            <MoveRight className="size-4" aria-hidden />
          </ButtonLink>
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-3">
          {sorok.map(({ jelentkezes, pozicio: z }) => {
            const allapot = ALLAPOT[jelentkezes.allapot] ?? ALLAPOT.uj;
            return (
              <li key={jelentkezes.id}>
                <Link href={`/munkalehetosegek/${z.id}`} className="block">
                  <Card interactive>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <p className="text-caption font-medium text-text-tertiary">
                            {z.cegnev}
                          </p>
                          <h2 className="text-h3 font-semibold">{z.pozicio}</h2>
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
                          <div className="inline-flex items-center gap-1.5">
                            <Clock className="size-4 shrink-0" aria-hidden />
                            <dt className="sr-only">Jelentkezés ideje</dt>
                            <dd>
                              {new Date(
                                jelentkezes.createdAt
                              ).toLocaleDateString("hu-HU")}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-col items-start gap-2 sm:items-end">
                        <Badge
                          variant={
                            jelentkezes.allapot === "meghivva"
                              ? "success"
                              : jelentkezes.allapot === "elutasitva"
                                ? "neutral"
                                : "accent"
                          }
                        >
                          {allapot.cimke}
                        </Badge>
                        <p className="max-w-[28ch] text-caption text-text-tertiary sm:text-right">
                          {allapot.magyarazat}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <p className="text-caption text-text-tertiary">
        A munkáltató a jelentkezéseket rangsorolva látja, indoklással — nem
        önéletrajzokat néz át. Minél pontosabb a profilod, annál előrébb kerülsz.
      </p>
    </div>
  );
}
