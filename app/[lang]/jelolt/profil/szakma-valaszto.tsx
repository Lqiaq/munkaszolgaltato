"use client";

import { useState } from "react";
import { FilterChip } from "@/components/ui/filter-chip";
import { SZAKMAK } from "@/lib/torzsadat";
import { szakmaCimke } from "@/lib/i18n/cimkek";
import { tobbes } from "@/lib/i18n/sablon";
import { useNyelv } from "@/lib/i18n/kliens";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * „Milyen munka érdekel?" — a jelölti oldali szűrő magja.
 *
 * Szándékosan több választható, és **nem ugyanaz, mint a szakmája**: aki ma
 * betanított munkás, lehet, hogy targoncásnak menne. Az ajánlások ebből
 * dolgoznak, nem abból, amit most csinál.
 *
 * Chip-ek és nem legördülő lista: mobilon egy 20 elemű többszörös select
 * használhatatlan, a chipek viszont hüvelykujjal is kezelhetők.
 */
export function SzakmaValaszto({
  kezdo,
  szovegek,
  torzsadat,
}: {
  kezdo: string[];
  szovegek: Szotar["jelolt"]["profil"]["szakmaValaszto"];
  torzsadat: Szotar["torzsadat"];
}) {
  const [valasztott, setValasztott] = useState<string[]>(kezdo);
  const nyelv = useNyelv();

  function valt(szakma: string) {
    setValasztott((elozo) =>
      elozo.includes(szakma)
        ? elozo.filter((s) => s !== szakma)
        : [...elozo, szakma]
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Egyetlen mezőben megy át, vesszővel elválasztva */}
      <input
        type="hidden"
        name="erdeklodesiSzakmak"
        value={valasztott.join(",")}
      />

      <div className="flex flex-wrap gap-2">
        {SZAKMAK.map((sz) => (
          <FilterChip
            key={sz}
            cimke={szakmaCimke(torzsadat, sz)}
            aktiv={valasztott.includes(sz)}
            onToggle={() => valt(sz)}
          />
        ))}
      </div>

      <p
        className="text-caption text-text-secondary"
        role="status"
        aria-live="polite"
      >
        {valasztott.length === 0
          ? szovegek.uresAllapot
          : tobbes(nyelv, valasztott.length, szovegek.darabszam)}
      </p>
    </div>
  );
}
