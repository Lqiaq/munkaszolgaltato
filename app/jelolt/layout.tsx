import { redirect } from "next/navigation";
import { AppNav, AppFooter } from "@/components/app-nav";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";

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
      {/* pb-20 mobilon: az alsó fix navigáció alá ne csússzon a tartalom */}
      <main className="mx-auto max-w-[1180px] px-4 pb-20 pt-8 md:px-6 md:pb-16">
        {children}
        <AppFooter />
      </main>
    </>
  );
}
