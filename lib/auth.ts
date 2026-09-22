import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { sessions, users, type User } from "./schema";
import { MUNKAMENET_SUTI } from "./suti";

const SESSION_NAPOK = 30;

/**
 * A bcrypt költségtényezője.
 *
 * A 11 a tiszta JavaScriptes `bcryptjs` mellett a jó egyensúly: egy
 * ellenőrzés ~200 ms. A 12 már ~400 ms lenne, ami szerver nélküli futtatásban
 * minden belépésnél érezhető. Az online találgatás ellen amúgy is a
 * próbálkozás-korlátozás véd (`lib/korlatozas.ts`) — a költség az adatbázis
 * esetleges kiszivárgása utáni, offline feltörést lassítja.
 */
const BCRYPT_KOLTSEG = 11;

/**
 * Egy soha nem használt jelszó hash-e, ugyanazzal a költséggel.
 *
 * Ha a belépésnél nem létező e-mail-címet adnak meg, ezzel hasonlítunk —
 * így a válasz ugyanannyi ideig tart, mint egy létező fióknál. Enélkül a
 * válaszidőből ki lehetne olvasni, hogy egy cím regisztrálva van-e.
 */
const IDOZITESI_HASH =
  "$2b$11$ljVdwJoo6rnVrDJTy4mi5.Un98kqcJ49PI7rmQQifALflVx1GDQQS";

export type Szerep = "jelolt" | "munkaltato" | "admin";

/** A szerepkör kezdőoldala — belépés és regisztráció után ide megy a felhasználó. */
export function kezdolap(szerep: string): string {
  if (szerep === "munkaltato") return "/munkaltato";
  if (szerep === "admin") return "/admin";
  return "/jelolt";
}

/**
 * Csak saját oldalra irányítunk át.
 *
 * Ha a `tovabb` értéket nem szűrnénk, bárki küldhetne egy
 * `/belepes?tovabb=https://gonosz.hu` linket, és a belépés után a felhasználó
 * idegen oldalon kötne ki (nyílt átirányítás).
 *
 * ## Miért nem elég a „/-rel kezdődik, de nem //-rel"
 *
 * Ez volt a korábbi szabály, és két kiskapuja volt:
 *
 * - **`/\gonosz.hu`** — a böngésző a visszaperjelet perjelnek olvassa, tehát
 *   ebből `//gonosz.hu` lesz, ami protokoll-relatív cím: idegen oldal.
 * - **`/<tab>/gonosz.hu`** — az URL-értelmező kidobja a tabulátort és a
 *   sortörést, és megint `//gonosz.hu` marad.
 *
 * Ezért most **a szabványos URL-értelmezővel** nézzük meg: ha egy
 * képzeletbeli saját címhez viszonyítva feloldjuk, ugyanott marad-e.
 */
export function biztonsagosUtvonal(ertek: unknown): string | null {
  if (typeof ertek !== "string" || ertek.length === 0 || ertek.length > 2048) {
    return null;
  }
  if (!ertek.startsWith("/")) return null;
  // Vezérlőkarakter és visszaperjel sehol nem kell egy saját útvonalban.
  if (/[\u0000-\u001f\u007f\\]/.test(ertek)) return null;

  const SAJAT = "https://sajat.invalid";
  try {
    const feloldott = new URL(ertek, SAJAT);
    if (feloldott.origin !== SAJAT) return null;
    return feloldott.pathname + feloldott.search + feloldott.hash;
  } catch {
    return null;
  }
}

export async function jelszotHashel(jelszo: string) {
  return bcrypt.hash(jelszo, BCRYPT_KOLTSEG);
}

/** A munkamenet-token hash-e. Csak ez kerül az adatbázisba. */
function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Munkamenet létrehozása.
 *
 * A token véletlen 32 bájt — nem a felhasználó azonosítójából származik,
 * tehát nem kitalálható. **Az adatbázisba csak a hash-e kerül**, ugyanúgy,
 * ahogy a jelszó-visszaállító tokennél: ha az adatbázis kiszivárog, a benne
 * lévő értékekkel nem lehet senki nevében belépni.
 *
 * A süti `httpOnly`, tehát JavaScript nem éri el — egy esetleges XSS sem
 * tudná ellopni. **Böngészőtárolóba (`localStorage`) a token soha nem kerül.**
 */
export async function munkamenetIndit(userId: string) {
  const token = randomBytes(32).toString("hex");
  const lejar = Date.now() + SESSION_NAPOK * 24 * 60 * 60 * 1000;

  await db
    .insert(sessions)
    .values({ id: tokenHash(token), userId, expiresAt: lejar });

  const sutik = await cookies();
  sutik.set(MUNKAMENET_SUTI, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(lejar),
  });
}

export async function munkamenetZar() {
  const sutik = await cookies();
  const token = sutik.get(MUNKAMENET_SUTI)?.value;
  if (token) await db.delete(sessions).where(eq(sessions.id, tokenHash(token)));
  sutik.delete(MUNKAMENET_SUTI);
}

/**
 * A belépett felhasználó, vagy null. Lejárt munkamenetet automatikusan takarít.
 *
 * `cache`: egy kérésen belül a layout, a fejléc és a lábléc is megkérdezi —
 * így csak egyszer megy le az adatbázisba.
 */
export const belepettFelhasznalo = cache(async (): Promise<User | null> => {
  const sutik = await cookies();
  const token = sutik.get(MUNKAMENET_SUTI)?.value;
  if (!token) return null;

  const hash = tokenHash(token);
  const sor = await db
    .select({ user: users, expiresAt: sessions.expiresAt })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.id, hash))
    .get();

  if (!sor) return null;

  if (sor.expiresAt < Date.now()) {
    await db.delete(sessions).where(eq(sessions.id, hash));
    return null;
  }

  return sor.user;
});

export async function felhasznaloEmailAlapjan(email: string) {
  return db
    .select()
    .from(users)
    .where(eq(users.email, email.toLowerCase().trim()))
    .get();
}

/**
 * E-mail + jelszó ellenőrzése, **állandó idővel**.
 *
 * Nem létező fióknál is lefut egy bcrypt-összehasonlítás (az
 * `IDOZITESI_HASH` ellen), így a válaszidőből nem derül ki, hogy a cím
 * regisztrálva van-e.
 *
 * Ha a tárolt hash régebbi, alacsonyabb költséggel készült, sikeres belépéskor
 * újrahash-eljük — így a régi fiókok is fokozatosan átállnak.
 */
export async function hitelesit(
  email: string,
  jelszo: string
): Promise<User | null> {
  const felhasznalo = await felhasznaloEmailAlapjan(email);
  const egyezik = await bcrypt.compare(
    jelszo,
    felhasznalo?.passwordHash ?? IDOZITESI_HASH
  );
  if (!felhasznalo || !egyezik) return null;

  if (bcrypt.getRounds(felhasznalo.passwordHash) < BCRYPT_KOLTSEG) {
    await db
      .update(users)
      .set({ passwordHash: await jelszotHashel(jelszo) })
      .where(eq(users.id, felhasznalo.id));
  }

  return felhasznalo;
}

/** Egy felhasználó összes munkamenetének megszüntetése (pl. jelszócsere után). */
export async function osszesMunkamenetZar(userId: string) {
  await db.delete(sessions).where(eq(sessions.userId, userId));
}

export async function felhasznaloLetrehoz(adat: {
  email: string;
  jelszo: string;
  szerep: Szerep;
  nev: string;
  telefon?: string | null;
}) {
  const id = randomUUID();
  await db.insert(users).values({
    id,
    email: adat.email.toLowerCase().trim(),
    passwordHash: await jelszotHashel(adat.jelszo),
    role: adat.szerep,
    nev: adat.nev.trim(),
    telefon: adat.telefon?.trim() || null,
    createdAt: Date.now(),
  });
  return id;
}
