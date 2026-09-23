"use client";

import { Suspense } from "react";
import Link from "@/components/hivatkozas";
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
import { Nyelvvalaszto } from "@/components/nyelvvalaszto";
import { nyelvNelkul } from "@/lib/i18n/beallitas";
import { useNyelv, useUtvonal } from "@/lib/i18n/kliens";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * AppNav — DESIGN.md 5. szakasz.
 * Mobilon alsó fix sáv (hüvelykujjal elérhető), asztalin felső sáv.
 * Az aktív elemet aláhúzás / akcentusszín jelöli, nem háttér — így napfényben
 * is látszik. Ikon soha nem áll címke nélkül.
 *
 * ## A sorrend a termékmodellt követi
 *
 * A ReadyMatch **fordított keresés**: a jelöltet megtalálják.
 *
 * - **Jelölt:** a *Profilom* a második pont, nem egy fiókbeállítás a sarokban
 *   — az új modellben a profil maga az, ami a munkáltatót elhozza. Az
 *   *Értesítések* utána jön, mert oda érkezik a hír, ha megtalálták. A
 *   böngészés és a jelentkezés megmaradt, de hátrébb került.
 * - **Munkáltató:** a *Jelöltkeresés* a második pont — ezért fizet. A saját
 *   hirdetései mellékút.
 *
 * Az ikonok itt, a kliensoldalon dőlnek el: a Lucide-komponensek függvények,
 * azokat nem lehet szerverkomponensből propként átadni. A szövegek viszont
 * a szervertől jönnek, propként.
 */

type Valtozat = "jelolt" | "munkaltato";
type NavElem = {
  href: string;
  cimke: string;
  /** Az alsó sávban öt elem fér ki — ott rövidebb felirat kell. */
  rovidCimke?: string;
  icon: LucideIcon;
};

export type AppNavSzovegek = {
  marka: string;
  nav: Szotar["kozos"]["nav"];
  ugyfelszolgalat: string;
  kilepes: string;
  nyelv: string;
};

function elemek(valtozat: Valtozat, n: AppNavSzovegek["nav"]): NavElem[] {
  if (valtozat === "jelolt") {
    const j = n.jelolt;
    return [
      { href: "/jelolt", cimke: j.attekintes, rovidCimke: j.attekintesRovid, icon: Home },
      { href: "/jelolt/profil", cimke: j.profil, rovidCimke: j.profilRovid, icon: UserRound },
      { href: "/jelolt/ertesitesek", cimke: j.ertesitesek, rovidCimke: j.ertesitesekRovid, icon: Bell },
      { href: "/munkalehetosegek", cimke: j.munkak, icon: Search },
      { href: "/jelolt/jelentkezeseim", cimke: j.jelentkezeseim, rovidCimke: j.jelentkezeseimRovid, icon: Inbox },
    ];
  }
  const m = n.munkaltato;
  return [
    { href: "/munkaltato", cimke: m.attekintes, rovidCimke: m.attekintesRovid, icon: Home },
    { href: "/munkaltato/kereses", cimke: m.kereses, rovidCimke: m.keresesRovid, icon: Search },
    { href: "/munkaltato/poziciok", cimke: m.poziciok, rovidCimke: m.poziciokRovid, icon: Briefcase },
    { href: "/munkaltato/ertesitesek", cimke: m.ertesitesek, rovidCimke: m.ertesitesekRovid, icon: Bell },
  ];
}

export function AppNav({
  valtozat,
  szovegek,
}: {
  valtozat: Valtozat;
  szovegek: AppNavSzovegek;
}) {
  const lista = elemek(valtozat, szovegek.nav);
  const szerep = szovegek.nav[valtozat].szerep;
  const u = useUtvonal();
  const nyelv = useNyelv();

  // Az aktív pontot nyelvi előtag nélkül nézzük: `/en/jelolt` ugyanaz a pont,
  // mint `/jelolt`.
  const { ut } = nyelvNelkul(usePathname() || "/");
  const gyoker = lista[0].href;
  const aktivE = (href: string) =>
    ut === href || (href !== gyoker && ut.startsWith(`${href}/`));

  return (
    <>
      {/* Asztali — felső sáv, tengerkéken. A fehér szöveg mért kontrasztja a
          mélykéken 11,8:1 — ugyanaz a szín és arány, mint a láblécnél.

          1024px-től, nem 768-tól: ukránul a sor természetes szélessége
          ~1070px, tableten a lap oldalra görgethetővé vált tőle. Tableten
          ezért az alsó fix sáv fut, mint telefonon. 1280px alatt a szerepkör
          felirata és a menüpontok ikonja elmarad, az ügyfélszolgálatnak csak
          az ikonja marad — így ukránul is egy sorba fér. */}
      <nav
        aria-label={szovegek.nav.fo}
        className="melykek-sav sticky top-0 z-20 hidden backdrop-blur lg:block"
      >
        <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-6 px-6">
          <Link
            href={u("/")}
            className="text-body font-semibold tracking-tight text-white"
          >
            {szovegek.marka}
            <span className="ml-2 hidden text-caption font-normal text-white/60 xl:inline">
              {szerep}
            </span>
          </Link>
          <ul className="flex items-center gap-1">
            {lista.map(({ href, cimke, icon: Icon }) => {
              const aktiv = aktivE(href);
              return (
                <li key={href}>
                  <Link
                    href={u(href)}
                    aria-current={aktiv ? "page" : undefined}
                    className={`inline-flex h-10 items-center gap-2 rounded-md px-3
                                text-body-sm font-medium transition-colors duration-150
                                ease-out hover:bg-white/10 hover:text-white ${
                                  aktiv
                                    ? "text-white underline decoration-2 underline-offset-[10px]"
                                    : "text-white/75"
                                }`}
                  >
                    <Icon className="hidden size-4 xl:block" aria-hidden />
                    {cimke}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-1">
            <Link
              href={u("/ugyfelszolgalat")}
              aria-label={szovegek.ugyfelszolgalat}
              title={szovegek.ugyfelszolgalat}
              className="inline-flex h-10 items-center gap-2 rounded-md px-3
                         text-body-sm font-medium text-white/75
                         transition-colors duration-150 ease-out
                         hover:bg-white/10 hover:text-white"
            >
              <LifeBuoy className="size-4" aria-hidden />
              <span className="hidden xl:inline">{szovegek.ugyfelszolgalat}</span>
            </Link>
            <form action="/api/kilepes" method="post">
              <input type="hidden" name="nyelv" value={nyelv} />
              <button
                type="submit"
                className="h-10 rounded-md px-3 text-body-sm font-medium
                           text-white/75 transition-colors duration-150
                           ease-out hover:bg-white/10 hover:text-white"
              >
                {szovegek.kilepes}
              </button>
            </form>
            {/* Mint a publikus fejlécben: a nyelv a sor végén, elválasztva. */}
            <span aria-hidden className="mx-2 h-6 w-px bg-white/20" />
            <Suspense fallback={null}>
              <Nyelvvalaszto cimke={szovegek.nyelv} />
            </Suspense>
          </div>
        </div>
      </nav>

      {/* Mobil — alsó fix sáv */}
      <nav
        aria-label={szovegek.nav.fo}
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border-subtle
                   bg-surface-elevated lg:hidden"
        style={{ boxShadow: "0 -8px 24px rgba(9,11,12,0.06)" }}
      >
        <ul className="flex">
          {lista.map(({ href, cimke, rovidCimke, icon: Icon }) => {
            const aktiv = aktivE(href);
            return (
              <li key={href} className="flex-1">
                <Link
                  href={u(href)}
                  aria-current={aktiv ? "page" : undefined}
                  className={`flex h-14 flex-col items-center justify-center gap-1
                              transition-colors duration-150 ease-out ${
                                aktiv ? "text-accent-primary" : "text-text-secondary"
                              }`}
                >
                  <Icon className="size-5 shrink-0" aria-hidden />
                  {/* Az ukrán és az angol felirat hosszabb a magyarnál: egy
                      360 px-es telefonon egy hely 72 px, a „Сповіщення" 71.
                      Ha nem fér ki, két sorba törik elválasztással — nem lóg ki. */}
                  <span className="max-w-full text-center text-overline font-medium leading-tight hyphens-auto [overflow-wrap:anywhere]">
                    {rovidCimke ?? cimke}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
