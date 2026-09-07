"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { TrendingUp, MapPin, Wallet, Route } from "lucide-react";

/**
 * HeroMockup — a landing hero jobb oldala.
 *
 * Nem dekoráció: **megmutatja a termék ígéretét**. A látogató egy pillantás
 * alatt látja, mit fog kapni — a hozzá illő munkákat, amikre egy kattintással
 * jelentkezhet.
 *
 * ⚠️ Amit **nem** ígér: itt nem a munkáltató keres meg. Ez egy lista, amit
 * böngészel — ezért „Most népszerű", és ezért „Következő" a második gomb,
 * nem „Most nem".
 *
 * A felirat a nyitóoldalon is működik, ahol a látogatónak még nincs profilja,
 * tehát „neked ajánljuk" ott üres ígéret lenne. ⚠️ Népszerűségi adatot ma nem
 * gyűjtünk — ha ebből valaha valódi lista lesz, megtekintés- és
 * jelentkezésszám kell mögé.
 *
 * ## A mozgás logikája
 *
 * A kártyák úgy váltják egymást, ahogy egy lapozható lista: a régi elenged és
 * lesüllyed (gyorsuló easing — „elengedi magát"), az új pedig **felülről ejtve**
 * érkezik, enyhe túllövéssel ül a helyére. A mozgás iránya jelent valamit: a
 * következő elem fentről jön, ahogy a listában is fölötte állna.
 *
 * A jelzés a váltás pillanatában egyet rezdül. Csak akkor, csak egyszer.
 *
 * Tisztán CSS/HTML — nincs képfájl, minden kijelzőn éles.
 */

const AJANLATOK = [
  {
    ceg: "Fém-Tech Kft.",
    pozicio: "Hegesztő",
    ber: "450 000 Ft / hó",
    hely: "Tatabánya",
    tavolsag: "12 km-re tőled",
    extra: "Azonnali kezdés",
  },
  {
    ceg: "Logisztik Zrt.",
    pozicio: "Targoncavezető",
    ber: "380 000 Ft / hó",
    hely: "Oroszlány",
    tavolsag: "8 km-re tőled",
    extra: "Szállás biztosított",
  },
  {
    ceg: "Precíz Ipar Kft.",
    pozicio: "CNC-gépkezelő",
    ber: "520 000 Ft / hó",
    hely: "Győr",
    tavolsag: "24 km-re tőled",
    extra: "Két műszak",
  },
  {
    ceg: "Volt-Ép Kft.",
    pozicio: "Villanyszerelő",
    ber: "600 000 Ft / hó",
    hely: "Székesfehérvár",
    tavolsag: "30 km-re tőled",
    extra: "Céges autó",
  },
];

const KINT_MS = 3000; // ennyit áll egy ajánlat
const KILEP_MS = 340; // amíg a régi lesüllyed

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

export function HeroMockup() {
  const [index, setIndex] = useState(0);
  const [fazis, setFazis] = useState<Fazis>("lathato");
  const [forog, setForog] = useState(false);

  // Csökkentett mozgás mellett nem forgatunk: a periférián mozgó tartalom
  // ilyenkor zavaró. Ekkor az első ajánlat marad kint. (DESIGN.md 6.)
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
      setIndex((i) => (i + 1) % AJANLATOK.length);
      setFazis("lathato");
    }, KILEP_MS);
    return () => clearTimeout(ido);
  }, [fazis]);

  const ajanlat = AJANLATOK[index];

  return (
    <div className="relative mx-auto w-full max-w-[348px]" aria-hidden>
      {/* Halvány másodlagos kártya — jelzi, hogy több ajánlat is jön */}
      <div
        className="absolute inset-x-6 top-6 h-44 rounded-lg border border-border-default
                   bg-surface-secondary opacity-60"
      />

      {/* Telefonkeret */}
      <div
        className="relative rounded-[2rem] border border-border-strong bg-surface-primary p-3.5"
        style={{ boxShadow: "0 12px 32px rgba(9,11,12,0.16)" }}
      >
        <div className="rounded-[1.5rem] bg-surface-sunken p-5">
          {/* Fejléc — a csengő rezdül egyet, amikor új ajánlat érkezik */}
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-flex size-8 items-center justify-center rounded-pill bg-accent-soft">
              <TrendingUp
                key={index}
                className={`size-4 text-accent-primary ${
                  forog ? "jelzo-lukteto" : ""
                }`}
              />
            </span>
            <span className="text-body-sm font-medium text-text-secondary">
              Most népszerű
            </span>
          </div>

          {/* Fix magasság, hogy váltáskor ne ugráljon a keret. A kártya a
              mostani szélességen 265 px, a ráhagyás pedig egy extra
              címsorra elég — ha egy pozíciónév két sorba törik, a keret
              akkor sem nő meg. overflow-hidden: a felülről érkező kártya ne
              lógjon ki. */}
          <div className="min-h-[295px] overflow-hidden">
            <div
              key={index}
              className={`rounded-lg border border-border-default bg-surface-primary p-5
                          transition-[opacity,transform] will-change-transform ${
                            fazis === "lathato" && forog ? "ajanlat-erkezik" : ""
                          }`}
              style={fazis === "kilep" ? KILEPO_STILUS : undefined}
            >
              <p className="text-caption font-medium text-text-tertiary">
                {ajanlat.ceg}
              </p>
              <p className="mt-1 text-balance text-h2 font-semibold leading-tight text-text-primary">
                {ajanlat.pozicio}
              </p>

              <dl className="mt-4 flex flex-col gap-2 text-body-sm text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <Wallet className="size-4 shrink-0" />
                  <dd className="font-medium text-text-primary tabular-nums">
                    {ajanlat.ber}
                  </dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="size-4 shrink-0" />
                  <dd>
                    {ajanlat.hely} · {ajanlat.extra}
                  </dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <Route className="size-4 shrink-0" />
                  <dd>{ajanlat.tavolsag}</dd>
                </div>
              </dl>

              <div className="mt-5 flex gap-2">
                <span
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-md
                             bg-accent-primary text-body-sm font-medium text-white"
                >
                  Jelentkezem
                </span>
                <span
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-md
                             border border-border-default bg-surface-secondary
                             text-body-sm font-medium text-text-secondary"
                >
                  Következő
                </span>
              </div>
            </div>
          </div>

          {/* Pöttyök — enélkül a cserélődő kártya hibának tűnhet.
              Mindegyik FIX szélességű sávban ül: így az aktív pötty
              nyúlása nem tolja el a sor közepét. */}
          <div className="mt-4 flex justify-center gap-1.5">
            {AJANLATOK.map((_, i) => (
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

          <p className="mt-4 text-center text-body-sm text-text-tertiary">
            A jelentkezésed rangsorolva
            <br />
            jelenik meg a munkáltatónál.
          </p>
        </div>
      </div>
    </div>
  );
}
