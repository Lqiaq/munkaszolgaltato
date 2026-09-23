import Link from "@/components/hivatkozas";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Szotar } from "@/lib/i18n/szotar/hu";
import { kitolt } from "@/lib/i18n/sablon";

type LapozoSzoveg = Szotar["allasok"]["lapozo"];

/**
 * Lapozó a találati lista alján.
 *
 * **Linkekből áll, nem gombokból.** Szerverkomponens: minden oldalnak valódi
 * URL-je van, tehát meg lehet osztani, könyvjelzőzni, és a vissza gomb is oda
 * visz, ahol jártunk. Egy kliensoldali lapozó ezt mind elveszítené.
 *
 * A szűrők a `?oldal` paramétert **törlik**, amikor változnak — különben a
 * harmadik oldalon állva egy új szűrő üres listát adna, és a látogató azt
 * hinné, nincs találat.
 *
 * A számsor `lg` alatt eltűnik: telefonon nyolc apró szám egymás mellett nem
 * célozható. Ott a két nyíl és a „2 / 8" felirat marad, ami elég.
 */
export function Lapozo({
  oldal,
  oldalak,
  url,
  szovegek,
}: {
  oldal: number;
  oldalak: number;
  /** Egy adott oldalszám címe, a jelenlegi szűrőkkel együtt. */
  url: (oldal: number) => string;
  szovegek: LapozoSzoveg;
}) {
  if (oldalak <= 1) return null;

  return (
    <nav
      aria-label={szovegek.ariaLabel}
      className="flex items-center justify-between gap-3 border-t border-border-subtle pt-6"
    >
      <Nyil
        irany="elozo"
        cel={oldal > 1 ? url(oldal - 1) : null}
        szovegek={szovegek}
      />

      {/* Asztali: számsor. Mobil: csak a helyzet. */}
      <ol className="hidden items-center gap-1 sm:flex">
        {szamsor(oldal, oldalak).map((elem, i) =>
          elem === "…" ? (
            <li
              key={`res-${i}`}
              aria-hidden
              className="px-1 text-body-sm text-text-tertiary"
            >
              …
            </li>
          ) : (
            <li key={elem}>
              <Link
                href={url(elem)}
                aria-current={elem === oldal ? "page" : undefined}
                aria-label={kitolt(szovegek.oldalAriaLabel, { oldal: elem })}
                className={`inline-flex size-12 items-center justify-center rounded-md
                            text-body-sm font-medium tabular-nums
                            transition-colors duration-150 ease-out ${
                              elem === oldal
                                ? "bg-accent-soft text-accent-primary"
                                : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
                            }`}
              >
                {elem}
              </Link>
            </li>
          )
        )}
      </ol>

      <p className="text-body-sm text-text-secondary tabular-nums sm:hidden">
        {kitolt(szovegek.mobilSzoveg, { oldal, oldalak })}
      </p>

      <Nyil
        irany="kovetkezo"
        cel={oldal < oldalak ? url(oldal + 1) : null}
        szovegek={szovegek}
      />
    </nav>
  );
}

/**
 * Előre-hátra nyíl.
 *
 * A lista két végén **nem tűnik el**, csak elhalványul: ha kikerülne, a másik
 * nyíl odaugrana a helyére, és a szem elveszítené a támpontot.
 */
function Nyil({
  irany,
  cel,
  szovegek,
}: {
  irany: "elozo" | "kovetkezo";
  cel: string | null;
  szovegek: LapozoSzoveg;
}) {
  const elozoE = irany === "elozo";
  const cimke = elozoE ? szovegek.elozo : szovegek.kovetkezo;
  const Ikon = elozoE ? ChevronLeft : ChevronRight;

  const alap = `inline-flex min-h-12 items-center gap-1.5 rounded-md border px-4
                text-body-sm font-medium transition-colors duration-150 ease-out`;

  if (!cel) {
    return (
      <span
        aria-hidden
        className={`${alap} border-border-subtle bg-surface-secondary text-text-tertiary`}
      >
        {elozoE && <Ikon className="size-4" aria-hidden />}
        {cimke}
        {!elozoE && <Ikon className="size-4" aria-hidden />}
      </span>
    );
  }

  return (
    <Link
      href={cel}
      rel={elozoE ? "prev" : "next"}
      className={`${alap} border-border-default bg-surface-primary text-text-primary
                  hover:border-border-strong hover:bg-surface-secondary`}
    >
      {elozoE && <Ikon className="size-4" aria-hidden />}
      {cimke}
      {!elozoE && <Ikon className="size-4" aria-hidden />}
    </Link>
  );
}

/**
 * Melyik oldalszámok látszanak.
 *
 * Az első, az utolsó és az aktuális körüli egy-egy — a többi helyén hármas
 * pont. Hét oldalig úgyis mind kifér, ott nincs mit elrejteni.
 */
function szamsor(oldal: number, oldalak: number): (number | "…")[] {
  if (oldalak <= 7) {
    return Array.from({ length: oldalak }, (_, i) => i + 1);
  }

  const sor: (number | "…")[] = [1];
  const also = Math.max(2, oldal - 1);
  const felso = Math.min(oldalak - 1, oldal + 1);

  if (also > 2) sor.push("…");
  for (let i = also; i <= felso; i++) sor.push(i);
  if (felso < oldalak - 1) sor.push("…");

  sor.push(oldalak);
  return sor;
}
