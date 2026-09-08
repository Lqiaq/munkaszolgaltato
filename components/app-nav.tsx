"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  UserRound,
  Inbox,
  Search,
  Briefcase,
  Bell,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

/**
 * AppNav — DESIGN.md 5. szakasz.
 * Mobilon alsó fix sáv (hüvelykujjal elérhető), asztalin felső sáv.
 * Az aktív elemet akcentusszín jelöli, nem háttér — így napfényben is látszik.
 * Ikon soha nem áll címke nélkül.
 *
 * Az ikonok itt, a kliensoldalon dőlnek el: a Lucide-komponensek függvények,
 * azokat nem lehet szerverkomponensből propként átadni.
 */

type Valtozat = "jelolt" | "munkaltato";
type NavElem = {
  href: string;
  cimke: string;
  /** Az alsó sávban négy elem fér ki — ott rövidebb felirat kell. */
  rovidCimke?: string;
  icon: LucideIcon;
  /**
   * Fiókelem: nem a termék egyik szekciója, hanem a saját beállításaid.
   *
   * Asztali gépen ezért nem a középső menübe kerül, hanem jobbra, az
   * ügyfélszolgálat és a kilépés mellé. Mobilon marad az alsó sávban: ott a
   * hüvelykujj közelében van a helye, és nincs hova máshova tenni.
   */
  fiok?: boolean;
};

const NAVIGACIO: Record<Valtozat, { cimSzoveg: string; elemek: NavElem[] }> = {
  jelolt: {
    cimSzoveg: "Álláskereső",
    elemek: [
      { href: "/jelolt", cimke: "Áttekintés", rovidCimke: "Kezdőlap", icon: Home },
      // A böngészés a fő út: a jelölt keres, szűr és jelentkezik.
      { href: "/munkalehetosegek", cimke: "Munkák", icon: Search },
      {
        href: "/jelolt/jelentkezeseim",
        cimke: "Jelentkezéseim",
        rovidCimke: "Jelentkezés",
        icon: Inbox,
      },
      { href: "/jelolt/profil", cimke: "Profilom", icon: UserRound, fiok: true },
      {
        href: "/jelolt/ertesitesek",
        cimke: "Értesítések",
        rovidCimke: "Értesítés",
        icon: Bell,
      },
    ],
  },
  munkaltato: {
    cimSzoveg: "Munkáltató",
    elemek: [
      {
        href: "/munkaltato",
        cimke: "Áttekintés",
        rovidCimke: "Kezdőlap",
        icon: Home,
      },
      {
        href: "/munkaltato/poziciok",
        cimke: "Pozícióim",
        rovidCimke: "Pozíciók",
        icon: Briefcase,
      },
      { href: "/munkaltato/kereses", cimke: "Keresés", icon: Search },
      {
        href: "/munkaltato/ertesitesek",
        cimke: "Értesítések",
        rovidCimke: "Értesítés",
        icon: Bell,
      },
    ],
  },
};

export function AppNav({ valtozat }: { valtozat: Valtozat }) {
  const { cimSzoveg, elemek } = NAVIGACIO[valtozat];
  const szekciok = elemek.filter((e) => !e.fiok);
  const fiokElemek = elemek.filter((e) => e.fiok);
  const utvonal = usePathname();
  const aktivE = (href: string) =>
    utvonal === href || (href !== "/" && utvonal.startsWith(`${href}/`));

  return (
    <>
      {/* Asztali — felső sáv, tengerkéken.
          A fehér szöveg mért kontrasztja a mélykéken 11,8:1 — ugyanaz a szín
          és ugyanaz az arány, mint a láblécnél. */}
      <nav
        aria-label="Fő navigáció"
        className="melykek-sav sticky top-0 z-20 hidden backdrop-blur md:block"
      >
        <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-6 px-6">
          <Link
            href="/"
            className="text-body font-semibold tracking-tight text-white"
          >
            Munkaerőpiac
            <span className="ml-2 text-caption font-normal text-white/60">
              {cimSzoveg}
            </span>
          </Link>
          <ul className="flex items-center gap-1">
            {szekciok.map(({ href, cimke, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={aktivE(href) ? "page" : undefined}
                  className={`inline-flex h-10 items-center gap-2 rounded-md px-3
                              text-body-sm font-medium transition-colors duration-150
                              ease-out hover:bg-white/10 hover:text-white ${
                                aktivE(href)
                                  ? "text-white underline decoration-2 underline-offset-[10px]"
                                  : "text-white/75"
                              }`}
                >
                  <Icon className="size-4" aria-hidden />
                  {cimke}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/ugyfelszolgalat"
              className="inline-flex h-10 items-center gap-2 rounded-md px-3
                         text-body-sm font-medium text-white/75
                         transition-colors duration-150 ease-out
                         hover:bg-white/10 hover:text-white"
            >
              <LifeBuoy className="size-4" aria-hidden />
              Ügyfélszolgálat
            </Link>
            {fiokElemek.map(({ href, cimke, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={aktivE(href) ? "page" : undefined}
                className={`inline-flex h-10 items-center gap-2 rounded-md px-3
                            text-body-sm font-medium transition-colors duration-150
                            ease-out hover:bg-white/10 hover:text-white ${
                              aktivE(href)
                                ? "text-white underline decoration-2 underline-offset-[10px]"
                                : "text-white/75"
                            }`}
              >
                <Icon className="size-4" aria-hidden />
                {cimke}
              </Link>
            ))}
            <form action="/api/kilepes" method="post">
              <button
                type="submit"
                className="h-10 rounded-md px-3 text-body-sm font-medium
                           text-white/75 transition-colors duration-150
                           ease-out hover:bg-white/10 hover:text-white"
              >
                Kilépés
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* Mobil — alsó fix sáv */}
      <nav
        aria-label="Fő navigáció"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border-subtle
                   bg-surface-elevated md:hidden"
        style={{ boxShadow: "0 -8px 24px rgba(9,11,12,0.06)" }}
      >
        <ul className="flex">
          {elemek.map(({ href, cimke, rovidCimke, icon: Icon }) => (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={aktivE(href) ? "page" : undefined}
                className={`flex h-14 flex-col items-center justify-center gap-1
                            transition-colors duration-150 ease-out ${
                              aktivE(href)
                                ? "text-accent-primary"
                                : "text-text-secondary"
                            }`}
              >
                <Icon className="size-5" aria-hidden />
                <span className="text-overline font-medium">
                  {rovidCimke ?? cimke}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
