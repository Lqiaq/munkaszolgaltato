"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Check, Megaphone, MoveRight, Wallet } from "lucide-react";
import Link from "@/components/hivatkozas";
import type { Szotar } from "@/lib/i18n/szotar/hu";
import { forint, kitolt } from "@/lib/i18n/sablon";
import { useNyelv } from "@/lib/i18n/kliens";

/**
 * HeroMockup — a nyitóoldal hero jobb oldala.
 *
 * Nem dekoráció: **megmutatja a termék ígéretét**. A ReadyMatch fordított
 * keresés — a jelöltet megtalálják. A telefon ezért nem hirdetéslistát mutat,
 * hanem egy **megkeresést**: egy munkáltató szeretne beszélni veled, és a
 * te feltételeid egyenként kipipálódnak.
 *
 * ## A mozgás logikája
 *
 * Két mozgás van, és mindkettő adatot hordoz (DESIGN.md 6.):
 *
 * 1. **A kártyák váltják egymást**, ahogy egy értesítési lista: a régi
 *    lesüllyed, az új felülről érkezik, enyhe túllövéssel. Ez azt mondja:
 *    nem egyetlen munkáltató, hanem folyamatosan jönnek.
 * 2. **A feltételek egyenként pipálódnak ki** az érkező kártyán. Ez a
 *    párosítás pillanata — a látogató látja, *miért* talált rá a munkáltató.
 *
 * A korábbi változat csengője minden váltásnál lüktetett — az nem hordozott
 * információt, ezért kikerült.
 *
 * ## A fejléc hirdetési felület
 *
 * A telefon teteje nem „Új megkeresés", hanem egy felhívás a cégeknek:
 * „Szeretnél itt szerepelni?" — az ügyfélszolgálatra visz. Ez az egyetlen
 * valódi, kattintható elem; a telefon többi része illusztráció, ezért az
 * `aria-hidden` csak azt takarja, a linket nem (rejtett részben lévő link
 * fókuszálható lenne, de a felolvasó nem mondaná be).
 *
 * Csökkentett mozgás mellett nincs váltás és nincs pipálás: az első
 * megkeresés áll kint, minden pipával.
 *
 * Tisztán CSS/HTML — nincs képfájl, minden kijelzőn éles. A szövegek a
 * szótárból jönnek propként; a cégnevek kitaláltak.
 */

const KINT_MS = 4200; // ennyit áll egy megkeresés — a pipákat is végig kell tudni nézni
const KILEP_MS = 340; // amíg a régi lesüllyed
const PIPA_ELSO_MS = 420; // az első pipa a kártya beérkezése után
const PIPA_LEPES_MS = 260; // pipák közti lépcső

type Fazis = "lathato" | "kilep";

/**
 * A kilépést transition intézi, a beérkezést CSS-kulcskocka (`ajanlat-erkezik`).
 * A beérkező kártya `key={index}`-szel újramountolódik, így az animáció magától
 * elindul — nem kell kétlépcsős állapotváltás, és nem kell requestAnimationFrame,
 * ami háttérbe tett fülön beragadna.
 */
const KILEPO_STILUS: CSSProperties = {
  opacity: 0,
  transform: "translateY(22px) scale(0.94)",
  transitionDuration: `${KILEP_MS}ms`,
  transitionTimingFunction: "var(--ease-in-quad)",
};

export function HeroMockup({
  szovegek,
}: {
  szovegek: Szotar["fooldal"]["mockup"];
}) {
  const nyelv = useNyelv();
  const [index, setIndex] = useState(0);
  const [fazis, setFazis] = useState<Fazis>("lathato");
  const [forog, setForog] = useState(false);
  const peldak = szovegek.peldak;

  // Csökkentett mozgás mellett nem forgatunk: a periférián mozgó tartalom
  // ilyenkor zavaró. Ekkor az első megkeresés marad kint. (DESIGN.md 6.)
  useEffect(() => {
    setForog(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!forog || fazis !== "lathato") return;
    const ido = setTimeout(() => setFazis("kilep"), KINT_MS);
    return () => clearTimeout(ido);
  }, [forog, fazis, index]);

  useEffect(() => {
    if (fazis !== "kilep") return;
    const ido = setTimeout(() => {
      setIndex((i) => (i + 1) % peldak.length);
      setFazis("lathato");
    }, KILEP_MS);
    return () => clearTimeout(ido);
  }, [fazis, peldak.length]);

  const p = peldak[index];

  return (
    <div className="relative mx-auto w-full max-w-[348px]">
      {/* Halvány másodlagos kártya — jelzi, hogy több megkeresés is jöhet */}
      <div
        aria-hidden
        className="absolute inset-x-6 top-6 h-44 rounded-lg border border-border-default
                   bg-surface-secondary opacity-60"
      />

      {/* Telefonkeret */}
      <div
        className="relative rounded-[2rem] border border-border-strong bg-surface-primary p-3.5"
        style={{ boxShadow: "0 12px 32px rgba(9,11,12,0.16)" }}
      >
        <div className="rounded-[1.5rem] bg-surface-sunken p-5">
          <Link
            href="/ugyfelszolgalat"
            className="group -mx-2 -mt-2 mb-2 flex min-h-11 items-center gap-3 rounded-md
                       px-2 py-2 transition-colors duration-150 ease-out
                       hover:bg-surface-secondary"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-pill bg-accent-soft">
              <Megaphone className="size-4 text-accent-primary" aria-hidden />
            </span>
            <span className="flex min-w-0 flex-col leading-snug">
              <span className="text-body-sm font-semibold text-text-primary">
                {szovegek.hirdetes.kerdes}
              </span>
              <span className="inline-flex items-center gap-1 text-caption font-medium text-accent-primary group-hover:underline">
                {szovegek.hirdetes.link}
                <MoveRight
                  className="size-3.5 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </span>
          </Link>

          {/* Fix magasság, hogy váltáskor ne ugráljon a keret — a ráhagyás egy
              két sorba törő cégnévre és pozíciónévre is elég. overflow-hidden:
              a felülről érkező kártya ne lógjon ki. */}
          <div className="min-h-[318px] overflow-hidden" aria-hidden>
            <div
              key={index}
              className={`rounded-lg border border-border-default bg-surface-primary p-5
                          transition-[opacity,transform] will-change-transform ${
                            fazis === "lathato" && forog ? "ajanlat-erkezik" : ""
                          }`}
              style={fazis === "kilep" ? KILEPO_STILUS : undefined}
            >
              <p className="text-caption font-medium text-text-tertiary">
                {kitolt(szovegek.talalt, { ceg: p.ceg })}
              </p>
              <p className="mt-1 text-balance text-h2 font-semibold leading-tight text-text-primary">
                {p.pozicio}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-body-sm font-medium tabular-nums text-text-primary">
                <Wallet className="size-4 shrink-0 text-text-tertiary" />
                {kitolt(szovegek.ber, { ber: forint(nyelv, p.ber) })}
              </p>

              <p className="mt-4 text-overline font-semibold uppercase tracking-wider text-text-tertiary">
                {szovegek.feltetelekCim}
              </p>
              <ul className="mt-2 flex flex-col gap-2">
                {p.feltetelek.map((f, i) => (
                  <li key={f} className="flex items-center gap-2 text-body-sm text-text-secondary">
                    <span
                      className={`inline-flex size-5 shrink-0 items-center justify-center
                                  rounded-pill bg-status-success text-white ${
                                    forog ? "feltetel-pipa" : ""
                                  }`}
                      style={
                        forog
                          ? { animationDelay: `${PIPA_ELSO_MS + i * PIPA_LEPES_MS}ms` }
                          : undefined
                      }
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex gap-2">
                <span
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-md
                             bg-accent-primary text-body-sm font-medium text-white"
                >
                  {szovegek.erdekel}
                </span>
                <span
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-md
                             border border-border-default bg-surface-secondary
                             text-body-sm font-medium text-text-secondary"
                >
                  {szovegek.mostNem}
                </span>
              </div>
            </div>
          </div>

          {/* Pöttyök — enélkül a cserélődő kártya hibának tűnhet.
              Mindegyik FIX szélességű sávban ül: így az aktív pötty
              nyúlása nem tolja el a sor közepét. */}
          <div className="mt-4 flex justify-center gap-1.5" aria-hidden>
            {peldak.map((_, i) => (
              <span key={i} className="flex w-6 justify-center">
                <span
                  className={`h-1.5 rounded-pill transition-[width,background-color]
                              duration-500 ease-out ${
                                i === index
                                  ? "w-6 bg-accent-primary"
                                  : "w-2 bg-border-strong"
                              }`}
                />
              </span>
            ))}
          </div>

          <p className="mt-4 text-balance text-center text-body-sm text-text-tertiary" aria-hidden>
            {szovegek.lablec}
          </p>
        </div>
      </div>
    </div>
  );
}
