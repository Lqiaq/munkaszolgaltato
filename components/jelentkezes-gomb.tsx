"use client";

import { useActionState } from "react";
import { CheckCircle2, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { jelentkezem } from "@/app/jelentkezes/actions";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * Jelentkezés gomb — a termék fő cselekvése.
 *
 * A jelölt bárhova jelentkezhet, függetlenül attól, mit írt a profiljába. A
 * profil nem kapuőr: abból készül a munkáltató oldalán a **rangsor**.
 *
 * Ha már jelentkezett, a gomb helyén visszajelzés áll — kétszer jelentkezni
 * nem lehet, és ezt nem hibaüzenettel közöljük, hanem azzal, hogy nincs ott a
 * gomb.
 */
export function JelentkezesGomb({
  pozicioId,
  marJelentkezett,
  szovegek,
}: {
  pozicioId: string;
  marJelentkezett: boolean;
  szovegek: Szotar["allasok"]["jelentkezesGomb"];
}) {
  const [allapot, akcio, folyamatban] = useActionState(jelentkezem, undefined);
  const kesz = marJelentkezett || allapot?.ok;

  if (kesz) {
    return (
      <div className="flex flex-col gap-2">
        <p
          role="status"
          className="inline-flex items-center gap-2 rounded-md border
                     border-status-success/30 bg-surface-primary px-4 py-3
                     text-body font-medium text-status-success"
        >
          <CheckCircle2 className="size-5 shrink-0" aria-hidden />
          {szovegek.mar.cim}
        </p>
        <p className="text-caption text-text-tertiary">
          {szovegek.mar.leiras}
        </p>
      </div>
    );
  }

  return (
    <form action={akcio} className="flex flex-col gap-2">
      <input type="hidden" name="pozicioId" value={pozicioId} />
      <Button type="submit" size="lg" pill loading={folyamatban}>
        {szovegek.gomb}
        <MoveRight className="size-4" aria-hidden />
      </Button>
      {allapot?.hiba && (
        <p role="alert" className="text-body-sm text-status-error">
          {allapot.hiba}
        </p>
      )}
    </form>
  );
}
