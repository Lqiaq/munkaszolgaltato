import type { Metadata } from "next";
import { Bookmark } from "lucide-react";
import { EmptyState } from "@/components/ui/surfaces";
import { MunkaltatoFej } from "@/components/ui/munkaltato-fej";
import { ButtonLink } from "@/components/ui/button";
import { aktualisSzotar } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await aktualisSzotar();
  return { title: t.munkaltato.mentett.meta.cim };
}

export default async function MentettOldal() {
  const { t } = await aktualisSzotar();
  const m = t.munkaltato.mentett;
  return (
    <div className="flex flex-col gap-8">
      <MunkaltatoFej hol={m.hol} cim={m.cim} leiras={m.leiras} />
      <EmptyState icon={Bookmark} cim={m.ures.cim} leiras={m.ures.leiras}>
        <ButtonLink href="/munkaltato/kereses" variant="secondary">
          {m.gomb}
        </ButtonLink>
      </EmptyState>
    </div>
  );
}
