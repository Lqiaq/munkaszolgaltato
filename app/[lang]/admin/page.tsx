import type { Metadata } from "next";
import { eq, sql } from "drizzle-orm";
import { atiranyit } from "@/lib/i18n/atiranyit";
import { Users, Building2, Send } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/surfaces";
import { belepettFelhasznalo, kezdolap } from "@/lib/auth";
import { db } from "@/lib/db";
import { users, munkaltatoProfilok, ajanlatok } from "@/lib/schema";
import { aktualisSzotar } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await aktualisSzotar();
  return { title: t.munkaltato.admin.meta.cim };
}

export default async function AdminOldal() {
  const felhasznalo = await belepettFelhasznalo();
  // `return`: az `await atiranyit()` után a TypeScript nem szűkíti a típust.
  if (!felhasznalo) return atiranyit("/belepes");
  if (felhasznalo.role !== "admin") return atiranyit(kezdolap(felhasznalo.role));

  const { t } = await aktualisSzotar();
  const a = t.munkaltato.admin;

  // Csak a darabszám kell — a sorokat nem töltjük be.
  const darab = { darab: sql<number>`count(*)` };
  const [jeloltek, cegek, kuldott] = await Promise.all([
    db.select(darab).from(users).where(eq(users.role, "jelolt")).get(),
    db.select(darab).from(munkaltatoProfilok).get(),
    db.select(darab).from(ajanlatok).get(),
  ]);

  const mutatok = [
    { cimke: a.mutatok.jelolt, ertek: jeloltek?.darab ?? 0, icon: Users },
    { cimke: a.mutatok.munkaltato, ertek: cegek?.darab ?? 0, icon: Building2 },
    { cimke: a.mutatok.ajanlat, ertek: kuldott?.darab ?? 0, icon: Send },
  ];

  return (
    <main className="mx-auto max-w-[1180px] px-4 py-8 md:px-6">
      <SectionTitle cim={a.cim} leiras={a.leiras} />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {mutatok.map(({ cimke, ertek, icon: Icon }) => (
          <Card key={cimke}>
            <Icon className="size-5 text-text-tertiary" aria-hidden />
            <p className="mt-4 text-h1 font-semibold tabular-nums">{ertek}</p>
            <p className="mt-1 text-body-sm text-text-secondary">{cimke}</p>
          </Card>
        ))}
      </div>
    </main>
  );
}
