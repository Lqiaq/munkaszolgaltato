import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/hivatkozas";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * BelepteteKeret — a belépés, regisztráció és jelszókezelés kerete.
 * DESIGN.md 5. szakasz.
 *
 * **Osztott elrendezés.** A képernyő bal fele duotónus fotó a szóvédjeggyel és
 * egy mondattal, a jobb fele az űrlap. Ezek az oldalak korábban egyetlen fehér lapon
 * álló kártyák voltak: telefonon rendben, asztali gépen viszont a képernyő
 * közepén lebegtek, és félkésznek hatottak.
 *
 * Amit a képoldal ad: **kontextus**. A belépés az egyetlen pont, ahol a
 * látogatónak nincs mit néznie, miközben gépel — a fotó megmondja, milyen
 * termékbe lép be. A `.belepteto-kep` duotónusra hangolja, hogy ne lógjon ki
 * a rendszerből; az indoklás az `app/globals.css`-ben van.
 *
 * **`lg` alatt nincs képoldal.** Telefonon a fotó lenyomná az űrlapot a hajtás
 * alá, és 138 kB-ot töltene le olyasmiért, ami ott nem fér el. A szóvédjegy
 * ilyenkor az űrlap fölé kerül — tájékozódni ott is kell.
 *
 * Az űrlap **nincs kártyában**: a jobb oldali hasáb maga a felület. Kártyát
 * tenni rá dobozt dobozba tenne.
 */
export function BelepteteKeret({
  szelesseg = "keskeny",
  szovegek,
  children,
}: {
  /** A regisztráció több mezős, ezért kap egy fokozattal szélesebb oszlopot. */
  szelesseg?: "keskeny" | "szeles";
  /** A szóvédjegy és a képoldal mondata — a hívó szülő adja a szótárból. */
  szovegek: Szotar["hitelesites"]["keret"];
  children: ReactNode;
}) {
  const oszlop = szelesseg === "szeles" ? "max-w-[480px]" : "max-w-[420px]";

  return (
    <main className="min-h-dvh lg:grid lg:grid-cols-2">
      {/* ---------- Képoldal ---------- */}
      <aside className="belepteto-kep relative hidden lg:block">
        <Image
          src="/login.webp"
          alt=""
          aria-hidden
          fill
          priority
          sizes="50vw"
          className="object-cover object-[45%_center]"
        />

        <div className="relative z-[3] flex h-full flex-col justify-between p-10 xl:p-12">
          <Link
            href="/"
            className="inline-flex h-11 items-center self-start text-body
                       font-semibold uppercase tracking-[0.14em] text-white
                       transition-opacity duration-150 ease-out hover:opacity-80"
          >
            {szovegek.marka}
          </Link>

          <p
            className="max-w-[18ch] text-balance text-[clamp(1.75rem,2.4vw,2.5rem)]
                       font-semibold leading-[1.12] tracking-tight text-white"
          >
            {szovegek.mondat}
          </p>
        </div>
      </aside>

      {/* ---------- Űrlapoldal ---------- */}
      <div className="belepteto-hatter flex min-h-dvh flex-col px-4 py-6 md:px-8 lg:min-h-0 lg:px-12">
        {/* Szóvédjegy — asztalin a képoldalon áll, itt csak alatta */}
        <div className="shrink-0 lg:hidden">
          <Link
            href="/"
            className="inline-flex h-12 items-center pr-3 text-body font-semibold
                       tracking-tight text-text-primary transition-colors
                       duration-150 ease-out hover:text-accent-primary"
          >
            {szovegek.marka}
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-6 lg:py-8">
          <div className={`w-full ${oszlop}`}>{children}</div>
        </div>
      </div>
    </main>
  );
}

/**
 * Elválasztó felirattal — „vagy".
 *
 * A beléptető oldalakon két út van: az elsődleges művelet és a másik fiókút.
 * Egymás alatt két gomb egyenrangúnak látszana; ez a vonal megmondja, hogy a
 * második nem a folytatás, hanem alternatíva.
 */
export function Elvalaszto({ cimke }: { /** „vagy" — `t.kozos.vagy`. */ cimke: string }) {
  return (
    <div className="flex items-center gap-4" aria-hidden>
      <span className="h-px flex-1 bg-border-default" />
      <span className="text-caption uppercase tracking-[0.12em] text-text-tertiary">
        {cimke}
      </span>
      <span className="h-px flex-1 bg-border-default" />
    </div>
  );
}
