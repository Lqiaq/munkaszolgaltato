"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import {
  felhasznaloEmailAlapjan,
  felhasznaloLetrehoz,
  biztonsagosUtvonal,
  jelszotEllenoriz,
  kezdolap,
  munkamenetIndit,
  type Szerep,
} from "@/lib/auth";
import { db } from "@/lib/db";
import { TELEFON_HIBA, telefonNormalizal } from "@/lib/telefon";
import { jeloltProfilok, munkaltatoProfilok } from "@/lib/schema";

export type UrlapAllapot = { hiba?: string } | undefined;

const belepesSema = z.object({
  email: z.string().email("Ez nem érvényes e-mail-cím."),
  jelszo: z.string().min(1, "Add meg a jelszavad."),
});

export async function belepes(
  _elozo: UrlapAllapot,
  adat: FormData
): Promise<UrlapAllapot> {
  const ellenorzott = belepesSema.safeParse({
    email: adat.get("email"),
    jelszo: adat.get("jelszo"),
  });

  if (!ellenorzott.success) {
    return { hiba: ellenorzott.error.issues[0].message };
  }

  const felhasznalo = await felhasznaloEmailAlapjan(
    ellenorzott.data.email.toLowerCase().trim()
  );

  // Ugyanaz az üzenet hibás e-mailre és hibás jelszóra — így nem derül ki,
  // hogy egy adott cím regisztrálva van-e.
  if (
    !felhasznalo ||
    !(await jelszotEllenoriz(ellenorzott.data.jelszo, felhasznalo.passwordHash))
  ) {
    return { hiba: "Hibás e-mail-cím vagy jelszó." };
  }

  await munkamenetIndit(felhasznalo.id);

  // Ha védett oldalról irányítottuk ide, oda visszük vissza.
  const tovabb = biztonsagosUtvonal(adat.get("tovabb"));
  redirect(tovabb ?? kezdolap(felhasznalo.role));
}

const regisztracioSema = z.object({
  szerep: z.enum(["jelolt", "munkaltato"]),
  nev: z.string().min(2, "Add meg a neved."),
  email: z.string().email("Ez nem érvényes e-mail-cím."),
  /**
   * Nem kötelező, de ha megadják, legyen valódi — eddig itt bármi átment.
   * A `transform` egyben egységesíti is a tárolt alakot.
   */
  telefon: z
    .string()
    .trim()
    .max(30, TELEFON_HIBA)
    .transform((v) => telefonNormalizal(v))
    .refine((v): v is string => v !== null, TELEFON_HIBA)
    .optional(),
  jelszo: z.string().min(8, "A jelszó legyen legalább 8 karakter."),
  cegnev: z.string().optional(),
});

export async function regisztracio(
  _elozo: UrlapAllapot,
  adat: FormData
): Promise<UrlapAllapot> {
  const ellenorzott = regisztracioSema.safeParse({
    szerep: adat.get("szerep"),
    nev: adat.get("nev"),
    email: adat.get("email"),
    telefon: adat.get("telefon") || undefined,
    jelszo: adat.get("jelszo"),
    cegnev: adat.get("cegnev") || undefined,
  });

  if (!ellenorzott.success) {
    return { hiba: ellenorzott.error.issues[0].message };
  }

  const { szerep, nev, email, telefon, jelszo, cegnev } = ellenorzott.data;

  if (szerep === "munkaltato" && !cegnev?.trim()) {
    return { hiba: "Add meg a cég nevét." };
  }

  if (await felhasznaloEmailAlapjan(email.toLowerCase().trim())) {
    return { hiba: "Ezzel az e-mail-címmel már van fiók. Lépj be helyette." };
  }

  const userId = await felhasznaloLetrehoz({
    email,
    jelszo,
    szerep: szerep as Szerep,
    nev,
    telefon,
  });

  const most = Date.now();
  if (szerep === "jelolt") {
    await db.insert(jeloltProfilok).values({ userId, updatedAt: most });
  } else {
    await db.insert(munkaltatoProfilok).values({
      userId,
      cegnev: cegnev!.trim(),
      updatedAt: most,
    });
  }

  await munkamenetIndit(userId);

  const tovabb = biztonsagosUtvonal(adat.get("tovabb"));
  redirect(tovabb ?? kezdolap(szerep));
}
