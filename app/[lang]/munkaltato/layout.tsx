import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";
import { nyelvVagyAlap, utvonal } from "@/lib/i18n/beallitas";

export const metadata: Metadata = {
  // Belépés mögötti tartalom — a keresőben semmi keresnivalója.
  robots: { index: false, follow: false },
};

export default async function MunkaltatoLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo) redirect(utvonal(nyelv, "/belepes"));
  if (felhasznalo.role !== "munkaltato") {
    redirect(utvonal(nyelv, kezdolap(felhasznalo.role)));
  }

  return (
    <>
      <PublicHeader />
      {/* pb-14 mobilon: az alsó fix navigáció (56px) alá ne csússzon a lábléc */}
      <div className="pb-14 lg:pb-0">
        <main className="mx-auto max-w-[1180px] px-4 pb-16 pt-8 md:px-6 md:pb-20">
          {children}
        </main>
        <PublicFooter />
      </div>
    </>
  );
}
