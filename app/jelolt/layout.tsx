import { redirect } from "next/navigation";
import { AppNav } from "@/components/app-nav";
import { PublicFooter } from "@/components/public-header";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";

/**
 * A jelölti felület kerete.
 *
 * A `main` **nincs a tartalomoszlopra szorítva** — ugyanúgy, ahogy a publikus
 * oldalakon. A szélességet az egyes oldalak adják meg (`mx-auto max-w-[1180px]`),
 * így az áttekintő fejrésze ki tud futni a képernyő széléig, a hero-háttérrel
 * együtt. Ha a keret szorítana, a fotó mellett fehér sáv maradna, és a belépett
 * oldal megint másik terméknek látszana.
 *
 * A lábléc a `main`-en **kívül** van, teljes szélességben — ez ugyanaz a mélykék
 * lábléc, ami a publikus oldalakon zárja a lapot.
 */
export default async function JeloltLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo) redirect("/belepes");
  if (felhasznalo.role !== "jelolt") redirect(kezdolap(felhasznalo.role));

  return (
    <>
      <AppNav valtozat="jelolt" />
      {/* pb-14 mobilon: az alsó fix navigáció (56px) alá ne csússzon a lábléc */}
      <div className="pb-14 md:pb-0">
        <main>{children}</main>
        <PublicFooter />
      </div>
    </>
  );
}
