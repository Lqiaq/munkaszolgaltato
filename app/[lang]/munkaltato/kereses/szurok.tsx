"use client";

import { useSearchParams } from "next/navigation";
import { useNyelviRouter, useNyelv } from "@/lib/i18n/kliens";
import { useState, useTransition } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { FilterChip } from "@/components/ui/filter-chip";
import { MEGYEK, SZAKMAK } from "@/lib/torzsadat";
import { szakmaCimke } from "@/lib/i18n/cimkek";
import { tobbes } from "@/lib/i18n/sablon";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * A keresés szűrőpanelje.
 *
 * Az állapot az URL-ben él, nem a komponensben — így a keresés megosztható,
 * könyvjelzőzhető, és a szerver rendereli a találatokat. Ez az Ü3-ban
 * mentett keresésként is újrahasznosítható lesz.
 */
export function Szurok({
  talalatok,
  szovegek,
  torzsadat,
}: {
  talalatok: number;
  szovegek: Szotar["munkaltato"]["kereses"]["szurok"];
  torzsadat: Szotar["torzsadat"];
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
    for (const [kulcs, v] of Object.entries(valtozas)) {
      if (v === null || v === "") uj.delete(kulcs);
      else uj.set(kulcs, v);
    }
    startTransition(() => router.replace(`/munkaltato/kereses?${uj}`, { scroll: false }));
  }

  const aktivSzuroSzam = [...params.keys()].length;

  return (
    <div className="flex flex-col gap-4">
      {/* Mobil: a szűrőpanel összecsukható, hogy a találatok látszódjanak */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <Button
          variant="secondary"
          onClick={() => setNyitva((v) => !v)}
          aria-expanded={nyitva}
          aria-controls="szuropanel"
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          {szovegek.szuroGomb}
          {aktivSzuroSzam > 0 && ` (${aktivSzuroSzam})`}
        </Button>
        <p className="text-body-sm text-text-secondary tabular-nums">
          {tobbes(nyelv, talalatok, szovegek.talalat)}
        </p>
      </div>

      <div
        id="szuropanel"
        className={`${nyitva ? "flex" : "hidden"} flex-col gap-5 rounded-lg
                    border border-border-default bg-surface-primary p-5 md:flex`}
      >
        <div className="hidden items-center justify-between md:flex">
          <h2 className="text-h3 font-semibold">{szovegek.cim}</h2>
          {aktivSzuroSzam > 0 && (
            <button
              type="button"
              onClick={() => startTransition(() => router.replace("/munkaltato/kereses", { scroll: false }))}
              className="inline-flex h-10 items-center gap-1.5 rounded-md px-3
                         text-body-sm font-medium text-text-secondary
                         transition-colors duration-150 ease-out
                         hover:bg-surface-secondary"
            >
              <X className="size-4" aria-hidden />
              {szovegek.torles}
            </button>
          )}
        </div>

        <Field id="szakma" label={szovegek.szakmaCimke}>
          <Select
            id="szakma"
            value={ertek("szakma")}
            onChange={(e) => frissit({ szakma: e.target.value })}
          >
            <option value="">{szovegek.mindegy}</option>
            {SZAKMAK.map((sz) => (
              <option key={sz} value={sz}>
                {szakmaCimke(torzsadat, sz)}
              </option>
            ))}
          </Select>
        </Field>

        <Field id="megye" label={szovegek.megyeCimke}>
          <Select
            id="megye"
            value={ertek("megye")}
            onChange={(e) => frissit({ megye: e.target.value })}
          >
            <option value="">{szovegek.mindegy}</option>
            {MEGYEK.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Select>
        </Field>

        {/* A bérszűrő az ügyfél ötlete: a munkáltató megadja, mennyit tud
            fizetni, és csak azok jönnek be, akik ennyiért elvállalnák. */}
        <Field id="ber" label={szovegek.berCimke} hint={szovegek.berSugo}>
          <Input
            id="ber"
            type="number"
            min={0}
            step={10000}
            inputMode="numeric"
            defaultValue={ertek("ber")}
            onBlur={(e) => frissit({ ber: e.target.value })}
          />
        </Field>

        <Field id="tavolsag" label={szovegek.tavolsagCimke} hint={szovegek.tavolsagSugo}>
          <Input
            id="tavolsag"
            type="number"
            min={0}
            max={300}
            inputMode="numeric"
            defaultValue={ertek("tavolsag")}
            onBlur={(e) => frissit({ tavolsag: e.target.value })}
          />
        </Field>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-caption font-medium text-text-primary">
            {szovegek.tovabbiFeltetelek}
          </legend>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              cimke={szovegek.vallalSzallast}
              aktiv={bekapcsolt("szallas")}
              onToggle={() =>
                frissit({ szallas: bekapcsolt("szallas") ? null : "1" })
              }
            />
            <FilterChip
              cimke={szovegek.vallalMuszakot}
              aktiv={bekapcsolt("muszak")}
              onToggle={() =>
                frissit({ muszak: bekapcsolt("muszak") ? null : "1" })
              }
            />
            <FilterChip
              cimke={szovegek.azonnalKezdene}
              aktiv={bekapcsolt("azonnal")}
              onToggle={() =>
                frissit({ azonnal: bekapcsolt("azonnal") ? null : "1" })
              }
            />
          </div>
        </fieldset>

        {fut && (
          <p className="text-caption text-text-tertiary" role="status">
            {szovegek.keresesFolyamatban}
          </p>
        )}
      </div>
    </div>
  );
}
