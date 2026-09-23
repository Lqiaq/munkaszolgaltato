"use server";

import { atiranyit } from "@/lib/i18n/atiranyit";
import { aktualisSzotar } from "@/lib/i18n";
import { tobbes } from "@/lib/i18n/sablon";
import type { Szotar } from "@/lib/i18n/szotar/hu";
import { z } from "zod";
import {
  felhasznaloEmailAlapjan,
  felhasznaloLetrehoz,
  biztonsagosUtvonal,
  hitelesit,
  kezdolap,
  munkamenetIndit,
  type Szerep,
} from "@/lib/auth";
import { db } from "@/lib/db";
import { JELSZO_MAX, jelszoErtekel } from "@/lib/jelszo-erosseg";
import {
  SZABALYOK,
  kliensIp,
  korlatozva,
  nullaz,
  rogzit,
} from "@/lib/korlatozas";
import { telefonNormalizal } from "@/lib/telefon";
import { jeloltProfilok, munkaltatoProfilok } from "@/lib/schema";

export type UrlapAllapot = { hiba?: string } | undefined;

/**
 * A belépés Zod-sémája. Gyárfüggvény, mert a hibaüzenetek a szótárból jönnek,
 * a szótár pedig csak kéréskor (a látogató nyelvén) érhető el.
 */
function belepesSema(t: Szotar) {
  return z.object({
    email: z.string().trim().max(254).email(t.hitelesites.validacio.emailHibas),
    jelszo: z.string().min(1, t.hitelesites.validacio.jelszoKotelezo).max(JELSZO_MAX * 4),
  });
}

export async function belepes(
  _elozo: UrlapAllapot,
  adat: FormData
): Promise<UrlapAllapot> {
  const { nyelv, t } = await aktualisSzotar();

  const ellenorzott = belepesSema(t).safeParse({
    email: adat.get("email"),
    jelszo: adat.get("jelszo"),
  });

  if (!ellenorzott.success) {
    return { hiba: ellenorzott.error.issues[0].message };
  }

  const { email, jelszo } = ellenorzott.data;
  const ip = await kliensIp();
  const parok = [
    [SZABALYOK.belepesEmail, email],
    [SZABALYOK.belepesIp, ip],
  ] as const;

  // A korlátot a bcrypt ELŐTT nézzük: a lezárt fióknál a támadó ne égethessen
  // szerveridőt a hash-összehasonlításra.
  const varas = await korlatozva([...parok]);
  if (varas !== null) return { hiba: tobbes(nyelv, varas, t.hitelesites.korlat.varj) };

  const felhasznalo = await hitelesit(email, jelszo);

  // Ugyanaz az üzenet hibás e-mailre és hibás jelszóra — így nem derül ki,
  // hogy egy adott cím regisztrálva van-e. A válaszidő is azonos (`hitelesit`).
  if (!felhasznalo) {
    await rogzit([...parok]);
    return { hiba: t.hitelesites.validacio.hibasBelepes };
  }

  await nullaz(SZABALYOK.belepesEmail, email);
  await munkamenetIndit(felhasznalo.id);

  // Ha védett oldalról irányítottuk ide, oda visszük vissza.
  const tovabb = biztonsagosUtvonal(adat.get("tovabb"));
  await atiranyit(tovabb ?? kezdolap(felhasznalo.role));
}

/**
 * A regisztráció Zod-sémája. Gyárfüggvény, mert a hibaüzenetek a szótárból
 * jönnek, a szótár pedig csak kéréskor (a látogató nyelvén) érhető el.
 */
function regisztracioSema(t: Szotar) {
  return z.object({
    szerep: z.enum(["jelolt", "munkaltato"]),
    nev: z.string().trim().min(2, t.hitelesites.validacio.nevKotelezo).max(120),
    email: z.string().trim().max(254).email(t.hitelesites.validacio.emailHibas),
    /**
     * Nem kötelező, de ha megadják, legyen valódi.
     * A `transform` egyben egységesíti is a tárolt alakot.
     */
    telefon: z
      .string()
      .trim()
      .max(30, t.kozos.telefon.hiba)
      .transform((v) => telefonNormalizal(v))
      .refine((v): v is string => v !== null, t.kozos.telefon.hiba)
      .optional(),
    jelszo: z.string(),
    cegnev: z.string().trim().max(200).optional(),
  });
}

export async function regisztracio(
  _elozo: UrlapAllapot,
  adat: FormData
): Promise<UrlapAllapot> {
  const { nyelv, t } = await aktualisSzotar();

  const ellenorzott = regisztracioSema(t).safeParse({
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

  if (szerep === "munkaltato" && !cegnev) {
    return { hiba: t.hitelesites.validacio.cegnevKotelezo };
  }

  const ertekeles = jelszoErtekel(jelszo, [nev, email]);
  if (!ertekeles.ok) return { hiba: t.hitelesites.jelszoErosseg.hibak[ertekeles.hibak[0]] };

  // A regisztráció korlátja IP-címre szól. Két okból: tömeges álfiók-gyártás
  // ellen, és mert az alábbi „már van fiók" üzenet elárulja, hogy egy cím
  // regisztrált-e — a korlát ezt a lekérdezést teszi lassúvá.
  const ip = await kliensIp();
  const varas = await korlatozva([[SZABALYOK.regisztracioIp, ip]]);
  if (varas !== null) return { hiba: tobbes(nyelv, varas, t.hitelesites.korlat.varj) };
  await rogzit([[SZABALYOK.regisztracioIp, ip]]);

  if (await felhasznaloEmailAlapjan(email)) {
    return { hiba: t.hitelesites.validacio.mailVanMarFiok };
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
      cegnev: cegnev!,
      updatedAt: most,
    });
  }

  await munkamenetIndit(userId);

  const tovabb = biztonsagosUtvonal(adat.get("tovabb"));
  await atiranyit(tovabb ?? kezdolap(szerep));
}
