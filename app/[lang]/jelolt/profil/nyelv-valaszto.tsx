"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import {
  NYELVEK,
  NYELVSZINTEK,
  nyelvekOsszefuz,
  type Nyelvtudas,
  type NyelvszintKod,
} from "@/lib/nyelvtudas";
import { nyelvCimke } from "@/lib/i18n/cimkek";
import { kitolt, tobbes } from "@/lib/i18n/sablon";
import { useNyelv } from "@/lib/i18n/kliens";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * Nyelvtudás-választó.
 *
 * Két lépés, mert a kettő két különböző kérdés: **melyik nyelv**, és **milyen
 * szinten**. Előbb kiválasztod a nyelvet egy legördülőből, utána a megjelenő
 * soron bejelölöd a szintet.
 *
 * Miért legördülő a nyelv, ha a szakmáknál chipek vannak: tizennyolc nyelvből
 * a legtöbb ember egyet-kettőt tud, tehát a chipsor itt túlnyomórészt üres
 * választásokkal töltené a képernyőt. A szakmáknál fordítva van — ott a
 * böngészés maga a lényeg.
 *
 * A szint valódi rádiógomb-csoport `fieldset`/`legend`-del: egy nyelvhez
 * egyetlen szint tartozik, és így billentyűzettel is nyílbillentyűkkel lehet
 * váltani. A rádió maga `sr-only`, a látható elem a `<span>` — de a fókusz és
 * a kijelölés az igazi vezérlőn van.
 */
export function NyelvValaszto({
  kezdo,
  szovegek,
  torzsadat,
}: {
  kezdo: Nyelvtudas[];
  szovegek: Szotar["jelolt"]["profil"]["nyelvValaszto"];
  torzsadat: Szotar["torzsadat"];
}) {
  const [tudas, setTudas] = useState<Nyelvtudas[]>(kezdo);
  const nyelvUi = useNyelv();

  const szabadNyelvek = NYELVEK.filter(
    (n) => !tudas.some((t) => t.nyelv === n)
  );

  function hozzaad(nyelv: string) {
    if (!nyelv) return;
    // Új nyelv alapból középszinten áll — ez a leggyakoribb válasz, és így
    // egy kattintással kész, ha stimmel.
    setTudas((elozo) => [...elozo, { nyelv, szint: "kozep" }]);
  }

  function szintet(nyelv: string, szint: NyelvszintKod) {
    setTudas((elozo) =>
      elozo.map((t) => (t.nyelv === nyelv ? { ...t, szint } : t))
    );
  }

  function torol(nyelv: string) {
    setTudas((elozo) => elozo.filter((t) => t.nyelv !== nyelv));
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Egyetlen mezőben megy át: `Német:kozep,Angol:alap` */}
      <input type="hidden" name="nyelvek" value={nyelvekOsszefuz(tudas) ?? ""} />

      {tudas.length > 0 && (
        <ul className="flex flex-col gap-3">
          {tudas.map(({ nyelv, szint }) => (
            <li
              key={nyelv}
              className="rounded-lg border border-border-default bg-surface-primary p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-body font-semibold">
                  {nyelvCimke(torzsadat, nyelv)}
                </p>
                <button
                  type="button"
                  onClick={() => torol(nyelv)}
                  className="-mr-2 -mt-2 inline-flex size-11 items-center justify-center
                             rounded-md text-text-tertiary transition-colors
                             duration-150 ease-out hover:bg-surface-secondary
                             hover:text-text-primary"
                >
                  <X className="size-4" aria-hidden />
                  <span className="sr-only">
                    {kitolt(szovegek.eltavolitasSrOnly, {
                      nyelv: nyelvCimke(torzsadat, nyelv),
                    })}
                  </span>
                </button>
              </div>

              <fieldset className="mt-3">
                <legend className="sr-only">
                  {kitolt(szovegek.szintLegend, {
                    nyelv: nyelvCimke(torzsadat, nyelv),
                  })}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {NYELVSZINTEK.map((sz) => {
                    const ez = sz.kod === szint;
                    return (
                      <label
                        key={sz.kod}
                        className={`inline-flex min-h-12 cursor-pointer items-center rounded-pill
                                    border px-4 text-body-sm font-medium
                                    transition-colors duration-150 ease-out
                                    focus-within:outline focus-within:outline-2
                                    focus-within:outline-offset-2
                                    focus-within:outline-accent-primary ${
                                      ez
                                        ? "border-accent-primary bg-accent-soft text-accent-primary"
                                        : "border-border-default bg-surface-secondary text-text-secondary hover:border-border-strong"
                                    }`}
                      >
                        <input
                          type="radio"
                          name={`nyelvszint-${nyelv}`}
                          value={sz.kod}
                          checked={ez}
                          onChange={() => szintet(nyelv, sz.kod)}
                          className="sr-only"
                        />
                        {torzsadat.nyelvszintek[sz.kod]?.cimke ?? sz.kod}
                      </label>
                    );
                  })}
                </div>
                <p className="mt-2 text-caption text-text-tertiary">
                  {torzsadat.nyelvszintek[szint]?.leiras}
                </p>
              </fieldset>
            </li>
          ))}
        </ul>
      )}

      {szabadNyelvek.length > 0 && (
        <div className="flex flex-col gap-2">
          <label
            htmlFor="nyelv-hozzaadas"
            className="inline-flex items-center gap-2 text-caption font-medium text-text-primary"
          >
            <Plus className="size-4 text-accent-primary" aria-hidden />
            {szovegek.hozzaadasCimke}
          </label>
          {/* Vezérelt, üresre visszaálló select: kiválasztás után újra
              „Válassz nyelvet…" áll benne, hogy a következőt is fel lehessen
              venni ugyanabból a mezőből. */}
          <select
            id="nyelv-hozzaadas"
            value=""
            onChange={(e) => hozzaad(e.target.value)}
            className="h-12 w-full max-w-[320px] rounded-md border border-border-default
                       bg-surface-secondary px-4 text-text-primary
                       transition-colors duration-150 ease-out
                       hover:border-border-strong focus:border-accent-primary
                       focus:outline-none"
          >
            <option value="">{szovegek.valasztasPlaceholder}</option>
            {szabadNyelvek.map((n) => (
              <option key={n} value={n}>
                {nyelvCimke(torzsadat, n)}
              </option>
            ))}
          </select>
        </div>
      )}

      <p
        className="text-caption text-text-secondary"
        role="status"
        aria-live="polite"
      >
        {tudas.length === 0
          ? szovegek.uresAllapot
          : tobbes(nyelvUi, tudas.length, szovegek.darabszam)}
      </p>
    </div>
  );
}
