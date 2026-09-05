import type { ReactNode } from "react";
import Link from "next/link";

/**
 * BelepteteKeret — a belépés, regisztráció és jelszókezelés kerete.
 * DESIGN.md 5. szakasz.
 *
 * Miért van rá szükség: ezek az oldalak egyetlen fehér lapon álló űrlapok
 * voltak. Telefonon ez rendben van, asztali gépen viszont elveszett a
 * képernyő közepén, és úgy hatott, mintha félkész lenne.
 *
 * Amit hozzáad:
 *
 * - **Háttér**: két nagyon halvány fényfolt (balra mélykék, jobbra türkiz) és
 *   egy műszaki rajzra emlékeztető négyzetrács, ami a szélek felé látszik,
 *   középen elhalványul. A „jól megvilágított műhely" azonosságból következik.
 * - **Keret**: az űrlap valódi, emelt felületű kártyába kerül, a tetején egy
 *   mélykék→türkiz jelzővonallal.
 * - **Margóvonalak** a kártya két oldalán, `lg` fölött. Műszaki rajz margója:
 *   hajszálvékony vonal, ami fent-lent elhalványul, középen egy apró
 *   csomóponttal. Telefonon nincs rájuk hely, ezért ott nem is jelennek meg.
 * - **Szóvédjegy** a bal felső sarokban. Ezek az oldalak fejléc nélkül álltak,
 *   így a látogató nem látta, hol jár — és nem volt egy kattintással elérhető
 *   kivezető út sem. A kártyán belüli „Vissza a főoldalra" link megmarad: az a
 *   szándékos kilépés, ez pedig a tájékozódás.
 *
 * A dekoráció **soha nem használ akcentusszínt**: az továbbra is azt jelenti,
 * hogy tenni lehet valamit. A háttér minden rétege a tartalom alatt van, és
 * együtt sem viszi 7:1 alá a szöveg kontrasztját.
 */
export function BelepteteKeret({
  szelesseg = "keskeny",
  children,
}: {
  /** A regisztráció több mezős, ezért kap egy fokozattal szélesebb kártyát. */
  szelesseg?: "keskeny" | "szeles";
  children: ReactNode;
}) {
  const kartyaSzelesseg =
    szelesseg === "szeles" ? "max-w-[520px]" : "max-w-[460px]";

  return (
    <main className="belepteto-hatter flex min-h-dvh flex-col px-4 py-6 md:py-8">
      {/* Szóvédjegy — bal felül, ahol a fejlécben is lenne */}
      <div className="mx-auto w-full max-w-[1180px] shrink-0">
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-md pr-3 text-body
                     font-semibold tracking-tight text-text-primary
                     transition-colors duration-150 ease-out
                     hover:text-accent-primary"
        >
          Munkaerőpiac
        </Link>
      </div>

      <div className="flex flex-1 items-stretch justify-center gap-8 py-6 lg:gap-12">
        {/* Bal margóvonal — csak ott, ahol van rá hely */}
        <div className="margovonal hidden self-stretch lg:block" aria-hidden />

        <div className={`w-full ${kartyaSzelesseg}`}>
          <div
            className="overflow-hidden rounded-lg border border-border-default
                       bg-surface-elevated"
            style={{ boxShadow: "0 8px 24px rgba(9,11,12,0.08)" }}
          >
            {/* A kártya tetején ugyanaz a jelzővonal, mint az oldalfejeken —
                ettől tartozik ez az oldal is ugyanahhoz a rendszerhez. */}
            <div
              aria-hidden
              className="h-1 w-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--color-accent-deep) 0%, var(--color-accent-turquoise) 100%)",
              }}
            />
            <div className="px-6 py-8 md:px-8 md:py-10">{children}</div>
          </div>
        </div>

        {/* Jobb margóvonal */}
        <div className="margovonal hidden self-stretch lg:block" aria-hidden />
      </div>
    </main>
  );
}
