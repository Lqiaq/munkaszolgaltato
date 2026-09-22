"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/surfaces";
import { lathatosagValt } from "./actions";

/**
 * Láthatóság-kapcsoló.
 *
 * **Csak a munkáltatói jelöltkeresésre vonatkozik**, nem a jelentkezésre. A
 * fő út — böngészés, szűrés, jelentkezés — kikapcsolva is ugyanúgy működik;
 * ez azt dönti el, hogy a munkáltató magától rád találhat-e.
 *
 * Annak a jelöltnek fontos, aki most is dolgozik: enélkül nem mer regisztrálni.
 */
export function LathatosagKapcsolo({ kezdo }: { kezdo: boolean }) {
  const [lathato, setLathato] = useState(kezdo);
  const [fut, startTransition] = useTransition();

  function valt() {
    const uj = !lathato;
    setLathato(uj); // azonnali visszajelzés, a szerver utána zárkózik fel
    startTransition(() => lathatosagValt(uj));
  }

  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          {lathato ? (
            <Eye className="mt-0.5 size-5 shrink-0 text-status-success" aria-hidden />
          ) : (
            <EyeOff className="mt-0.5 size-5 shrink-0 text-text-tertiary" aria-hidden />
          )}
          <div>
            <h2 className="text-h3 font-semibold">
              {lathato
                ? "Szerepelsz a jelöltkeresésben"
                : "Nem szerepelsz a jelöltkeresésben"}
            </h2>
            <p className="mt-1 max-w-[60ch] text-body-sm text-text-secondary">
              {lathato
                ? "A munkáltatók a jelöltek között keresve is rád találhatnak, és megszólíthatnak. Az elérhetőséged ilyenkor sem látszik."
                : "A munkáltatók keresésében nem jelensz meg. Böngészni és jelentkezni ettől függetlenül ugyanúgy tudsz."}
            </p>
          </div>
        </div>

        {/* Valódi kapcsoló: <button role="switch">, nem díszített checkbox */}
        <button
          type="button"
          role="switch"
          aria-checked={lathato}
          onClick={valt}
          disabled={fut}
          className={`relative inline-flex h-12 w-[76px] shrink-0 items-center rounded-pill
                      border px-1 transition-colors duration-150 ease-out
                      disabled:opacity-60 ${
                        lathato
                          ? "border-accent-primary bg-accent-primary"
                          : "border-border-default bg-surface-secondary"
                      }`}
        >
          <span className="sr-only">
            {lathato ? "Profil elrejtése" : "Profil láthatóvá tétele"}
          </span>
          <span
            aria-hidden
            className={`size-9 rounded-pill bg-surface-primary shadow-sm
                        transition-transform duration-150 ease-out ${
                          lathato ? "translate-x-[28px]" : "translate-x-0"
                        }`}
          />
        </button>
      </div>
    </Card>
  );
}
