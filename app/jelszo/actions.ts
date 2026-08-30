"use server";

import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { jelszoTokenek, sessions, users } from "@/lib/schema";
import { felhasznaloEmailAlapjan, jelszotHashel } from "@/lib/auth";

const ERVENYES_PERC = 60;

/** A tokent csak hashelve tároljuk — adatbázis-szivárgásból ne lehessen fiókot átvenni. */
function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export type KeresAllapot =
  | { kesz: true; fejlesztoiLink?: string }
  | { hiba: string }
  | undefined;

const emailSema = z.string().email("Ez nem érvényes e-mail-cím.");

export async function jelszoEmlekezteto(
  _elozo: KeresAllapot,
  adat: FormData
): Promise<KeresAllapot> {
  const ellenorzott = emailSema.safeParse(adat.get("email"));
  if (!ellenorzott.success) {
    return { hiba: ellenorzott.error.issues[0].message };
  }

  const felhasznalo = await felhasznaloEmailAlapjan(
    ellenorzott.data.toLowerCase().trim()
  );

  // Akkor is „sikert" jelzünk, ha nincs ilyen fiók — különben ki lehetne
  // deríteni, hogy egy adott cím regisztrálva van-e.
  if (!felhasznalo) return { kesz: true };

  const token = randomBytes(32).toString("hex");
  await db.insert(jelszoTokenek).values({
    tokenHash: tokenHash(token),
    userId: felhasznalo.id,
    expiresAt: Date.now() + ERVENYES_PERC * 60 * 1000,
  });

  // ⚠️ E-mail-küldés még nincs (Ü4). Amíg nincs, fejlesztői módban kiírjuk a
  // linket a képernyőre, hogy tesztelhető legyen. Éles környezetben SOHA —
  // ott ez fiókátvételi sebezhetőség lenne.
  if (process.env.NODE_ENV !== "production") {
    return { kesz: true, fejlesztoiLink: `/uj-jelszo?token=${token}` };
  }
  return { kesz: true };
}

export type UjJelszoAllapot = { hiba: string } | { kesz: true } | undefined;

const ujJelszoSema = z
  .object({
    token: z.string().min(1, "Hiányzik a token."),
    jelszo: z.string().min(8, "A jelszó legyen legalább 8 karakter."),
    jelszoMegint: z.string(),
  })
  .refine((d) => d.jelszo === d.jelszoMegint, {
    message: "A két jelszó nem egyezik.",
  });

export async function ujJelszoBeallit(
  _elozo: UjJelszoAllapot,
  adat: FormData
): Promise<UjJelszoAllapot> {
  const ellenorzott = ujJelszoSema.safeParse({
    token: adat.get("token"),
    jelszo: adat.get("jelszo"),
    jelszoMegint: adat.get("jelszoMegint"),
  });
  if (!ellenorzott.success) {
    return { hiba: ellenorzott.error.issues[0].message };
  }

  const { token, jelszo } = ellenorzott.data;

  const sor = await db
    .select()
    .from(jelszoTokenek)
    .where(
      and(
        eq(jelszoTokenek.tokenHash, tokenHash(token)),
        eq(jelszoTokenek.felhasznaltE, false),
        gt(jelszoTokenek.expiresAt, Date.now())
      )
    )
    .get();

  if (!sor) {
    return {
      hiba: "Ez a link már lejárt vagy fel lett használva. Kérj újat.",
    };
  }

  await db
    .update(users)
    .set({ passwordHash: await jelszotHashel(jelszo) })
    .where(eq(users.id, sor.userId));

  await db
    .update(jelszoTokenek)
    .set({ felhasznaltE: true })
    .where(eq(jelszoTokenek.tokenHash, sor.tokenHash));

  // Jelszóváltás után minden korábbi munkamenet érvénytelen — ha valaki
  // idegen eszközön bent maradt, most kiesik.
  await db.delete(sessions).where(eq(sessions.userId, sor.userId));

  return { kesz: true };
}
