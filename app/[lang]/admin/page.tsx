import type { Metadata } from "next";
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
  if (!felhasznalo) await atiranyit("/belepes");
  if (felhasznalo!.role !== "admin") await atiranyit(kezdolap(felhasznalo!.role));

  const { t } = await aktualisSzotar();
  const a = t.munkaltato.admin;

  const osszes = await db.select().from(users).all();
  const cegek = await db.select().from(munkaltatoProfilok).all();
  const kuldott = await db.select().from(ajanlatok).all();

  const mutatok = [
    { cimke: a.mutatok.jelolt, ertek: osszes.filter((u) => u.role === "jelolt").length, icon: Users },
    { cimke: a.mutatok.munkaltato, ertek: cegek.length, icon: Building2 },
    { cimke: a.mutatok.ajanlat, ertek: kuldott.length, icon: Send },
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
