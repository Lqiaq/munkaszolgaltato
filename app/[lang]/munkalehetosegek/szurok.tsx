"use client";

import { useSearchParams } from "next/navigation";
import { useNyelv, useNyelviRouter } from "@/lib/i18n/kliens";
import { useEffect, useState, useTransition, type CSSProperties } from "react";
import { SlidersHorizontal, X, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import { MEGYEK, MINIMALBER, MUSZAKOK } from "@/lib/torzsadat";
import type { Szotar } from "@/lib/i18n/szotar/hu";
import { kitolt, szam, tobbes } from "@/lib/i18n/sablon";
import { szakmaCimke, muszakCimke } from "@/lib/i18n/cimkek";

type Szurokeny = Szotar["allasok"]["szurok"];
type Torzsadat = Szotar["torzsadat"];

const UTVONAL = "/munkalehetosegek";

/** A lista címe a megadott paraméterekkel; paraméter nélkül a csupasz útvonal. */
function listaCim(p: URLSearchParams): string {
  const qs = p.toString();
  return qs ? `${UTVONAL}?${qs}` : UTVONAL;
}

/** Többértékű paraméter (`szakma=a,b`) elemei. */
function listaErtek(
  params: { get(kulcs: string): string | null },
  kulcs: string
): string[] {
  return (params.get(kulcs) ?? "").split(",").filter(Boolean);
}

/**
 * A publikus munkalehetőség-oldal szűrőpanelje.
 *
 * Az ügyfél hasonlata a használt autós hirdetés volt: bal oldalt egy nagy,
 * részletes szűrő, jobb oldalt a találatok. A cél nem a sok mező önmagában,
 * hanem hogy **a jelölt is szűrjön** — ez a rendszer kétirányúságának a
 * publikus fele.
 *
 * Az állapot az URL-ben él, nem a komponensben: így a keresés megosztható,
 * könyvjelzőzhető, a szerver rendereli a találatokat, és regisztráció után
 * ugyanez a szűrőállapot lesz a jelölti profil kiindulópontja.
 */
export function Szurok({
  szakmaDarabok,
  megyeDarabok,
  berPlafon,
  talalatok,
  szovegek,
  torzsadat,
}: {
  szakmaDarabok: Record<string, number>;
  megyeDarabok: Record<string, number>;
  /** A legmagasabb kínált bér — ez a csúszka felső vége. */
  berPlafon: number;
  talalatok: number;
  szovegek: Szurokeny;
  torzsadat: Torzsadat;
}) {
  const router = useNyelviRouter();
  const nyelv = useNyelv();
  const params = useSearchParams();
  const [nyitva, setNyitva] = useState(false);
  const [fut, startTransition] = useTransition();

  const ertek = (kulcs: string) => params.get(kulcs) ?? "";
  const bekapcsolt = (kulcs: string) => params.get(kulcs) === "1";

  function frissit(valtozas: Record<string, string | null>) {
    const uj = new URLSearchParams(params.toString());
    // Új szűrő = új találati halmaz. A harmadik oldalon maradva a látogató
    // üres listát kapna, és azt hinné, nincs találat.
    uj.delete("oldal");
    for (const [kulcs, v] of Object.entries(valtozas)) {
      if (v === null || v === "") uj.delete(kulcs);
      else uj.set(kulcs, v);
    }
    startTransition(() => router.replace(listaCim(uj), { scroll: false }));
  }

  /** Igen/nem szűrő (pl. `szallas=1`) be- és kikapcsolása. */
  function kapcsol(kulcs: string) {
    frissit({ [kulcs]: bekapcsolt(kulcs) ? null : "1" });
  }

  /** Többértékű szűrő (szakma, műszak) egy elemének be- és kikapcsolása. */
  function billent(kulcs: string, elem: string) {
    const jelenlegi = listaErtek(params, kulcs);
    const uj = jelenlegi.includes(elem)
      ? jelenlegi.filter((e) => e !== elem)
      : [...jelenlegi, elem];
    frissit({ [kulcs]: uj.join(",") });
  }

  const szakmak = listaErtek(params, "szakma");
  const muszakok = listaErtek(params, "muszak");

  // A rendezés nem szűrő — a törlés gomb számolásából kimarad.
  const aktivSzuroSzam = [...params.keys()].filter((k) => k !== "rendez").length;

  return (
    <div className="flex flex-col gap-3">
      {/* Mobil: a panel be van csukva, hogy a találatok legyenek elöl */}
      <div className="flex items-center justify-between gap-3 lg:hidden">
        <Button
          variant="secondary"
          onClick={() => setNyitva((v) => !v)}
          aria-expanded={nyitva}
          aria-controls="szuropanel"
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          {szovegek.gomb}
          {aktivSzuroSzam > 0 && ` (${aktivSzuroSzam})`}
        </Button>
        <p className="text-body-sm text-text-secondary tabular-nums">
          {tobbes(nyelv, talalatok, szovegek.talalatSzam)}
        </p>
      </div>

      <div
        id="szuropanel"
        className={`${nyitva ? "flex" : "hidden"} szuro-panel flex-col overflow-hidden
                    rounded-lg border border-border-default
                    lg:flex lg:sticky lg:top-6`}
      >
        {/* Fejléc */}
        <div
          className="szuro-panel-fej flex items-center justify-between gap-3
                     border-b border-border-subtle px-5 py-4"
        >
          <h2 className="inline-flex items-center gap-2 text-body font-semibold text-text-primary">
            <SlidersHorizontal className="size-4 text-accent-primary" aria-hidden />
            {szovegek.fejlec}
          </h2>
          {aktivSzuroSzam > 0 && (
            <button
              type="button"
              onClick={() => startTransition(() => router.replace(UTVONAL, { scroll: false }))}
              className="inline-flex h-10 items-center gap-1.5 rounded-md px-2.5
                         text-body-sm font-medium text-text-secondary
                         transition-colors duration-150 ease-out
                         hover:bg-surface-secondary hover:text-text-primary"
            >
              <RotateCcw className="size-4" aria-hidden />
              {szovegek.torles}
            </button>
          )}
        </div>

        {/* Asztali gépen a panel magasabb lehet a képernyőnél — saját görgetés */}
        <div className="flex flex-col divide-y divide-border-subtle lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
          {/* 1. Szakma — a legfontosabb szűrő, ezért van elöl és nyitva */}
          <Blokk cim={szovegek.szakmaCim} szam={szakmak.length}>
            <div
              className="-mx-1 flex max-h-[17rem] flex-col overflow-y-auto px-1"
              role="group"
              aria-label={szovegek.szakmakAriaLabel}
            >
              {Object.entries(szakmaDarabok)
                .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "hu"))
                .map(([szakma, darab]) => (
                  <JeloloSor
                    key={szakma}
                    cimke={szakmaCimke(torzsadat, szakma)}
                    darab={darab}
                    aktiv={szakmak.includes(szakma)}
                    onToggle={() => billent("szakma", szakma)}
                  />
                ))}
            </div>
            {szakmak.length > 0 && (
              <p className="mt-1 text-caption text-text-tertiary">
                {szovegek.szakmaTobbSugo}
              </p>
            )}
          </Blokk>

          {/* 2. Hol */}
          <Blokk cim={szovegek.holCim}>
            <Field id="megye" label={szovegek.megyeCimke}>
              <Select
                id="megye"
                value={ertek("megye")}
                onChange={(e) => frissit({ megye: e.target.value })}
              >
                <option value="">{szovegek.megyeMindegy}</option>
                {MEGYEK.map((m) => (
                  <option key={m} value={m}>
                    {m} ({megyeDarabok[m] ?? 0})
                  </option>
                ))}
              </Select>
            </Field>
            <JeloloSor
              cimke={szovegek.csakSzallasos}
              aktiv={bekapcsolt("szallas")}
              onToggle={() => kapcsol("szallas")}
            />
            <p className="text-caption text-text-secondary">
              {szovegek.szallasSugo}
            </p>
          </Blokk>

          {/* 3. Bér — az ügyfél szerint ez a legerősebb szűrő mindkét oldalon */}
          <Blokk cim={szovegek.berCim}>
            <BerCsuszka
              plafon={berPlafon}
              ertek={ertek("ber")}
              onValtozas={(v) => frissit({ ber: v })}
              nyelv={nyelv}
              szovegek={szovegek.berCsuszka}
            />
          </Blokk>

          {/* 4. Munkarend */}
          <Blokk cim={szovegek.munkarendCim} szam={muszakok.length}>
            <div role="group" aria-label={szovegek.munkarendAriaLabel}>
              {MUSZAKOK.map((m) => (
                <JeloloSor
                  key={m}
                  cimke={muszakCimke(torzsadat, m)}
                  aktiv={muszakok.includes(m)}
                  onToggle={() => billent("muszak", m)}
                />
              ))}
            </div>
          </Blokk>

          {/* 5. Kezdés */}
          <Blokk cim={szovegek.kezdesCim}>
            <JeloloSor
              cimke={szovegek.csakAzonnali}
              aktiv={bekapcsolt("azonnali")}
              onToggle={() => kapcsol("azonnali")}
            />
          </Blokk>
        </div>

        {/* Mobilon a panel alján zárul a kör: ennyi maradt, nézd meg */}
        <div className="border-t border-border-subtle bg-surface-sunken p-4 lg:hidden">
          <Button fullWidth onClick={() => setNyitva(false)}>
            {tobbes(nyelv, talalatok, szovegek.talalatMegnezese)}
          </Button>
        </div>

        {fut && (
          <p className="sr-only" role="status">
            {szovegek.szuresFolyamatban}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * A csúszka alja a minimálbér **tízezerre felkerekítve**.
 *
 * Azért kerekítve, hogy a tízezres lépések kerek összegeken álljanak meg
 * (340 000, 350 000…) és ne a minimálbérhez képest toltan (338 600, 348 600…).
 * A pontosság itt nem vész el: a legalsó állás úgyis azt jelenti, hogy
 * „mindegy", vagyis azt az értéket sosem alkalmazzuk szűrőként.
 */
const CSUSZKA_ALJA = Math.ceil(MINIMALBER / 10_000) * 10_000;

/**
 * Bércsúszka.
 *
 * Az alsó vég a minimálbér, a felső a legmagasabb ténylegesen kínált bér —
 * így a csúszka teljes hossza hasznos, nincs holt sáv a végén.
 *
 * **A legalsó állás azt jelenti: „mindegy".** Ilyenkor a szűrőt egyáltalán nem
 * alkalmazzuk, tehát az sem esik ki, ami nettó összegként a bruttó minimálbér
 * alatt van. Enélkül a legalsó állásban is tűnnének el találatok, amit a
 * használó hibának látna.
 *
 * A húzás közbeni érték helyi állapotban él, és csak elengedéskor kerül az
 * URL-be — különben minden képpontnyi mozdulat új adatbázis-lekérdezés lenne.
 */
function BerCsuszka({
  plafon,
  ertek,
  onValtozas,
  nyelv,
  szovegek,
}: {
  plafon: number;
  ertek: string;
  onValtozas: (ertek: string | null) => void;
  nyelv: ReturnType<typeof useNyelv>;
  szovegek: Szurokeny["berCsuszka"];
}) {
  const [huzott, setHuzott] = useState(() =>
    ertek ? Number(ertek) : CSUSZKA_ALJA
  );

  // Ha kívülről változik (szűrőtörlés, visszalépés), átvesszük.
  useEffect(() => {
    setHuzott(ertek ? Number(ertek) : CSUSZKA_ALJA);
  }, [ertek]);

  const nincsHatar = huzott <= CSUSZKA_ALJA;
  const arany = ((huzott - CSUSZKA_ALJA) / (plafon - CSUSZKA_ALJA)) * 100;

  function rogzit(v: number) {
    onValtozas(v <= CSUSZKA_ALJA ? null : String(v));
  }

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor="ber"
        className="flex flex-col gap-1 text-caption font-medium text-text-primary"
      >
        {szovegek.cimke}
        <span
          className="text-body-lg font-semibold tabular-nums text-accent-primary"
          aria-live="polite"
        >
          {nincsHatar
            ? szovegek.mindegy
            : kitolt(szovegek.ertekSablon, { osszeg: szam(nyelv, huzott) })}
        </span>
      </label>

      <input
        id="ber"
        type="range"
        className="ber-csuszka"
        min={CSUSZKA_ALJA}
        max={plafon}
        step={10000}
        value={huzott}
        style={{ "--kitoltes": `${arany}%` } as CSSProperties}
        aria-valuetext={
          nincsHatar
            ? szovegek.ariaMindegy
            : kitolt(szovegek.ariaErtekSablon, { osszeg: szam(nyelv, huzott) })
        }
        onChange={(e) => setHuzott(Number(e.target.value))}
        onPointerUp={(e) => rogzit(Number(e.currentTarget.value))}
        onKeyUp={(e) => rogzit(Number(e.currentTarget.value))}
        onBlur={(e) => rogzit(Number(e.currentTarget.value))}
      />

      <div className="flex justify-between text-caption text-text-tertiary tabular-nums">
        <span>{szovegek.minimalber}</span>
        <span>{kitolt(szovegek.plafonSablon, { osszeg: szam(nyelv, Math.round(plafon / 1000)) })}</span>
      </div>

      <p className="text-caption text-text-secondary">
        {nincsHatar ? szovegek.sugoMindegy : szovegek.sugoErtek}
      </p>
    </div>
  );
}

/** Egy szűrőcsoport a panelben. */
function Blokk({
  cim,
  szam,
  children,
}: {
  cim: string;
  szam?: number;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 px-5 py-5">
      <h3 className="flex items-center gap-2 text-caption font-semibold uppercase tracking-wide text-text-tertiary">
        {cim}
        {szam ? (
          <span
            className="inline-flex h-5 min-w-5 items-center justify-center
                       rounded-pill bg-accent-soft px-1.5 text-caption
                       font-semibold text-accent-primary tabular-nums"
          >
            {szam}
          </span>
        ) : null}
      </h3>
      {children}
    </section>
  );
}

/**
 * Jelölősor — valódi gomb `aria-pressed`-del, teljes szélességben kattintható.
 * A natív jelölőnégyzet helyett azért, mert így az egész sor 48px-es
 * érintőfelület, a jobb szélen pedig elfér a darabszám.
 */
function JeloloSor({
  cimke,
  darab,
  aktiv,
  onToggle,
}: {
  cimke: string;
  darab?: number;
  aktiv: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={aktiv}
      onClick={onToggle}
      className="group flex min-h-12 w-full items-center gap-3 rounded-md px-2
                 text-left transition-colors duration-150 ease-out
                 hover:bg-surface-secondary"
    >
      <span
        aria-hidden
        className={`inline-flex size-5 shrink-0 items-center justify-center
                    rounded-sm border transition-colors duration-150 ease-out
                    ${
                      aktiv
                        ? "border-accent-primary bg-accent-primary text-white"
                        : "border-border-strong bg-surface-primary"
                    }`}
      >
        {aktiv && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span
        className={`flex-1 text-body-sm ${
          aktiv ? "font-medium text-text-primary" : "text-text-secondary"
        }`}
      >
        {cimke}
      </span>
      {darab !== undefined && (
        <span className="text-caption text-text-tertiary tabular-nums">
          {darab}
        </span>
      )}
    </button>
  );
}

/**
 * Aktív szűrők a találati lista fölött.
 *
 * Külön komponens, mert nem a panelben van a helye: a jelölt mobilon becsukja
 * a szűrőt, és utána is látnia kell, mi van bekapcsolva — és egy koppintással
 * ki tudja venni.
 */
export function AktivSzurok({
  szovegek,
  torzsadat,
}: {
  szovegek: Szurokeny;
  torzsadat: Torzsadat;
}) {
  const router = useNyelviRouter();
  const nyelv = useNyelv();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const cimkek: { kulcs: string; ertek: string | null; szoveg: string }[] = [];

  // Egy szakma vagy műszak levétele a többit meghagyja.
  const szakmak = listaErtek(params, "szakma");
  for (const szakma of szakmak) {
    const maradek = szakmak.filter((s) => s !== szakma).join(",");
    cimkek.push({
      kulcs: "szakma",
      ertek: maradek || null,
      szoveg: szakmaCimke(torzsadat, szakma),
    });
  }
  const muszakok = listaErtek(params, "muszak");
  for (const m of muszakok) {
    const maradek = muszakok.filter((s) => s !== m).join(",");
    cimkek.push({
      kulcs: "muszak",
      ertek: maradek || null,
      szoveg: muszakCimke(torzsadat, m),
    });
  }
  if (params.get("megye"))
    cimkek.push({
      kulcs: "megye",
      ertek: null,
      szoveg: kitolt(szovegek.aktiv.megyeSablon, { megye: params.get("megye")! }),
    });
  if (params.get("ber"))
    cimkek.push({
      kulcs: "ber",
      ertek: null,
      szoveg: kitolt(szovegek.aktiv.berTolSablon, {
        osszeg: szam(nyelv, Number(params.get("ber"))),
      }),
    });
  if (params.get("szallas") === "1")
    cimkek.push({ kulcs: "szallas", ertek: null, szoveg: szovegek.aktiv.vanSzallas });
  if (params.get("azonnali") === "1")
    cimkek.push({
      kulcs: "azonnali",
      ertek: null,
      szoveg: szovegek.aktiv.azonnalKezdheto,
    });
  if (params.get("q"))
    cimkek.push({
      kulcs: "q",
      ertek: null,
      szoveg: kitolt(szovegek.aktiv.kulcsszoSablon, { szoveg: params.get("q")! }),
    });

  if (cimkek.length === 0) return null;

  function levesz(kulcs: string, uj: string | null) {
    const p = new URLSearchParams(params.toString());
    p.delete("oldal");
    if (uj) p.set(kulcs, uj);
    else p.delete(kulcs);
    startTransition(() => router.replace(listaCim(p), { scroll: false }));
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {cimkek.map((c) => (
        <li key={`${c.kulcs}-${c.szoveg}`}>
          <button
            type="button"
            onClick={() => levesz(c.kulcs, c.ertek)}
            className="inline-flex h-10 items-center gap-1.5 rounded-pill border
                       border-accent-primary/25 bg-accent-soft pl-3.5 pr-2.5
                       text-caption font-medium text-accent-primary
                       transition-colors duration-150 ease-out
                       hover:bg-accent-wash"
          >
            {c.szoveg}
            <X className="size-3.5" aria-hidden />
            <span className="sr-only">{szovegek.aktiv.eltavolitas}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Rendezés — nem szűrő, ezért a találatok fölött van a helye. */
export function Rendezes({ szovegek }: { szovegek: Szurokeny }) {
  const router = useNyelviRouter();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  function valt(ertek: string) {
    const p = new URLSearchParams(params.toString());
    // A rendezés átrakja a sorrendet, tehát a mostani oldalszám értelmét veszti.
    p.delete("oldal");
    if (ertek === "friss") p.delete("rendez");
    else p.set("rendez", ertek);
    startTransition(() => router.replace(listaCim(p), { scroll: false }));
  }

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="rendez"
        className="shrink-0 text-caption font-medium text-text-secondary"
      >
        {szovegek.rendezes.cimke}
      </label>
      <select
        id="rendez"
        value={params.get("rendez") ?? "friss"}
        onChange={(e) => valt(e.target.value)}
        className="h-12 rounded-md border border-border-default
                   bg-surface-secondary px-3 text-body-sm text-text-primary
                   transition-colors duration-150 ease-out
                   hover:border-border-strong focus:border-accent-primary
                   focus:outline-none"
      >
        <option value="friss">{szovegek.rendezes.legfrissebb}</option>
        <option value="ber-csokkeno">{szovegek.rendezes.legmagasabbBer}</option>
        <option value="ber-novekvo">{szovegek.rendezes.legalacsonyabbBer}</option>
      </select>
    </div>
  );
}
