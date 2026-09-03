import type { Metadata } from "next";
import Link from "next/link";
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
import { AktivSzurok, Rendezes, Szurok } from "./szurok";

export const metadata: Metadata = {
  title: "Munkalehetőségek — Munkaerőpiac",
  description:
    "Szűrj szakmára, megyére, bérre és beosztásra. Ha elkészíted a profilod, a hozzád illő munkákat magunktól kiajánljuk.",
};

type Params = Promise<Record<string, string | undefined>>;

/** „450000" → „450 000 Ft" */
function ber(z: { berMin: number | null; berMax: number | null }) {
  if (z.berMin === null) return "Megegyezés szerint";
  const also = z.berMin.toLocaleString("hu-HU");
  if (z.berMax === null || z.berMax === z.berMin) return `${also} Ft`;
  return `${also} – ${z.berMax.toLocaleString("hu-HU")} Ft`;
}

export default async function MunkalehetosegekOldal({
  searchParams,
}: {
  searchParams: Params;
}) {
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
    feltetelek.push(
      sql`COALESCE(${poziciok.berMax}, ${poziciok.berMin}) >= ${berKuszob}`
    );
  }

  if (p.szallas === "1") feltetelek.push(eq(poziciok.szallas, true));
  if (p.azonnali === "1") feltetelek.push(eq(poziciok.azonnali, true));

  const berOszlop = sql`COALESCE(${poziciok.berMax}, ${poziciok.berMin})`;
  const rendezes =
    p.rendez === "ber-csokkeno"
      ? desc(berOszlop)
      : p.rendez === "ber-novekvo"
        ? asc(berOszlop)
        : desc(poziciok.createdAt);

  const talalatok = await db
    .select()
    .from(poziciok)
    .where(and(...feltetelek))
    .orderBy(rendezes)
    .limit(60)
    .all();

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
        cimke="Ajánlatok"
        cim="Munkalehetőségek"
        leiras="Állítsd be, mit keresel — szakma, megye, bér, beosztás. Ugyanezekből a feltételekből lesz a profilod, és onnantól a hozzád illő munkákat magunktól kiajánljuk."
      />

      <main className="lap-racs mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-4 py-10 md:px-6 md:py-14">

        {/* A modell magyarázata — enélkül a látogató állásportálnak hinné */}
        <Card className="bg-accent-wash">
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <p className="max-w-[76ch] text-body text-text-secondary">
              <strong className="text-text-primary">
                Itt nem kell egyesével pályázni.
              </strong>{" "}
              Szűrj nyugodtan, nézz körül — de a lényeg utána jön: ha elmented a
              feltételeidet egy profilban, a hozzád illő munkákat{" "}
              <strong className="text-text-primary">kiajánljuk neked</strong>, és
              a munkáltatók is rád találnak, ha illesz a keresésükbe.
            </p>
          </div>
        </Card>

        <KeresoMezo
          utvonal="/munkalehetosegek"
          cimke="Keresés munkakörre, cégre, településre"
          placeholder="Keress rá: targoncás, hegesztő, Debrecen…"
        />

        <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
          <Szurok
            szakmaDarabok={szakmaDarabok}
            megyeDarabok={megyeDarabok}
            berPlafon={berPlafon}
            talalatok={talalatok.length}
          />

          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <h2 className="text-h3 font-semibold tabular-nums">
                  {talalatok.length} találat
                </h2>
                {talalatok.length !== osszes.length && (
                  <p className="text-caption text-text-tertiary tabular-nums">
                    {osszes.length} lehetőségből szűrve
                  </p>
                )}
              </div>
              <Rendezes />
            </div>

            <AktivSzurok />

            {talalatok.length === 0 ? (
              <div
                className="flex flex-col items-center gap-3 rounded-lg border
                           border-dashed border-border-default bg-surface-sunken
                           px-6 py-14 text-center"
              >
                <SearchX className="size-6 text-text-tertiary" aria-hidden />
                <h3 className="text-h3 font-semibold text-text-primary">
                  Erre most nincs találat
                </h3>
                <p className="max-w-[52ch] text-body-sm text-text-secondary">
                  Próbálj tágítani: vegyél fel több szakmát, engedd el a megyét,
                  vagy vállalj szállásos munkát. Ha inkább megvárnád a jót —
                  mentsd el a feltételeidet, és szólunk, amint érkezik ilyen.
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                  <ButtonLink href="/munkalehetosegek" variant="secondary">
                    Szűrők törlése
                  </ButtonLink>
                  <ButtonLink href="/regisztracio?szerep=jelolt">
                    Szóljatok, ha jön ilyen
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
                                <dt className="sr-only">Helyszín</dt>
                                <dd>
                                  {z.telepules ? `${z.telepules}, ` : ""}
                                  {z.megye}
                                </dd>
                              </div>
                              {z.muszak && (
                                <div className="inline-flex items-center gap-1.5">
                                  <Clock className="size-4 shrink-0" aria-hidden />
                                  <dt className="sr-only">Beosztás</dt>
                                  <dd>{z.muszak}</dd>
                                </div>
                              )}
                            </dl>

                            <div className="flex flex-wrap gap-2">
                              {z.azonnali && (
                                <Badge variant="accent">
                                  <Zap className="mr-1 inline size-3" aria-hidden />
                                  Azonnali kezdés
                                </Badge>
                              )}
                              {z.szallas && (
                                <Badge>
                                  <Home className="mr-1 inline size-3" aria-hidden />
                                  Szállás
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* A bér a döntő adat — külön oszlopban, nagyban */}
                          <div className="flex flex-col items-start gap-0.5 sm:items-end">
                            <span className="inline-flex items-center gap-1.5 text-caption text-text-tertiary">
                              <Wallet className="size-3.5" aria-hidden />
                              Bér
                            </span>
                            <span className="text-body-lg font-semibold text-text-primary tabular-nums">
                              {ber(z)}
                            </span>
                            {z.berMin !== null && (
                              <span className="text-caption text-text-tertiary">
                                Ft / hó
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

            {/* A szűrés vége nem a lista vége: itt válik a nézelődés profillá */}
            {talalatok.length > 0 && (
              <div
                className="flex flex-col items-start gap-4 rounded-lg border
                           border-accent-primary/25 bg-accent-soft p-6"
              >
                <h3 className="inline-flex items-center gap-2 text-h3 font-semibold tracking-tight">
                  <BellRing className="size-5 text-accent-primary" aria-hidden />
                  Mentsük el ezt a szűrőt?
                </h3>
                <p className="max-w-[60ch] text-body-sm text-text-secondary">
                  Ha regisztrálsz, ezek a feltételek a profilodba kerülnek.
                  Onnantól nem neked kell visszajárnod: szólunk, ha érkezik
                  ilyen munka, és a munkáltatók is megtalálnak.
                </p>
                <ButtonLink href="/regisztracio?szerep=jelolt" pill>
                  Profilt készítek
                  <MoveRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            )}

            <p className="inline-flex items-start gap-2 text-caption text-text-tertiary">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              A fenti pozíciók minták, amiket a rendszer bemutatásához
              készítettünk — nem valódi álláshirdetések.
            </p>
          </section>
        </div>
      </main>

      <PublicFooter />
    </>
  );
}
