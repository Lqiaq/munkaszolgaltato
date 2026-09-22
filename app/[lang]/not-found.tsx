import { SearchX } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { ButtonLink } from "@/components/ui/button";
import { aktualisSzotar } from "@/lib/i18n";

export default async function NemTalalhato() {
  const { t } = await aktualisSzotar();
  return (
    <>
      <PublicHeader />
      <main className="mx-auto flex min-h-[60vh] max-w-[640px] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <SearchX className="size-10 text-text-tertiary" aria-hidden />
        <h1 className="text-h1 font-semibold tracking-tight text-balance">
          {t.kozos.nemTalalhato.cim}
        </h1>
        <p className="max-w-[48ch] text-body text-text-secondary">
          {t.kozos.nemTalalhato.leiras}
        </p>
        <ButtonLink href="/" size="lg" pill>
          {t.kozos.gombok.visszaFooldalra}
        </ButtonLink>
      </main>
      <PublicFooter />
    </>
  );
}
