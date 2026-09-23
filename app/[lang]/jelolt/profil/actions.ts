"use server";

import { revalidatePath } from "next/cache";
import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok, users } from "@/lib/schema";
import { nyelvekTisztit } from "@/lib/nyelvtudas";
import { telefonNormalizal } from "@/lib/telefon";
import { aktualisSzotar } from "@/lib/i18n";
import type { Szotar } from "@/lib/i18n/szotar/hu";

type HibasMezo = "nev" | "email" | "telefon" | "szuletesiDatum";

export type MentesAllapot =
  | { ok?: boolean; hiba?: string; hibasMezo?: HibasMezo }
  | undefined;

/**
 * A profilkép felső határa bájtban.
 *
 * A böngésző 320×320-as JPEG-et küld (~30 kB), tehát ez bőven fölötte van —
 * a korlát arra való, hogy egy megkerült űrlap se tudjon megabájtokat
 * betölteni az adatbázisba.
 */
const KEP_MAX = 300_000;

/** Csak azt a három formátumot fogadjuk el, amit a böngésző elő tud állítani. */
const KEP_ELOTAG = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

/**
 * A személyes adatok ellenőrzése.
 *
 * Ez a második lépés a profilűrlapon. Külön van a szakmai résztől, mert más a
 * természete: itt egyetlen elgépelt karakter elérhetetlenné teszi a jelöltet,
 * ezért itt szigorúbban ellenőrzünk.
 *
 * Gyárfüggvény, mert a hibaüzenetek a szótárból jönnek — azokhoz a mentés
 * pillanatában, a látogató nyelvén ismert szótár kell.
 */
function szemelyesSema(t: Szotar) {
  const u = t.jelolt.profil.urlap;
  return z.object({
    nev: z
      .string()
      .trim()
      .min(2, u.nevRovidHiba)
      .max(80, u.nevTulHosszuHiba),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email(u.emailErvenytelenHiba),
    /**
     * A `transform` nem csak ellenőriz, egységesít is: ami átmegy, az már
     * `+36 30 123 4567` alakban kerül az adatbázisba.
     */
    telefon: z
      .string()
      .trim()
      .max(30, t.kozos.telefon.hiba)
      .transform((v) => telefonNormalizal(v))
      .refine((v): v is string => v !== null, t.kozos.telefon.hiba),
    /**
     * Születési dátum. Nem kötelező, de ha megadják, legyen valódi: a jövőbeli
     * és a 100 évnél régebbi dátum elgépelés, nem adat.
     */
    szuletesiDatum: z
      .string()
      .trim()
      .refine(
        (v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v),
        u.szuletesiDatumErvenytelenHiba
      )
      .refine((v) => {
        if (v === "") return true;
        const ev = Number(v.slice(0, 4));
        const most = new Date().getFullYear();
        return ev >= most - 100 && ev <= most - 14;
      }, u.szuletesiDatumEvHiba),
  });
}

/** A profilkép ellenőrzése. Üres string = nincs kép, ez érvényes. */
function fenykep(ertek: FormDataEntryValue | null): string | null {
  const s = typeof ertek === "string" ? ertek.trim() : "";
  if (s === "") return null;
  if (s.length > KEP_MAX || !KEP_ELOTAG.test(s)) return null;
  return s;
}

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
  const { t } = await aktualisSzotar();
  const felhasznalo = await belepettFelhasznalo();
  if (!felhasznalo || felhasznalo.role !== "jelolt") {
    return { hiba: t.jelolt.profil.urlap.belepesUjraHiba };
  }

  // 2. lépés: személyes adatok. Ezek a users táblában élnek, nem a profilban.
  const szemelyes = szemelyesSema(t).safeParse({
    nev: adat.get("nev") ?? "",
    email: adat.get("email") ?? "",
    telefon: adat.get("telefon") ?? "",
    szuletesiDatum: adat.get("szuletesiDatum") ?? "",
  });

  if (!szemelyes.success) {
    const elso = szemelyes.error.issues[0];
    return { hiba: elso.message, hibasMezo: elso.path[0] as HibasMezo };
  }

  // Az e-mail egyedi: enélkül a mentés adatbázishibával szállna el.
  if (szemelyes.data.email !== felhasznalo.email) {
    const foglalt = await db
      .select({ id: users.id })
      .from(users)
      .where(
        and(eq(users.email, szemelyes.data.email), ne(users.id, felhasznalo.id))
      )
      .get();
    if (foglalt) {
      return {
        hiba: t.jelolt.profil.urlap.emailFoglaltHiba,
        hibasMezo: "email",
      };
    }
  }

  await db
    .update(users)
    .set({
      nev: szemelyes.data.nev,
      email: szemelyes.data.email,
      telefon: szemelyes.data.telefon === "" ? null : szemelyes.data.telefon,
    })
    .where(eq(users.id, felhasznalo.id));

  // 1. lépés: szakmai adatok és feltételek.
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
      vegzettseg: szoveg(adat.get("vegzettseg")),
      nyelvek: nyelvekTisztit(adat.get("nyelvek")),
      bemutatkozas: szoveg(adat.get("bemutatkozas")),
      szuletesiDatum:
        szemelyes.data.szuletesiDatum === ""
          ? null
          : szemelyes.data.szuletesiDatum,
      fenykep: fenykep(adat.get("fenykep")),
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
