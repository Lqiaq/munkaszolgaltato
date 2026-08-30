import "server-only";
import { cookies } from "next/headers";
import { randomBytes, randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { sessions, users, type User } from "./schema";

const COOKIE = "munkaeropiac_session";
const SESSION_NAPOK = 30;

export type Szerep = "jelolt" | "munkaltato" | "admin";

export const SZEREP_CIMKE: Record<Szerep, string> = {
  jelolt: "Álláskereső",
  munkaltato: "Munkáltató",
  admin: "Adminisztrátor",
};

/**
 * Csak saját oldalra irányítunk át.
 *
 * Ha a `tovabb` értéket nem szűrnénk, bárki küldhetne egy
 * `/belepes?tovabb=https://gonosz.hu` linket, és a belépés után a felhasználó
 * idegen oldalon kötne ki (nyílt átirányítás). Ezért csak olyan érték megy át,
 * ami egyetlen perjellel kezdődik — a `//` protokoll-relatív, az is kifelé vinne.
 */
export function biztonsagosUtvonal(ertek: unknown): string | null {
  if (typeof ertek !== "string") return null;
  if (!ertek.startsWith("/") || ertek.startsWith("//")) return null;
  return ertek;
}

/** A szerepkör kezdőoldala — belépés és regisztráció után ide megy a felhasználó. */
export function kezdolap(szerep: string): string {
  if (szerep === "munkaltato") return "/munkaltato";
  if (szerep === "admin") return "/admin";
  return "/jelolt";
}

export async function jelszotHashel(jelszo: string) {
  return bcrypt.hash(jelszo, 10);
}

export async function jelszotEllenoriz(jelszo: string, hash: string) {
  return bcrypt.compare(jelszo, hash);
}

/**
 * Munkamenet létrehozása. A token véletlen 32 bájt — nem a felhasználó
 * azonosítójából származik, tehát nem kitalálható.
 */
export async function munkamenetIndit(userId: string) {
  const token = randomBytes(32).toString("hex");
  const lejar = Date.now() + SESSION_NAPOK * 24 * 60 * 60 * 1000;

  await db.insert(sessions).values({ id: token, userId, expiresAt: lejar });

  const sutik = await cookies();
  sutik.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(lejar),
  });
}

export async function munkamenetZar() {
  const sutik = await cookies();
  const token = sutik.get(COOKIE)?.value;
  if (token) await db.delete(sessions).where(eq(sessions.id, token));
  sutik.delete(COOKIE);
}

/** A belépett felhasználó, vagy null. Lejárt munkamenetet automatikusan takarít. */
export async function belepettFelhasznalo(): Promise<User | null> {
  const sutik = await cookies();
  const token = sutik.get(COOKIE)?.value;
  if (!token) return null;

  const sor = await db
    .select({ user: users, expiresAt: sessions.expiresAt })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.id, token))
    .get();

  if (!sor) return null;

  if (sor.expiresAt < Date.now()) {
    await db.delete(sessions).where(eq(sessions.id, token));
    return null;
  }

  return sor.user;
}

export async function felhasznaloEmailAlapjan(email: string) {
  return db.select().from(users).where(eq(users.email, email)).get();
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
