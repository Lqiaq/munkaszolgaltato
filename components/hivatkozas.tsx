"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { lokalizal } from "@/lib/i18n/beallitas";
import { useNyelv } from "@/lib/i18n/kliens";

/**
 * Nyelvtudatos `Link` — a `next/link` helyett ezt használd.
 *
 * A `/`-rel kezdődő belső címet magától az aktuális nyelvre fordítja:
 * angol oldalon a `href="/jelolt"` valójában `/en/jelolt`-ra visz. Így a
 * hívási helyen **nem kell** a nyelvvel foglalkozni, és egy új oldalon sem
 * lehet elfelejteni.
 *
 * Amit érintetlenül hagy — külső cím, horgony, `/api/…`, már előtaggal
 * kezdődő cím —, azt a `lokalizal()` dokumentálja.
 *
 * ⚠️ **Kivétel: a nyelvválasztó.** Ott kifejezetten egy *másik* nyelvre kell
 * vinni, és a magyar cél előtag nélküli — ezt ez a komponens az aktuális
 * nyelvre fordítaná. A nyelvválasztó ezért a nyers `next/link`-et használja.
 */
export default function Link({ href, ...tobbi }: ComponentProps<typeof NextLink>) {
  const nyelv = useNyelv();
  const cel = typeof href === "string" ? lokalizal(nyelv, href) : href;
  return <NextLink href={cel} {...tobbi} />;
}
