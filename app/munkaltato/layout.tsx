import { redirect } from "next/navigation";
import { AppNav, AppFooter } from "@/components/app-nav";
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
      <main className="mx-auto max-w-[1180px] px-4 pb-20 pt-8 md:px-6 md:pb-16">
        {children}
        <AppFooter />
      </main>
    </>
  );
}
