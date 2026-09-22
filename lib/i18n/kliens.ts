"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { lokalizal, nyelvVagyAlap, utvonal, type Nyelv } from "./beallitas";

/**
 * Az aktuális nyelv kliensoldali komponensben.
 *
 * A `[lang]` útvonalszegmensből jön. A magyar oldalak belül `/hu/...` alatt
 * futnak (a middleware írja át), tehát itt magyarul is `"hu"` érkezik.
 */
export function useNyelv(): Nyelv {
  const p = useParams<{ lang?: string }>();
  return nyelvVagyAlap(p?.lang);
}

/** Belső útvonal az aktuális nyelven — a `utvonal()` kliensoldali párja. */
export function useUtvonal(): (ut: string) => string {
  const nyelv = useNyelv();
  return (ut: string) => utvonal(nyelv, ut);
}

/**
 * Nyelvtudatos `router` — a `next/navigation` `useRouter`-e helyett.
 *
 * A `push` és a `replace` a belső címet az aktuális nyelvre fordítja, ugyanúgy,
 * ahogy a nyelvtudatos `Link` (`components/hivatkozas.tsx`). A szűrők ezen
 * keresztül írják az URL-t: angol oldalon a szűrés angol oldalon marad.
 */
export function useNyelviRouter(): ReturnType<typeof useRouter> {
  const router = useRouter();
  const nyelv = useNyelv();
  return useMemo(
    () => ({
      ...router,
      push: (href, opciok) => router.push(lokalizal(nyelv, href), opciok),
      replace: (href, opciok) => router.replace(lokalizal(nyelv, href), opciok),
      prefetch: (href, opciok) => router.prefetch(lokalizal(nyelv, href), opciok),
    }),
    [router, nyelv]
  );
}
