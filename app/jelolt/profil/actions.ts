"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";

export type MentesAllapot = { ok?: boolean; hiba?: string } | undefined;

function szam(ertek: FormDataEntryValue | null): number | null {
  if (ertek === null || ertek === "") return null;
  const n = Number(ertek);
  return Number.isFinite(n) ? n : null;
}

function szoveg(ertek: FormDataEntryValue | null): string | null {
  const s = typeof ertek === "string" ? ertek.trim() : "";
  return s === "" ? null : s;
}

export async function profilMentes(
  _elozo: MentesAllapot,
  adat: FormData
): Promise<MentesAllapot> {
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo || felhasznalo.role !== "jelolt") {
    return { hiba: "Lépj be újra." };
  }

  await db
    .update(jeloltProfilok)
    .set({
      szakma: szoveg(adat.get("szakma")),
      erdeklodesiSzakmak: szoveg(adat.get("erdeklodesiSzakmak")),
      tapasztalatEv: szam(adat.get("tapasztalatEv")),
      megye: szoveg(adat.get("megye")),
      telepules: szoveg(adat.get("telepules")),
      berigenyMin: szam(adat.get("berigenyMin")),
      bejarasKm: szam(adat.get("bejarasKm")),
      vallalSzallast: adat.get("vallalSzallast") === "on",
      vallalMuszakot: adat.get("vallalMuszakot") === "on",
      mikortol: szoveg(adat.get("mikortol")),
      jogositvanyok: szoveg(adat.get("jogositvanyok")),
      bemutatkozas: szoveg(adat.get("bemutatkozas")),
      updatedAt: Date.now(),
    })
    .where(eq(jeloltProfilok.userId, felhasznalo.id));

  revalidatePath("/jelolt");
  revalidatePath("/jelolt/profil");
  return { ok: true };
}

/**
 * Láthatóság ki/be. A főoldal azt ígéri, hogy „te döntöd el, ki lát" —
 * ez váltja be. Kikapcsolva a profil megmarad, csak egyetlen keresésben
 * sem jelenik meg.
 */
export async function lathatosagValt(lathato: boolean) {
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo || felhasznalo.role !== "jelolt") return;

  await db
    .update(jeloltProfilok)
    .set({ lathato, updatedAt: Date.now() })
    .where(eq(jeloltProfilok.userId, felhasznalo.id));

  revalidatePath("/jelolt");
  revalidatePath("/jelolt/profil");
}
