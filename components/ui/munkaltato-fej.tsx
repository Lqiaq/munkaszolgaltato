import type { CSSProperties, ReactNode } from "react";

/**
 * A munkáltatói oldalak közös fejrésze.
 *
 * **Miért külön a jelölti `SectionTitle`-től:** a két felület más munkát
 * szolgál. A jelölti oldal böngészésre való, levegős. A munkáltatói oldal
 * **munkaeszköz** — itt valaki átnéz egy listát, dönt, és továbbmegy. Ezért
 * sűrűbb, és minden lap ugyanazzal a három elemmel indul:
 *
 * 1. **overline** — hol vagyok a felületen
 * 2. **cím** — mi ez a lap
 * 3. **egy mondat** — mire jó, ha nem magától értetődő
 *
 * A jobb oldali `jobbra` slot állapotjelvénynek vagy cselekvésnek való.
 */
export function MunkaltatoFej({
  hol,
  cim,
  leiras,
  jobbra,
}: {
  /** Az overline: „Áttekintés", „Pozícióim", „Jelentkezők" */
  hol: string;
  cim: string;
  leiras?: string;
  jobbra?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <p className="text-caption font-semibold uppercase tracking-[0.12em] text-text-tertiary">
          {hol}
        </p>
        <h1 className="text-h1 font-semibold tracking-tight">{cim}</h1>
        {leiras && (
          <p className="max-w-[62ch] text-body-sm text-text-secondary">
            {leiras}
          </p>
        )}
      </div>
      {jobbra}
    </header>
  );
}

/**
 * Mérősor — számok egy vonalon, elválasztó hajszálvonalakkal.
 *
 * **Nem kártyák.** A szám itt nem külön tárgy, hanem a lap állapota egy
 * pillantásra. Kártyákba téve mindegyik egyforma súlyt kapna, és a szem nem
 * tudná, hol kezdje.
 */
export function Merosor({
  tetelek,
}: {
  tetelek: { ertek: string; cimke: string; alcimke: string }[];
}) {
  return (
    <dl
      className={`grid grid-cols-2 gap-y-6 border-y border-border-default py-6
                  ${tetelek.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}
    >
      {tetelek.map(({ ertek, cimke, alcimke }, i) => (
        <div
          key={cimke + alcimke}
          className={`flex flex-col gap-1 ${
            i === 0
              ? "sm:pr-6"
              : "sm:border-l sm:border-border-default sm:px-6"
          }`}
        >
          {/* Keskeny képernyőn kisebb: a dátumérték („2026. 09. 07.") 2rem-en
              két sorba törne egy 171 képpontos cellában. */}
          <dd className="text-[1.375rem] font-semibold leading-none tabular-nums text-text-primary sm:text-[2rem]">
            {ertek}
          </dd>
          <dt className="text-body-sm leading-snug text-text-secondary">
            {cimke}
            <br />
            {alcimke}
          </dt>
        </div>
      ))}
    </dl>
  );
}

/**
 * Illeszkedés-jelző: szám + sáv.
 *
 * **A szám önmagában nem elég.** Egy „74%" pontos, de nem mondja meg, hogy ez
 * sok vagy kevés a lista többi eleméhez képest — a sáv egy pillantás alatt
 * összehasonlíthatóvá teszi a sorokat.
 *
 * A sáv **nem helyettesíti** a számot és az indoklást: a szín önmagában nem
 * hordoz jelentést (WCAG), ezért mindhárom ott van.
 *
 * A `keses` a betöltéskori kinövés sorbeli késleltetése — a mozgás
 * indoklása az `app/globals.css`-ben, a `.illeszkedes-sav` szabálynál.
 */
export function IlleszkedesJelzo({
  pontszam,
  cimke,
  keses = 0,
}: {
  pontszam: number;
  /** „Illeszkedés" — `t.kozos.illeszkedes`. */
  cimke: string;
  /** Hányadik sor a listában — ebből lesz a lépcsőzés. */
  keses?: number;
}) {
  return (
    <div className="flex w-full flex-col items-start gap-1.5 sm:w-28 sm:items-end">
      <span className="text-caption text-text-tertiary">{cimke}</span>
      <span className="text-h2 font-semibold leading-none tabular-nums text-accent-primary">
        {pontszam}%
      </span>
      <Sav ertek={pontszam} keses={keses} />
    </div>
  );
}

/**
 * A sáv maga. Teljes szélességű pálya, benne a kitöltés `scaleX`-szel —
 * így a mozgás a GPU-n fut, és nem tördeli újra az elrendezést.
 */
export function Sav({
  ertek,
  keses = 0,
  szin = "bg-accent-primary",
}: {
  /** 0–100 */
  ertek: number;
  keses?: number;
  szin?: string;
}) {
  return (
    <span
      aria-hidden
      className="block h-1 w-full overflow-hidden rounded-pill bg-surface-secondary"
    >
      <span
        className={`illeszkedes-sav block h-full w-full rounded-pill ${szin}`}
        style={
          {
            "--ertek": Math.max(0.02, ertek / 100),
            "--keses": `${keses * 45}ms`,
          } as CSSProperties
        }
      />
    </span>
  );
}

/**
 * Illeszkedés-megoszlás.
 *
 * Három sáv, mindegyiknél a darabszám és egy vonal. **Egyetlen színnel** —
 * a többszínű változat (kék/türkiz/szürke pontrács) kikerült: a színkód itt
 * nem adott hozzá információt, csak zajt. A sorrend maga hordozza a
 * jelentést, felülről lefelé csökkenő illeszkedéssel.
 *
 * A vonal hossza a **legnépesebb sávhoz** viszonyul, nem a 100%-hoz: így a
 * legkisebb érték is látszik.
 */
export function Megoszlas({
  sorok,
}: {
  sorok: { cimke: string; darab: number }[];
}) {
  const legtobb = Math.max(1, ...sorok.map((s) => s.darab));

  return (
    <dl className="flex flex-col gap-5">
      {sorok.map(({ cimke, darab }, i) => (
        <div key={cimke} className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-body-sm text-text-secondary">{cimke}</dt>
            <dd className="text-h3 font-semibold leading-none tabular-nums text-text-primary">
              {darab}
            </dd>
          </div>
          <Sav ertek={(darab / legtobb) * 100} keses={i} />
        </div>
      ))}
    </dl>
  );
}
