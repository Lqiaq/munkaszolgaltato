import { Bookmark } from "lucide-react";
import { EmptyState } from "@/components/ui/surfaces";
import { MunkaltatoFej } from "@/components/ui/munkaltato-fej";
import { ButtonLink } from "@/components/ui/button";

export default function MentettOldal() {
  return (
    <div className="flex flex-col gap-8">
      <MunkaltatoFej
        hol="Mentett"
        cim="Mentett keresések"
        leiras="Ha elmentesz egy keresést, szólunk, amint új jelölt illeszkedik rá."
      />
      <EmptyState
        icon={Bookmark}
        cim="Nincs mentett keresésed"
        leiras="Állítsd be a szűrőket a keresésben, és mentsd el. Az értesítés az Ü3 ütemben készül el."
      >
        <ButtonLink href="/munkaltato/kereses" variant="secondary">
          Irány a keresés
        </ButtonLink>
      </EmptyState>
    </div>
  );
}
