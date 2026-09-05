import { redirect } from "next/navigation";
import { AppNav } from "@/components/app-nav";
import { PublicFooter } from "@/components/public-header";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";

export default async function MunkaltatoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo) redirect("/belepes");
  if (felhasznalo.role !== "munkaltato") redirect(kezdolap(felhasznalo.role));

  return (
    <>
      <AppNav valtozat="munkaltato" />
      {/* pb-14 mobilon: az alsó fix navigáció (56px) alá ne csússzon a lábléc */}
      <div className="pb-14 md:pb-0">
        <main className="mx-auto max-w-[1180px] px-4 pb-16 pt-8 md:px-6 md:pb-20">
          {children}
        </main>
        <PublicFooter />
      </div>
    </>
  );
}
