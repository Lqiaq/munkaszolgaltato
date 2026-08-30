import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

/**
 * PublicHeader — a belépés előtti oldalak fejléce.
 *
 * Mobilon szándékosan kevesebb elem: a logó maga a főoldal-link, ezért a
 * „Főoldal" felirat csak asztalin jelenik meg. Az ügyfélszolgálat viszont
 * mindenhol ott van — aki elakad, annak a legrosszabb pillanatban kell.
 */
export function PublicHeader() {
  return (
    <header className="border-b border-border-subtle">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-4 md:px-6">
        <Link
          href="/"
          className="text-body font-semibold tracking-tight text-text-primary"
        >
          Munkaerőpiac
        </Link>

        <nav className="flex items-center gap-1 md:gap-2">
          <Link
            href="/"
            className="hidden h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-text-secondary transition-colors
                       duration-150 ease-out hover:bg-surface-secondary
                       hover:text-text-primary md:inline-flex"
          >
            Főoldal
          </Link>
          <Link
            href="/munkalehetosegek"
            className="inline-flex h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-text-secondary transition-colors
                       duration-150 ease-out hover:bg-surface-secondary
                       hover:text-text-primary"
          >
            {/* 375px-es telefonon a teljes felirattal a fejléc kilógna —
                a rövid alakot az ügyfél maga is felvetette névként. */}
            <span className="sm:hidden">Munkák</span>
            <span className="hidden sm:inline">Munkalehetőségek</span>
          </Link>
          <Link
            href="/ugyfelszolgalat"
            className="hidden h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-text-secondary transition-colors
                       duration-150 ease-out hover:bg-surface-secondary
                       hover:text-text-primary md:inline-flex"
          >
            Ügyfélszolgálat
          </Link>
          <Link
            href="/belepes"
            className="hidden h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-text-secondary transition-colors
                       duration-150 ease-out hover:bg-surface-secondary
                       hover:text-text-primary sm:inline-flex"
          >
            Belépés
          </Link>
          <ButtonLink href="/regisztracio" size="sm" pill>
            Regisztráció
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

/**
 * PublicFooter — itt kap helyet minden, ami mobilon kifért a fejlécből.
 * A támogatási és jogi linkek konvencionálisan is ide tartoznak.
 */
export function PublicFooter() {
  return (
    <footer className="border-t border-border-subtle">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-8 md:px-6">
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href="/"
            className="text-body-sm text-text-secondary underline-offset-4 hover:underline"
          >
            Főoldal
          </Link>
          <Link
            href="/munkalehetosegek"
            className="text-body-sm text-text-secondary underline-offset-4 hover:underline"
          >
            Munkalehetőségek
          </Link>
          <Link
            href="/hogyan-mukodik"
            className="text-body-sm text-text-secondary underline-offset-4 hover:underline"
          >
            Hogyan működik
          </Link>
          <Link
            href="/ugyfelszolgalat"
            className="text-body-sm text-text-secondary underline-offset-4 hover:underline"
          >
            Ügyfélszolgálat
          </Link>
          <Link
            href="/adatkezeles"
            className="text-body-sm text-text-secondary underline-offset-4 hover:underline"
          >
            Adatkezelés
          </Link>
          <Link
            href="/belepes"
            className="text-body-sm text-text-secondary underline-offset-4 hover:underline"
          >
            Belépés
          </Link>
        </nav>
        <div className="flex flex-col gap-1 text-caption text-text-tertiary">
          <p>Munkaerőpiac — fejlesztés alatt (Ü0 alapváz).</p>
          <p>
            fejleszteeeeees alaaaaatt
          </p>
        </div>
      </div>
    </footer>
  );
}
