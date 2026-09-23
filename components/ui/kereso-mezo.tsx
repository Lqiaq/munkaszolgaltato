"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNyelviRouter } from "@/lib/i18n/kliens";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * Szabad szöveges kereső — mindkét irányban ugyanaz a minta.
 *
 * A strukturált szűrők mellé kell, mert a fejekben sokszor egy szó van
 * („targoncás", „AWI", „Tatabánya"), nem szűrőbeállítás. Az érték az URL-ben
 * él, a gépelést pedig késleltetjük, hogy ne kérdezzük az adatbázist minden
 * leütésnél.
 *
 * **A gomb nem fölösleges a késleltetés mellett sem.** A keresés magától is
 * lefut, de aki beírt valamit, az egy gombot keres — enélkül nem tudja, hogy
 * történik-e egyáltalán valami. A gomb csak annyit tesz, hogy nem várja meg a
 * 350 ezredmásodpercet: azonnal elindítja ugyanazt.
 */
export function KeresoMezo({
  utvonal,
  cimke,
  placeholder,
  szovegek,
}: {
  utvonal: string;
  cimke: string;
  placeholder: string;
  /** A törlés, a folyamatjelzés és a gomb szövege — `t.kozos.kereso`. */
  szovegek: Szotar["kozos"]["kereso"];
}) {
  const router = useNyelviRouter();
  const params = useSearchParams();
  const urlErtek = params.get("q") ?? "";
  const [ertek, setErtek] = useState(urlErtek);
  // Egyedi id: két kereső egy oldalon se ütközzön a címkéjével.
  const mezoId = useId();
  const [fut, startTransition] = useTransition();
  const elsoRenderE = useRef(true);

  // Az URL-ből érkező változást (pl. szűrőtörlés) átvesszük.
  useEffect(() => setErtek(urlErtek), [urlErtek]);

  /** A tényleges navigálás. A késleltetés és a gomb is ezt hívja. */
  function keres() {
    if (ertek === urlErtek) return;
    const uj = new URLSearchParams(params.toString());
    // Új keresés = új találati halmaz, tehát az első oldalról indulunk.
    uj.delete("oldal");
    const q = ertek.trim();
    if (q) uj.set("q", q);
    else uj.delete("q");
    const qs = uj.toString();
    startTransition(() =>
      router.replace(qs ? `${utvonal}?${qs}` : utvonal, { scroll: false })
    );
  }

  useEffect(() => {
    if (elsoRenderE.current) {
      elsoRenderE.current = false;
      return;
    }
    const ido = setTimeout(keres, 350);
    return () => clearTimeout(ido);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ertek]);

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        keres();
      }}
      role="search"
    >
      <div className="relative flex-1">
        <label htmlFor={mezoId} className="sr-only">
          {cimke}
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-text-tertiary"
          aria-hidden
        />
        <input
          id={mezoId}
          type="search"
          value={ertek}
          onChange={(e) => setErtek(e.target.value)}
          placeholder={placeholder}
          className="kereso-mezo h-14 w-full rounded-md border border-border-default
                     pl-12 pr-12 text-body text-text-primary
                     placeholder:text-text-tertiary transition-colors duration-150
                     ease-out hover:border-border-strong
                     focus:border-accent-primary focus:outline-none
                     [&::-webkit-search-cancel-button]:hidden"
        />
        {ertek && (
          <button
            type="button"
            onClick={() => setErtek("")}
            aria-label={szovegek.torles}
            className="absolute right-2 top-1/2 inline-flex size-10 -translate-y-1/2
                       items-center justify-center rounded-md text-text-secondary
                       transition-colors duration-150 ease-out
                       hover:bg-surface-primary hover:text-text-primary"
          >
            <X className="size-4" aria-hidden />
          </button>
        )}
        {fut && (
          <span className="sr-only" role="status">
            {szovegek.folyamatban}
          </span>
        )}
      </div>

      <Button type="submit" size="lg" className="h-14 sm:w-36">
        {szovegek.gomb}
      </Button>
    </form>
  );
}
