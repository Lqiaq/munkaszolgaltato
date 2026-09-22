import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";
import { nyelvVagyAlap, utvonal } from "@/lib/i18n/beallitas";

/**
 * A jelölti felület kerete.
 *
 * A `main` **nincs a tartalomoszlopra szorítva** — ugyanúgy, ahogy a publikus
 * oldalakon. A szélességet az egyes oldalak adják meg (`mx-auto max-w-[1180px]`),
 * így az áttekintő fejrésze ki tud futni a képernyő széléig, a hero-háttérrel
 * együtt.
 *
 * A fejléc a `PublicHeader` — belépve az maga adja át a helyét az `AppNav`-nak,
 * így a menü egyetlen helyen dől el. A lábléc a `main`-en **kívül** van, teljes
 * szélességben.
 */

export const metadata: Metadata = {
  // Belépés mögötti tartalom — a keresőben semmi keresnivalója.
  robots: { index: false, follow: false },
};

export default async function JeloltLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo) redirect(utvonal(nyelv, "/belepes"));
  if (felhasznalo.role !== "jelolt") {
    redirect(utvonal(nyelv, kezdolap(felhasznalo.role)));
  }

  return (
    <>
      <PublicHeader />
      {/* pb-14 mobilon: az alsó fix navigáció (56px) alá ne csússzon a lábléc */}
      <div className="pb-14 md:pb-0">
        <main>{children}</main>
        <PublicFooter />
      </div>
    </>
  );
}
