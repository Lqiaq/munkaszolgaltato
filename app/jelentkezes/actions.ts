"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jelentkezesek, poziciok } from "@/lib/schema";
import { aktualisSzotar } from "@/lib/i18n";

export type JelentkezesAllapot =
  | { ok?: boolean; hiba?: string; mar?: boolean }
  | undefined;

/**
 * Jelentkezés egy pozícióra.
 *
 * A termék fő útja: a jelölt böngész, és jelentkezik — a profiljától
 * függetlenül, bárhova. A profil nem kapuőr, hanem az, amiből a munkáltató
 * oldalán a rangsor készül.
 */
export async function jelentkezem(
  _elozo: JelentkezesAllapot,
  adat: FormData
): Promise<JelentkezesAllapot> {
  const { t } = await aktualisSzotar();

  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo || felhasznalo.role !== "jelolt") {
    return { hiba: t.allasok.jelentkezesGomb.hibak.nemJelolt };
  }

  const pozicioId = adat.get("pozicioId");
  if (typeof pozicioId !== "string" || !pozicioId) {
    return { hiba: t.allasok.jelentkezesGomb.hibak.hianyzikPozicio };
  }

  const z = await db
    .select({ id: poziciok.id })
    .from(poziciok)
    .where(and(eq(poziciok.id, pozicioId), eq(poziciok.publikus, true)))
    .get();
  if (!z) return { hiba: t.allasok.jelentkezesGomb.hibak.nemElerheto };

  const mar = await db
    .select({ id: jelentkezesek.id })
    .from(jelentkezesek)
    .where(
      and(
        eq(jelentkezesek.pozicioId, pozicioId),
        eq(jelentkezesek.jeloltId, felhasznalo.id)
      )
    )
    .get();
  if (mar) return { ok: true, mar: true };

  const uzenet = adat.get("uzenet");
  await db.insert(jelentkezesek).values({
    id: randomUUID(),
    pozicioId,
    jeloltId: felhasznalo.id,
    uzenet: typeof uzenet === "string" && uzenet.trim() ? uzenet.trim() : null,
    allapot: "uj",
    createdAt: Date.now(),
  });

  revalidatePath(`/munkalehetosegek/${pozicioId}`);
  revalidatePath("/jelolt/jelentkezeseim");
  revalidatePath("/jelolt");
  return { ok: true };
}
