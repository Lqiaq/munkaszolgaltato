"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/surfaces";
import { lathatosagValt } from "./actions";

/**
 * Láthatóság-kapcsoló.
 *
 * Nem apróság: a főoldal ígérete („te döntöd el, ki lát") ezen áll vagy bukik.
 * A passzív jelöltnek — aki most is dolgozik — ez adja meg a biztonságérzetet
 * a regisztrációhoz.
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
              {lathato ? "A profilod látható" : "A profilod rejtve van"}
            </h2>
            <p className="mt-1 max-w-[60ch] text-body-sm text-text-secondary">
              {lathato
                ? "A munkáltatók megtalálnak a keresésben, és küldhetnek neked ajánlatot. Az elérhetőséged továbbra is rejtve marad."
                : "Egyetlen keresésben sem jelensz meg, és nem kapsz ajánlatot. A profilod megmarad — bármikor visszakapcsolhatod."}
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
