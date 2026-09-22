import { and, eq, gte, lte, isNotNull, like, or, type SQL } from "drizzle-orm";
import Link from "@/components/hivatkozas";
import { SearchX, MapPin, Wallet, Route, Clock, MoveRight } from "lucide-react";
import { Badge, Card, EmptyState } from "@/components/ui/surfaces";
import { MunkaltatoFej } from "@/components/ui/munkaltato-fej";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { Szurok } from "./szurok";
import { Kereso } from "./kereso";

type Params = Promise<Record<string, string | undefined>>;

export default async function KeresesOldal({
  searchParams,
}: {
  searchParams: Params;
}) {
  const p = await searchParams;

  /**
   * A kemény szűrés SQL-ben fut — ez a DESIGN-döntés lényege: a strukturált
   * adaton nem kell AI. Az LLM majd csak a leszűrt halmazon rangsorol (Ü6).
   */
  const feltetelek: SQL[] = [eq(jeloltProfilok.lathato, true)];

  // Szabad szöveges keresés: egyszerre néz a szakmába, településbe,
  // jogosítványokba és a bemutatkozásba.
  const kulcsszo = p.q?.trim();
  if (kulcsszo) {
    const minta = `%${kulcsszo}%`;
    const szabadSzoveg = or(
      like(jeloltProfilok.szakma, minta),
      like(jeloltProfilok.telepules, minta),
      like(jeloltProfilok.megye, minta),
      like(jeloltProfilok.jogositvanyok, minta),
      like(jeloltProfilok.bemutatkozas, minta)
    );
    if (szabadSzoveg) feltetelek.push(szabadSzoveg);
  }

  if (p.szakma) feltetelek.push(eq(jeloltProfilok.szakma, p.szakma));
  if (p.megye) feltetelek.push(eq(jeloltProfilok.megye, p.megye));

  // A munkáltató bérkerete: csak az jön be, akinek az igénye ezt nem haladja meg.
  const ber = Number(p.ber);
  if (Number.isFinite(ber) && ber > 0) {
    feltetelek.push(lte(jeloltProfilok.berigenyMin, ber));
  }

  // A munkahely távolsága: csak az jön be, aki ennyit vállal.
  const tavolsag = Number(p.tavolsag);
  if (Number.isFinite(tavolsag) && tavolsag > 0) {
    feltetelek.push(gte(jeloltProfilok.bejarasKm, tavolsag));
  }

  if (p.szallas === "1") feltetelek.push(eq(jeloltProfilok.vallalSzallast, true));
  if (p.muszak === "1") feltetelek.push(eq(jeloltProfilok.vallalMuszakot, true));
  if (p.azonnal === "1") feltetelek.push(isNotNull(jeloltProfilok.szakma));

  const talalatok = await db
    .select()
    .from(jeloltProfilok)
    .where(and(...feltetelek))
    .limit(50)
    .all();

  // A tölcsér látható legyen: ennyi jelöltből szűkítettek le ennyire.
  // Ez a rendszer belső szűrője — a munkáltatónak nem kell 300 profilt néznie.
  const osszesJelolt = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.lathato, true))
    .all();

  return (
    <div className="flex flex-col gap-8">
      <MunkaltatoFej
        hol="Keresés"
        cim="Jelöltek keresése"
        leiras="A jelentkezéseken túl magad is kereshetsz. Az elérhetőséget csak akkor látod, ha a jelölt megerősíti."
      />

      <Kereso />

      <div className="grid gap-6 md:grid-cols-[320px_1fr] md:items-start">
        <Szurok talalatok={talalatok.length} />

        <section className="flex flex-col gap-4">
          <div className="hidden items-baseline justify-between md:flex">
            <h2 className="text-h3 font-semibold">
              {talalatok.length} találat
            </h2>
            <p className="text-body-sm text-text-secondary tabular-nums">
              {osszesJelolt.length} jelöltből szűrve
            </p>
          </div>

          {talalatok.length === 0 ? (
            <EmptyState
              icon={SearchX}
              cim="Nincs a feltételeknek megfelelő jelölt"
              leiras={
                kulcsszo
                  ? `A(z) „${kulcsszo}" keresésre nincs találat a mostani szűrőkkel. Próbálj tágabb kifejezést, vagy törölj egy szűrőt.`
                  : "Próbáld tágítani a szűrőket — például emeld a bérkeretet, vagy engedj több kilométert. Az adatbázis még épül, ezért most kevés a profil."
              }
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {talalatok.map((j) => (
                <li key={j.userId}>
                  <Card interactive>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-h3 font-semibold">
                            {j.szakma ?? "Szakma nincs megadva"}
                          </h3>
                          {j.tapasztalatEv !== null && (
                            <Badge variant="accent">
                              {j.tapasztalatEv} év tapasztalat
                            </Badge>
                          )}
                        </div>

                        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-text-secondary">
                          {j.megye && (
                            <div className="inline-flex items-center gap-1.5">
                              <MapPin className="size-4" aria-hidden />
                              <dt className="sr-only">Helyszín</dt>
                              <dd>
                                {j.telepules ? `${j.telepules}, ` : ""}
                                {j.megye}
                              </dd>
                            </div>
                          )}
                          {j.berigenyMin !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Wallet className="size-4" aria-hidden />
                              <dt className="sr-only">Bérigény</dt>
                              <dd className="tabular-nums">
                                {j.berigenyMin.toLocaleString("hu-HU")} Ft-tól
                              </dd>
                            </div>
                          )}
                          {j.bejarasKm !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Route className="size-4" aria-hidden />
                              <dt className="sr-only">Vállalt bejárás</dt>
                              <dd className="tabular-nums">{j.bejarasKm} km</dd>
                            </div>
                          )}
                          {j.mikortol && (
                            <div className="inline-flex items-center gap-1.5">
                              <Clock className="size-4" aria-hidden />
                              <dt className="sr-only">Mikortól</dt>
                              <dd>{j.mikortol}</dd>
                            </div>
                          )}
                        </dl>

                        <div className="flex flex-wrap gap-2">
                          {j.vallalSzallast && <Badge>Vállal szállást</Badge>}
                          {j.vallalMuszakot && <Badge>Vállal műszakot</Badge>}
                          {j.jogositvanyok && <Badge>{j.jogositvanyok}</Badge>}
                        </div>

                        {j.bemutatkozas && (
                          <p className="max-w-[68ch] text-body-sm text-text-secondary">
                            {j.bemutatkozas}
                          </p>
                        )}
                      </div>

                      <Link
                        href={`/munkaltato/jelolt/${j.userId}`}
                        className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md
                                   border border-border-default bg-surface-secondary px-5
                                   text-body font-medium text-text-primary
                                   transition-colors duration-150 ease-out
                                   hover:border-border-strong"
                      >
                        Megnézem
                        <MoveRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}

          <p className="text-caption text-text-tertiary">
            Az ajánlatküldés az Ü4 ütemben készül el. A rangsorolás és az
            indoklás az Ü6-ban jön — most a találatok szűrési sorrendben állnak.
          </p>
        </section>
      </div>
    </div>
  );
}
