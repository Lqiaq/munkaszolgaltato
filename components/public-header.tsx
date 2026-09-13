import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { AppNav } from "@/components/app-nav";
import { ButtonLink } from "@/components/ui/button";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";

/**
 * PublicHeader — a bejelentkezés nélkül is elérhető oldalak fejléce.
 *
 * **Belépve ugyanazt a menüt adja, mint az alkalmazás.** A munkalehetőségek és
 * az ügyfélszolgálat publikus útvonalon él, de a belépett felhasználó
 * számára ezek is a termék részei: ha itt más fejléc állna, a menü minden
 * átlépéskor megváltozna — eltűnnének a szekciók, a „Profilom"-ból „Saját
 * oldalam" lenne, az „Áttekintés"-ből „Főoldal". A fejléc ezért belépve
 * átadja a helyét az {@link AppNav}-nak, és a navigáció végig ugyanaz marad.
 *
 * Az adminnak nincs `AppNav`-változata, ő a publikus fejlécet kapja.
 *
 * Kilépve: mobilon szándékosan kevesebb elem — a logó maga a főoldal-link,
 * ezért a „Főoldal" felirat csak asztalin jelenik meg. Az ügyfélszolgálat
 * viszont mindenhol ott van: aki elakad, annak a legrosszabb pillanatban kell.
 *
 * **A sáv mélykék, kilépve is.** Így a fejléc az egész oldalon ugyanaz — a
 * látogató nem vált „másik termékre" a belépéssel.
 */

/**
 * Elsődleges gomb a sötét sávon.
 *
 * Az akcentuskék gomb mélykéken alig válik el a háttértől. Fordítva viszont
 * erős: fehér alap, mélykék felirat — mért kontraszt 11,8:1.
 */
const FEHER_GOMB =
  "!bg-white !text-accent-deep hover:!bg-white/90";
export async function PublicHeader() {
  const felhasznalo = await belepettFelhasznalo();

  if (felhasznalo?.role === "jelolt" || felhasznalo?.role === "munkaltato") {
    return <AppNav valtozat={felhasznalo.role} />;
  }

  return (
    /* `sticky`: a fejléc görgetés közben is a helyén marad. Belépve az AppNav
       eddig is ilyen volt — kilépve viszont elgörgött, és a két állapot
       máshogy viselkedett. */
    <header className="melykek-sav sticky top-0 z-20 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-4 md:px-6">
        <Link
          href="/"
          className="text-body font-semibold tracking-tight text-white"
        >
          Munkaerőpiac
        </Link>

        <nav className="flex items-center gap-1 md:gap-2">
          <Link
            href="/"
            className="hidden h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-white/75 transition-colors
                       duration-150 ease-out hover:bg-white/10
                       hover:text-white md:inline-flex"
          >
            Főoldal
          </Link>
          <Link
            href="/munkalehetosegek"
            className="inline-flex h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-white/75 transition-colors
                       duration-150 ease-out hover:bg-white/10 hover:text-white"
          >
            {/* 375px-es telefonon a teljes felirattal a fejléc kilógna —
                a rövid alakot az ügyfél maga is felvetette névként. */}
            <span className="sm:hidden">Munkák</span>
            <span className="hidden sm:inline">Munkalehetőségek</span>
          </Link>
          <Link
            href="/ugyfelszolgalat"
            className="hidden h-11 items-center rounded-md px-3 text-body-sm
                       font-medium text-white/75 transition-colors
                       duration-150 ease-out hover:bg-white/10
                       hover:text-white md:inline-flex"
          >
            Ügyfélszolgálat
          </Link>
          {felhasznalo ? (
            <ButtonLink
              href={kezdolap(felhasznalo.role)}
              size="sm"
              pill
              className={FEHER_GOMB}
            >
              <LayoutDashboard className="size-4" aria-hidden />
              {/* Nem a nevet írjuk ki: egy „Teszt oldala" alakú felirat
                  félreolvasható, és hosszú névnél szétfeszíti a fejlécet.
                  A lábléc is ezt a megnevezést használja. */}
              <span className="hidden sm:inline">Saját oldalam</span>
              <span className="sm:hidden">Saját oldal</span>
            </ButtonLink>
          ) : (
            <>
              <Link
                href="/belepes"
                className="hidden h-11 items-center rounded-md px-3 text-body-sm
                           font-medium text-white/75 transition-colors
                           duration-150 ease-out hover:bg-white/10
                           hover:text-white sm:inline-flex"
              >
                Belépés
              </Link>
              <ButtonLink href="/regisztracio" size="sm" pill className={FEHER_GOMB}>
                Regisztráció
              </ButtonLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

/**
 * PublicFooter — itt kap helyet minden, ami mobilon kifért a fejlécből.
 * A támogatási és jogi linkek konvencionálisan is ide tartoznak.
 */
export async function PublicFooter() {
  const felhasznalo = await belepettFelhasznalo();

  /**
   * Belépve mobilon alsó fix navigáció fut a képernyő alján. A lábléc az
   * utolsó elem az oldalon, tehát neki kell helyet hagynia alatta — különben
   * az utolsó sorai a sáv alá csúsznának.
   */
  const alsoSav =
    felhasznalo?.role === "jelolt" || felhasznalo?.role === "munkaltato";

  const linkek = [
    { href: "/", cimke: "Főoldal" },
    { href: "/munkalehetosegek", cimke: "Munkalehetőségek" },
    { href: "/hogyan-mukodik", cimke: "Hogyan működik" },
    { href: "/ugyfelszolgalat", cimke: "Ügyfélszolgálat" },
    { href: "/adatkezeles", cimke: "Adatkezelés" },
    felhasznalo
      ? { href: kezdolap(felhasznalo.role), cimke: "Saját oldalam" }
      : { href: "/belepes", cimke: "Belépés" },
  ];

  /**
   * A `relative z-10` nem dekoráció, hanem javítás.
   *
   * A munkáltatói áttekintőn egy `fixed inset-0 z-0` réteg viszi a kifakított
   * műhelyfotót, és annak a fátyla lent **átlátszatlan fehér**. A lábléc
   * pozicionálatlan elem volt, tehát a háttere a festési sorrendben a z-0
   * réteg ALÁ került: ott volt a DOM-ban, csak eltakarta a fátyol.
   *
   * A `z-10` ugyanabba a sávba emeli, ahol a tartalom van — a z-20-as
   * fejléc és az alsó mobilsáv így továbbra is fölötte marad.
   */
  return (
    <footer
      className={`melykek-lablec relative z-10 ${alsoSav ? "pb-14 md:pb-0" : ""}`}
    >
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6 md:py-14">
        <div className="flex flex-col gap-3">
          <p className="text-h3 font-semibold tracking-tight text-accent-turquoise">
            Munkaerőpiac
          </p>
          {/* Ugyanaz a jelzővonal, ami az oldalfejeken — itt fehérből
              türkizbe, mert sötét alapon a mélykék vége nem látszana. */}
          <span
            aria-hidden
            className="h-1 w-14 rounded-pill"
            style={{
              background:
                "linear-gradient(90deg, #ffffff 0%, var(--color-accent-turquoise) 100%)",
            }}
          />
          <p className="max-w-[38ch] text-body-sm text-white/70">
            Beállítod egyszer, és utána jönnek a lehetőségek. Kékgalléros
            szakmunkásoknak, magyar munkáltatóknak.
          </p>
        </div>

        <nav
          aria-label="Lábléc"
          className="grid grid-cols-2 gap-x-10 gap-y-0 sm:grid-cols-3"
        >
          {linkek.map(({ href, cimke }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center text-body-sm underline-offset-4 hover:underline"
            >
              {cimke}
            </Link>
          ))}
        </nav>

        {/*
          Kilépés — csak mobilon és csak belépve.

          Asztali gépen a fejlécben ott van, az alsó fix navigációba viszont nem
          fér ki: oda a négy-öt fő szekció megy. Enélkül telefonon nem lenne
          kiút a fiókból.
        */}
        {felhasznalo && (
          <form action="/api/kilepes" method="post" className="md:hidden">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center text-body-sm
                         underline-offset-4 hover:underline"
            >
              Kilépés
            </button>
          </form>
        )}
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-1 px-4 py-6 text-caption text-white/60 md:px-6">
          <p>Munkaerőpiac — fejlesztés alatt (Ü0 alapváz).</p>
          <p>fejleszteeeeees alaaaaatt</p>
        </div>
      </div>
    </footer>
  );
}
