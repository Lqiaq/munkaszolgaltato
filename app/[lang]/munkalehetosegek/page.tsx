import type { Metadata } from "next";
import Link from "@/components/hivatkozas";
import { and, asc, desc, eq, inArray, like, or, sql, type SQL } from "drizzle-orm";
import {
  MapPin,
  Wallet,
  Clock,
  Home,
  MoveRight,
  Info,
  SearchX,
  Zap,
  BellRing,
} from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { ButtonLink } from "@/components/ui/button";
import { KeresoMezo } from "@/components/ui/kereso-mezo";
import { Badge, Card } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";
import { db } from "@/lib/db";
import { poziciok } from "@/lib/schema";
import { MINIMALBER } from "@/lib/torzsadat";
import { szotar, type Szotar } from "@/lib/i18n";
import { nyelvVagyAlap, type Nyelv } from "@/lib/i18n/beallitas";
import { kitolt, szam, tobbes } from "@/lib/i18n/sablon";
import { muszakCimke } from "@/lib/i18n/cimkek";
import { oldalMeta } from "@/lib/seo";
import { AktivSzurok, Rendezes, Szurok } from "./szurok";
import { Lapozo } from "./lapozo";

type Params = Promise<Record<string, string | undefined>>;
type LangParams = Promise<{ lang: string }>;

export async function generateMetadata({
  params,
}: {
  params: LangParams;
}): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/munkalehetosegek", {
    cim: t.allasok.meta.cim,
    leiras: t.allasok.meta.leiras,
  });
}

/**
 * Hány találat fér egy oldalra.
 *
 * Tíz: ennyi az, amit egy telefonon végig lehet görgetni anélkül, hogy a
 * látogató elveszítené a fonalat. Hatvan találat egyetlen lapon nem lista
 * volt, hanem fal.
 */
const OLDAL_MERET = 10;

/**
 * Jelzőszámok a lista fölé.
 *
 * Mind a három **valódi adatból** számolódik, nem beírt szám. A látogató első
 * kérdése az, hogy van-e itt egyáltalán mit nézni — erre válaszol.
 *
 * Ami tudatosan **nincs** köztük: átlagos válaszidő. Az szolgáltatási ígéret
 * lenne a jelöltnek, és nincs mögötte adat — ma senki nem válaszol semmire,
 * mert a kapcsolatfelvétel még nem készült el.
 */
function jelzoszamok(
  osszes: (typeof poziciok.$inferSelect)[],
  nyelv: Nyelv,
  t: Szotar["allasok"]["jelzoszamok"]
) {
  const hajnal = new Date();
  hajnal.setHours(0, 0, 0, 0);

  const mai = osszes.filter((z) => z.createdAt >= hajnal.getTime()).length;

  const berek = osszes
    .map((z) => z.berMax ?? z.berMin)
    .filter((b): b is number => b !== null);
  const atlagBer = berek.length
    ? Math.round(berek.reduce((a, b) => a + b, 0) / berek.length / 1000)
    : 0;

  return [
    { ertek: String(osszes.length), cimke: tobbes(nyelv, osszes.length, t.nyitottAllas) },
    { ertek: String(mai), cimke: tobbes(nyelv, mai, t.maKerultFel) },
    { ertek: kitolt(t.ezerFt, { osszeg: atlagBer }), cimke: t.atlagosBer },
  ];
}

/** „450000" → „450 000 Ft" */
function ber(
  z: { berMin: number | null; berMax: number | null },
  nyelv: Nyelv,
  t: Szotar["allasok"]["ber"]
) {
  if (z.berMin === null) return t.megegyezesSzerint;
  const also = szam(nyelv, z.berMin);
  if (z.berMax === null || z.berMax === z.berMin)
    return kitolt(t.egyertek, { osszeg: also });
  return kitolt(t.tartomany, { also, felso: szam(nyelv, z.berMax) });
}

/** A pozíció összehasonlítható bére: a felső ajánlott bér, ha nincs, az alsó. */
const BER_OSZLOP = sql`COALESCE(${poziciok.berMax}, ${poziciok.berMin})`;

/** A `?rendez` paraméter sorrendje. Alapból a legfrissebb áll elöl. */
function rendezesSorrend(rendez: string | undefined) {
  switch (rendez) {
    case "ber-csokkeno":
      return desc(BER_OSZLOP);
    case "ber-novekvo":
      return asc(BER_OSZLOP);
    default:
      return desc(poziciok.createdAt);
  }
}

export default async function MunkalehetosegekOldal({
  params,
  searchParams,
}: {
  params: LangParams;
  searchParams: Params;
}) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const p = await searchParams;

  /**
   * A szűrés SQL-ben fut, nem AI-val. A strukturált adaton nincs mit
   * „megérteni": ha a jelölt 450 ezer alá nem megy el, az adat, nem találgatás.
   */
  const feltetelek: SQL[] = [eq(poziciok.publikus, true)];

  const kulcsszo = p.q?.trim();
  if (kulcsszo) {
    const minta = `%${kulcsszo}%`;
    const szabadSzoveg = or(
      like(poziciok.pozicio, minta),
      like(poziciok.szakma, minta),
      like(poziciok.cegnev, minta),
      like(poziciok.telepules, minta),
      like(poziciok.megye, minta),
      like(poziciok.leiras, minta)
    );
    if (szabadSzoveg) feltetelek.push(szabadSzoveg);
  }

  const szakmak = (p.szakma ?? "").split(",").filter(Boolean);
  if (szakmak.length > 0) feltetelek.push(inArray(poziciok.szakma, szakmak));

  const muszakok = (p.muszak ?? "").split(",").filter(Boolean);
  if (muszakok.length > 0) feltetelek.push(inArray(poziciok.muszak, muszakok));

  if (p.megye) feltetelek.push(eq(poziciok.megye, p.megye));

  // A bérszűrő a jelölt küszöbe: a felső ajánlott bért nézzük, mert az a
  // reális felső határ, amiért elmenne.
  const berKuszob = Number(p.ber);
  if (Number.isFinite(berKuszob) && berKuszob > 0) {
    feltetelek.push(sql`${BER_OSZLOP} >= ${berKuszob}`);
  }

  if (p.szallas === "1") feltetelek.push(eq(poziciok.szallas, true));
  if (p.azonnali === "1") feltetelek.push(eq(poziciok.azonnali, true));

  const rendezes = rendezesSorrend(p.rendez);

  /**
   * A szűrt halmaz **mérete** külön kérdés, mint a megjelenített oldal.
   * A darabszám a szűrőpanelen és a lista fejlécében is kell, a lapozó pedig
   * ebből tudja, hány oldal van — az egy oldalnyi sor erre nem elég.
   */
  const [{ darab: talalatDarab }] = await db
    .select({ darab: sql<number>`count(*)` })
    .from(poziciok)
    .where(and(...feltetelek))
    .all();

  const oldalak = Math.max(1, Math.ceil(talalatDarab / OLDAL_MERET));
  // Kézzel átírt vagy elavult `?oldal` érték ne adjon üres listát.
  const oldal = Math.min(oldalak, Math.max(1, Number(p.oldal) || 1));

  const talalatok = await db
    .select()
    .from(poziciok)
    .where(and(...feltetelek))
    .orderBy(rendezes)
    .limit(OLDAL_MERET)
    .offset((oldal - 1) * OLDAL_MERET)
    .all();

  /** Egy oldalszám címe, a jelenlegi szűrőkkel együtt. */
  function oldalUrl(cel: number) {
    const q = new URLSearchParams(
      Object.entries(p).filter(([, v]) => v) as [string, string][]
    );
    if (cel <= 1) q.delete("oldal");
    else q.set("oldal", String(cel));
    const qs = q.toString();
    return qs ? `/munkalehetosegek?${qs}` : "/munkalehetosegek";
  }

  // A szűrő darabszámaihoz és a tölcsérhez a teljes publikus halmaz kell.
  const osszes = await db
    .select()
    .from(poziciok)
    .where(eq(poziciok.publikus, true))
    .all();

  const szakmaDarabok: Record<string, number> = {};
  const megyeDarabok: Record<string, number> = {};
  let legmagasabbBer = 0;
  for (const z of osszes) {
    szakmaDarabok[z.szakma] = (szakmaDarabok[z.szakma] ?? 0) + 1;
    megyeDarabok[z.megye] = (megyeDarabok[z.megye] ?? 0) + 1;
    legmagasabbBer = Math.max(legmagasabbBer, z.berMax ?? z.berMin ?? 0);
  }

  /**
   * A bércsúszka felső vége a ténylegesen kínált legmagasabb bér, 50 ezerre
   * felkerekítve — így a csúszka teljes hossza hasznos, nincs holt sáv.
   * A minimálbérnél kisebb plafon értelmetlen lenne, ezért van alsó korlát.
   */
  const berPlafon = Math.max(
    MINIMALBER + 100_000,
    Math.ceil(legmagasabbBer / 50_000) * 50_000
  );

  return (
    <>
      <PublicHeader />

      <OldalFej
        cimke={t.allasok.oldalfej.cimke}
        cim={t.allasok.oldalfej.cim}
        leiras={t.allasok.oldalfej.leiras}
      />

      <main className="lap-racs mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
        {/* Jelzőszámok — a lista mérete és frissessége egy pillantásra */}
        <dl className="flex flex-wrap gap-3">
          {jelzoszamok(osszes, nyelv, t.allasok.jelzoszamok).map(({ ertek, cimke }) => (
            <div
              key={cimke}
              className="flex items-baseline gap-2 rounded-lg border
                         border-border-default bg-surface-primary px-5 py-3.5"
            >
              <dd className="text-h3 font-semibold tabular-nums text-text-primary">
                {ertek}
              </dd>
              <dt className="text-body-sm text-text-secondary">{cimke}</dt>
            </div>
          ))}
        </dl>

        {/* A modell magyarázata — enélkül a látogató állásportálnak hinné */}
        <Card className="bg-accent-wash">
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <p className="max-w-[76ch] text-body text-text-secondary">
              <strong className="text-text-primary">
                {t.allasok.modell.cim}
              </strong>{" "}
              {t.allasok.modell.leiras}{" "}
              <strong className="text-text-primary">{t.allasok.modell.kiemelt}</strong>{" "}
              {t.allasok.modell.leirasVege}
            </p>
          </div>
        </Card>

        <KeresoMezo
          utvonal="/munkalehetosegek"
          cimke={t.allasok.kereses.cimke}
          placeholder={t.allasok.kereses.placeholder}
          szovegek={t.kozos.kereso}
        />

        <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
          <Szurok
            szakmaDarabok={szakmaDarabok}
            megyeDarabok={megyeDarabok}
            berPlafon={berPlafon}
            talalatok={talalatDarab}
            szovegek={t.allasok.szurok}
            torzsadat={t.torzsadat}
          />

          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <h2 className="text-h3 font-semibold tabular-nums">
                  {tobbes(nyelv, talalatDarab, t.allasok.lista.talalatCim)}
                </h2>
                {talalatDarab !== osszes.length ? (
                  <p className="text-caption text-text-tertiary tabular-nums">
                    {kitolt(t.allasok.lista.szurveSzoveg, { n: osszes.length })}
                  </p>
                ) : (
                  oldalak > 1 && (
                    <p className="text-caption text-text-tertiary tabular-nums">
                      {kitolt(t.allasok.lista.oldalSzoveg, { oldal, oldalak })}
                    </p>
                  )
                )}
              </div>
              <Rendezes szovegek={t.allasok.szurok} />
            </div>

            <AktivSzurok szovegek={t.allasok.szurok} torzsadat={t.torzsadat} />

            {talalatDarab === 0 ? (
              <div
                className="flex flex-col items-center gap-3 rounded-lg border
                           border-dashed border-border-default bg-surface-sunken
                           px-6 py-14 text-center"
              >
                <SearchX className="size-6 text-text-tertiary" aria-hidden />
                <h3 className="text-h3 font-semibold text-text-primary">
                  {t.allasok.lista.ures.cim}
                </h3>
                <p className="max-w-[52ch] text-body-sm text-text-secondary">
                  {t.allasok.lista.ures.leiras}
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                  <ButtonLink href="/munkalehetosegek" variant="secondary">
                    {t.allasok.lista.ures.szurokTorlese}
                  </ButtonLink>
                  <ButtonLink href="/regisztracio?szerep=jelolt">
                    {t.allasok.lista.ures.ertesitsetek}
                  </ButtonLink>
                </div>
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                {talalatok.map((z) => (
                  <li key={z.id}>
                    <Link href={`/munkalehetosegek/${z.id}`} className="block">
                      <Card interactive>
                        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                          <div className="flex min-w-[15rem] flex-1 flex-col gap-3">
                            <div className="flex flex-col gap-1">
                              <p className="text-caption font-medium text-text-tertiary">
                                {z.cegnev}
                              </p>
                              <h3 className="text-h3 font-semibold text-text-primary">
                                {z.pozicio}
                              </h3>
                            </div>

                            <dl className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-text-secondary">
                              <div className="inline-flex items-center gap-1.5">
                                <MapPin className="size-4 shrink-0" aria-hidden />
                                <dt className="sr-only">{t.allasok.lista.helyszinCimke}</dt>
                                <dd>
                                  {z.telepules ? `${z.telepules}, ` : ""}
                                  {z.megye}
                                </dd>
                              </div>
                              {z.muszak && (
                                <div className="inline-flex items-center gap-1.5">
                                  <Clock className="size-4 shrink-0" aria-hidden />
                                  <dt className="sr-only">{t.allasok.lista.beosztasCimke}</dt>
                                  <dd>{muszakCimke(t.torzsadat, z.muszak)}</dd>
                                </div>
                              )}
                            </dl>

                            <div className="flex flex-wrap gap-2">
                              {z.azonnali && (
                                <Badge variant="accent">
                                  <Zap className="mr-1 inline size-3" aria-hidden />
                                  {t.allasok.lista.azonnaliKezdes}
                                </Badge>
                              )}
                              {z.szallas && (
                                <Badge>
                                  <Home className="mr-1 inline size-3" aria-hidden />
                                  {t.allasok.lista.szallas}
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* A bér a döntő adat — külön oszlopban, nagyban */}
                          <div className="flex flex-col items-start gap-2 sm:items-end">
                            <div className="flex flex-col items-start gap-0.5 sm:items-end">
                              <span className="inline-flex items-center gap-1.5 text-caption text-text-tertiary">
                                <Wallet className="size-3.5" aria-hidden />
                                {t.allasok.ber.cimke}
                              </span>
                              <span className="text-body-lg font-semibold text-text-primary tabular-nums">
                                {ber(z, nyelv, t.allasok.ber)}
                              </span>
                              {z.berMin !== null && (
                                <span className="text-caption text-text-tertiary">
                                  {t.allasok.ber.havonta}
                                </span>
                              )}
                            </div>

                            {/*
                              Nem `<a>` és nem `<button>`: az egész kártya már
                              egy link, és linket linkbe tenni érvénytelen —
                              gombot beletenni pedig két, egymást takaró
                              kattintófelületet adna. Ez egy `<span>`, ami a
                              kártya kattintását kapja meg. Így egy tabstop van,
                              és a gomb pontosan azt teszi, amit a kártya.
                            */}
                            <span
                              className="mt-1 inline-flex h-11 items-center justify-center
                                         rounded-md bg-accent-primary px-5 text-body-sm
                                         font-medium text-white transition-colors
                                         duration-150 ease-out"
                            >
                              {t.allasok.lista.jelentkezesGomb}
                            </span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <Lapozo
              oldal={oldal}
              oldalak={oldalak}
              url={oldalUrl}
              szovegek={t.allasok.lapozo}
            />

            {/* A szűrés vége nem a lista vége: itt válik a nézelődés profillá */}
            {talalatDarab > 0 && (
              <div
                className="flex flex-col items-start gap-4 rounded-lg border
                           border-accent-primary/25 bg-accent-soft p-6"
              >
                <h3 className="inline-flex items-center gap-2 text-h3 font-semibold tracking-tight">
                  <BellRing className="size-5 text-accent-primary" aria-hidden />
                  {t.allasok.lista.cta.cim}
                </h3>
                <p className="max-w-[60ch] text-body-sm text-text-secondary">
                  {t.allasok.lista.cta.leiras}
                </p>
                <ButtonLink href="/regisztracio?szerep=jelolt" pill>
                  {t.allasok.lista.cta.gomb}
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            )}

            <p className="inline-flex items-start gap-2 text-caption text-text-tertiary">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              {t.allasok.lista.mintaMegjegyzes}
            </p>
          </section>
        </div>
      </main>

      <PublicFooter />
    </>
  );
}
