import { Suspense } from "react";
import Link from "@/components/hivatkozas";
import { LayoutDashboard } from "lucide-react";
import { AppNav } from "@/components/app-nav";
import { Nyelvvalaszto } from "@/components/nyelvvalaszto";
import { ButtonLink } from "@/components/ui/button";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";
import { aktualisSzotar } from "@/lib/i18n";
import { utvonal } from "@/lib/i18n/beallitas";

/**
 * PublicHeader — a bejelentkezés nélkül is elérhető oldalak fejléce.
 *
 * **Belépve ugyanazt a menüt adja, mint az alkalmazás.** A munkalehetőségek és
 * az ügyfélszolgálat publikus útvonalon él, de a belépett felhasználó
 * számára ezek is a termék részei: ha itt más fejléc állna, a menü minden
 * átlépéskor megváltozna. A fejléc ezért belépve átadja a helyét az
 * {@link AppNav}-nak, és a navigáció végig ugyanaz marad.
 *
 * Az adminnak nincs `AppNav`-változata, ő a publikus fejlécet kapja.
 *
 * Kilépve: mobilon szándékosan kevesebb elem — a logó maga a főoldal-link.
 * Az ügyfélszolgálat viszont mindenhol elérhető: aki elakad, annak a
 * legrosszabb pillanatban kell.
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
const FEHER_GOMB = "!bg-white !text-accent-deep hover:!bg-white/90";

const SAV_LINK =
  "h-11 items-center rounded-md px-3 text-body-sm font-medium text-white/75 " +
  "transition-colors duration-150 ease-out hover:bg-white/10 hover:text-white";

export async function PublicHeader() {
  const felhasznalo = await belepettFelhasznalo();
  const { nyelv, t } = await aktualisSzotar();
  const u = (ut: string) => utvonal(nyelv, ut);

  if (felhasznalo?.role === "jelolt" || felhasznalo?.role === "munkaltato") {
    return (
      <AppNav
        valtozat={felhasznalo.role}
        szovegek={{
          marka: t.kozos.marka,
          nav: t.kozos.nav,
          ugyfelszolgalat: t.kozos.fejlec.ugyfelszolgalat,
          kilepes: t.kozos.fejlec.kilepes,
          nyelv: t.kozos.nyelvvalaszto.cimke,
        }}
      />
    );
  }

  const f = t.kozos.fejlec;

  return (
    /* `sticky`: a fejléc görgetés közben is a helyén marad. */
    <header className="melykek-sav sticky top-0 z-20 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-2 px-4 md:px-6">
        <Link
          href={u("/")}
          className="text-body font-semibold tracking-tight text-white"
        >
          {t.kozos.marka}
        </Link>

        <nav className="flex items-center gap-0.5 md:gap-1">
          <Link href={u("/hogyan-mukodik")} className={`hidden ${SAV_LINK} lg:inline-flex`}>
            {f.hogyanMukodik}
          </Link>
          <Link href={u("/munkalehetosegek")} className={`hidden ${SAV_LINK} md:inline-flex`}>
            {f.munkak}
          </Link>
          <Link href={u("/ugyfelszolgalat")} className={`hidden ${SAV_LINK} md:inline-flex`}>
            {f.ugyfelszolgalat}
          </Link>

          {felhasznalo ? (
            <ButtonLink
              href={u(kezdolap(felhasznalo.role))}
              size="sm"
              pill
              className={FEHER_GOMB}
            >
              <LayoutDashboard className="size-4" aria-hidden />
              <span className="hidden sm:inline">{f.sajatOldalam}</span>
              <span className="sm:hidden">{f.sajatOldal}</span>
            </ButtonLink>
          ) : (
            <>
              <Link href={u("/belepes")} className={`hidden ${SAV_LINK} sm:inline-flex`}>
                {f.belepes}
              </Link>
              <ButtonLink href={u("/regisztracio")} size="sm" pill className={FEHER_GOMB}>
                {f.regisztracio}
              </ButtonLink>
            </>
          )}

          {/* A nyelvválasztó a sor legvégén, elválasztva: nem menüpont, hanem
              beállítás — a linkek és a gombok között elveszett. */}
          <span aria-hidden className="mx-1 h-6 w-px bg-white/20 sm:mx-1.5 md:mx-2" />
          <Suspense fallback={null}>
            <Nyelvvalaszto cimke={t.kozos.nyelvvalaszto.cimke} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

/**
 * PublicFooter — itt kap helyet minden, ami mobilon kifért a fejlécből.
 * A támogatási, jogi és nyelvi linkek konvencionálisan is ide tartoznak.
 */
export async function PublicFooter() {
  const felhasznalo = await belepettFelhasznalo();
  const { nyelv, t } = await aktualisSzotar();
  const u = (ut: string) => utvonal(nyelv, ut);
  const f = t.kozos.fejlec;

  /**
   * Belépve mobilon alsó fix navigáció fut a képernyő alján. A lábléc az
   * utolsó elem az oldalon, tehát neki kell helyet hagynia alatta — különben
   * az utolsó sorai a sáv alá csúsznának.
   */
  const alsoSav =
    felhasznalo?.role === "jelolt" || felhasznalo?.role === "munkaltato";

  const linkek = [
    { href: u("/"), cimke: f.fooldal },
    { href: u("/hogyan-mukodik"), cimke: f.hogyanMukodik },
    { href: u("/munkalehetosegek"), cimke: f.munkak },
    { href: u("/ugyfelszolgalat"), cimke: f.ugyfelszolgalat },
    { href: u("/adatkezeles"), cimke: t.kozos.lablec.adatkezeles },
    felhasznalo
      ? { href: u(kezdolap(felhasznalo.role)), cimke: f.sajatOldalam }
      : { href: u("/belepes"), cimke: f.belepes },
  ];

  /**
   * A `relative z-10` nem dekoráció, hanem javítás.
   *
   * A munkáltatói áttekintőn egy `fixed inset-0 z-0` réteg viszi a kifakított
   * műhelyfotót, és annak a fátyla lent **átlátszatlan fehér**. Pozicionálatlan
   * láblécnél a fátyol ráfestett a láblécre. A `z-10` ugyanabba a sávba emeli,
   * ahol a tartalom van — a z-20-as fejléc és az alsó mobilsáv fölötte marad.
   */
  return (
    <footer
      className={`melykek-lablec relative z-10 ${alsoSav ? "pb-14 lg:pb-0" : ""}`}
    >
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6 md:py-14">
        <div className="flex flex-col gap-3">
          <p className="text-h3 font-semibold tracking-tight text-accent-turquoise">
            {t.kozos.marka}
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
            {t.kozos.lablec.leiras}
          </p>
        </div>

        <nav
          aria-label={t.kozos.lablec.cimke}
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

        <div className="flex items-start gap-4">
          <Suspense fallback={null}>
            <Nyelvvalaszto cimke={t.kozos.nyelvvalaszto.cimke} valtozat="lablec" />
          </Suspense>

          {/*
            Kilépés — csak 1024px alatt és csak belépve. Szélesebben a fejlécben
            ott van, az alsó fix navigációba viszont nem fér ki.
          */}
          {felhasznalo && (
            <form action="/api/kilepes" method="post" className="lg:hidden">
              <input type="hidden" name="nyelv" value={nyelv} />
              <button
                type="submit"
                className="inline-flex min-h-11 items-center text-body-sm
                           underline-offset-4 hover:underline"
              >
                {f.kilepes}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-[1180px] px-4 py-6 text-caption text-white/60 md:px-6">
          <p>{t.kozos.lablec.fejlesztesAlatt}</p>
        </div>
      </div>
    </footer>
  );
}
