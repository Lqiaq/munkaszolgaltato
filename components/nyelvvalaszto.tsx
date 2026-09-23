"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  NYELVEK,
  NYELV_NEV,
  NYELV_ROVID,
  nyelvNelkul,
  utvonal,
  type Nyelv,
} from "@/lib/i18n/beallitas";
import { useNyelv } from "@/lib/i18n/kliens";
import { NYELV_SUTI } from "@/lib/suti";

/**
 * A választott nyelv elmentése egy évre. A middleware ebből tudja, hogy a
 * látogató kifejezetten ezt kérte — a böngésző nyelvénél erősebb.
 */
function nyelvetMent(ny: Nyelv) {
  const biztonsagos = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${NYELV_SUTI}=${ny}; path=/; max-age=31536000; samesite=lax${biztonsagos}`;
}

/**
 * Nyelvválasztó.
 *
 * ## Mit visz át
 *
 * Ugyanarra az oldalra visz a másik nyelven, a keresési paraméterekkel
 * együtt — egy beállított szűrés ne vesszen el a nyelvváltással.
 *
 * ## Miért a saját nyelvén írja ki a nyelvet
 *
 * „Українська", nem „Ukrán". Aki nem érti az oldal mostani nyelvét, az a
 * sajátját akkor is felismeri, ha semmi mást nem tud elolvasni a lapon.
 *
 * ## Megjegyzi a választást
 *
 * Kattintáskor sütibe írja a nyelvet. Enélkül az ukrán telefonnal érkező
 * látogató, aki magyarra vált, a következő magyar linken visszakerülne az
 * ukrán változatra (a middleware a böngésző nyelvét követné).
 *
 * ## A `usePathname` és a rewrite
 *
 * A magyar oldalak belül `/hu/...` alatt futnak. Hogy a szerveren és a
 * böngészőben ugyanaz a cím álljon elő (különben hidratálási hiba lenne), az
 * útvonalról mindig levágjuk a nyelvi előtagot, és abból építjük újra.
 */
export function Nyelvvalaszto({
  cimke,
  valtozat = "sotet",
}: {
  /** Akadálymentes felirat a gombra — a szótárból jön. */
  cimke: string;
  valtozat?: "sotet" | "lablec";
}) {
  const nyelv = useNyelv();
  const { ut } = nyelvNelkul(usePathname() || "/");
  const keresoParam = useSearchParams()?.toString();
  const [nyitva, setNyitva] = useState(false);
  const doboz = useRef<HTMLDivElement>(null);
  const listaId = useId();

  // Kattintás a menün kívül vagy Escape → bezár.
  useEffect(() => {
    if (!nyitva) return;
    function kattintas(e: MouseEvent) {
      if (!doboz.current?.contains(e.target as Node)) setNyitva(false);
    }
    function billentyu(e: KeyboardEvent) {
      if (e.key === "Escape") setNyitva(false);
    }
    document.addEventListener("mousedown", kattintas);
    document.addEventListener("keydown", billentyu);
    return () => {
      document.removeEventListener("mousedown", kattintas);
      document.removeEventListener("keydown", billentyu);
    };
  }, [nyitva]);

  const cel = (ny: Nyelv) =>
    utvonal(ny, ut) + (keresoParam ? `?${keresoParam}` : "");

  const gombStilus =
    valtozat === "sotet"
      ? "text-white/80 hover:bg-white/10 hover:text-white"
      : "text-white/80 hover:text-white";

  return (
    <div ref={doboz} className="relative">
      <button
        type="button"
        aria-label={`${cimke}: ${NYELV_NEV[nyelv]}`}
        aria-haspopup="true"
        aria-expanded={nyitva}
        aria-controls={listaId}
        onClick={() => setNyitva((v) => !v)}
        className={`inline-flex h-11 items-center gap-1.5 rounded-md px-2 sm:px-2.5
                    text-body-sm font-medium transition-colors duration-150
                    ease-out ${gombStilus}`}
      >
        <Globe className="size-4" aria-hidden />
        <span>{NYELV_ROVID[nyelv]}</span>
        {/* A legkeskenyebb telefonokon (360px alatt) a nyíl nélkül fér ki a
            fejléc sora — a földgömb és a nyelvkód magában is gombnak látszik. */}
        <ChevronDown
          className={`size-3.5 transition-transform duration-150 max-[359px]:hidden ${nyitva ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {nyitva && (
        <ul
          id={listaId}
          className={`absolute z-30 min-w-44 overflow-hidden rounded-md border
                      border-border-default bg-surface-elevated py-1 shadow-lg
                      ${valtozat === "lablec" ? "bottom-full mb-2 left-0" : "right-0 top-full mt-1"}`}
        >
          {NYELVEK.map((ny) => {
            const aktiv = ny === nyelv;
            return (
              <li key={ny}>
                <Link
                  href={cel(ny)}
                  hrefLang={ny}
                  lang={ny}
                  aria-current={aktiv ? "true" : undefined}
                  onClick={() => {
                    nyelvetMent(ny);
                    setNyitva(false);
                  }}
                  className={`flex min-h-11 items-center justify-between gap-4 px-4
                              text-body-sm transition-colors duration-150 ease-out
                              hover:bg-surface-secondary ${
                                aktiv
                                  ? "font-semibold text-accent-primary"
                                  : "text-text-primary"
                              }`}
                >
                  {NYELV_NEV[ny]}
                  {aktiv && <Check className="size-4" aria-hidden />}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
