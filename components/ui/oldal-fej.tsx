import type { ReactNode } from "react";

/**
 * OldalFej — a belépés nélkül elérhető oldalak fejrésze. DESIGN.md 5. szakasz.
 *
 * Miért van rá szükség: a főoldalon kívül minden oldal nyers fehér lappal és
 * egy csupasz címmel indult. Ettől úgy hatott, mintha a termék a főoldalnál
 * véget érne. Ez a sáv köti össze az oldalakat.
 *
 * Három eleme van, és mindhárom szándékos:
 *
 * 1. **Légkörsáv** — mélykékből türkizbe hajló, 9% alatti fedésű derengés,
 *    ami fehérbe olvad. A szöveg mindig a tiszta rész fölött ül, így a 7:1
 *    kontrasztszabály sértetlen.
 * 2. **Jelzővonal** — rövid, mélykék→türkiz vonal a cím alatt. Ez a rendszer
 *    aláírás-részlete: ettől látszik egy családnak a több oldal.
 * 3. **Címke (`overline`)** — opcionális, nagybetűs, rövid. Megmondja, hol
 *    vagy, mielőtt a címet elolvasnád.
 *
 * A sáv nem kattintható és nem hordoz állapotot, ezért **nem** használ
 * akcentusszínt: a kék továbbra is azt jelenti, hogy tenni lehet valamit.
 */
export function OldalFej({
  cimke,
  cim,
  leiras,
  children,
}: {
  /** Rövid, nagybetűs eligazítás a cím fölött. */
  cimke?: string;
  cim: string;
  leiras?: string;
  /** Kiegészítés a cím alá — például egy gomb vagy állapotjelző. */
  children?: ReactNode;
}) {
  return (
    <header className="oldalfej border-b border-border-subtle">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-12 md:px-6 md:py-16">
        {cimke && (
          <p className="text-caption font-semibold uppercase tracking-[0.08em] text-accent-deep">
            {cimke}
          </p>
        )}

        <div className="flex flex-col gap-4">
          <h1 className="max-w-[24ch] text-h1 font-semibold tracking-tight text-text-primary">
            {cim}
          </h1>
          <span className="jelzovonal" aria-hidden />
        </div>

        {leiras && (
          <p className="max-w-[62ch] text-body-lg text-text-secondary">
            {leiras}
          </p>
        )}

        {children}
      </div>
    </header>
  );
}
