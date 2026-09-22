"use server";

import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { jelszoTokenek, users } from "@/lib/schema";
import {
  felhasznaloEmailAlapjan,
  jelszotHashel,
  osszesMunkamenetZar,
} from "@/lib/auth";
import { JELSZO_MAX, jelszoErtekel, type JelszoHiba } from "@/lib/jelszo-erosseg";
import { SZABALYOK, kliensIp, korlatozva, rogzit } from "@/lib/korlatozas";

const ERVENYES_PERC = 60;

/** A tokent csak hashelve tároljuk — adatbázis-szivárgásból ne lehessen fiókot átvenni. */
function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

const JELSZO_UZENET: Record<JelszoHiba, string> = {
  rovid: "A jelszó legyen legalább 10 karakter.",
  hosszu: "A jelszó legfeljebb 128 karakter lehet.",
  egyforma: "A jelszóban legyen legalább 5 különböző karakter.",
  ismetlodes: "Ne ismételd ugyanazt a karaktert háromnál többször egymás után.",
  sorozat: "Kerüld a sorozatokat, mint a 12345 vagy a qwertz.",
  kozismert: "Ez egy közismert jelszó — válassz olyat, amit nehéz kitalálni.",
  szemelyes: "A jelszó ne tartalmazza a neved vagy az e-mail-címed.",
  egyfele: "Keverj bele számot, nagybetűt vagy jelet — vagy írj egy hosszabb mondatot.",
};

export type KeresAllapot =
  | { kesz: true; fejlesztoiLink?: string }
  | { hiba: string }
  | undefined;

const emailSema = z.string().trim().max(254).email("Ez nem érvényes e-mail-cím.");

export async function jelszoEmlekezteto(
  _elozo: KeresAllapot,
  adat: FormData
): Promise<KeresAllapot> {
  const ellenorzott = emailSema.safeParse(adat.get("email"));
  if (!ellenorzott.success) {
    return { hiba: ellenorzott.error.issues[0].message };
  }
  const email = ellenorzott.data;

  // Korlát e-mail-címre és IP-re. Enélkül bárki elárasztható lenne
  // jelszó-visszaállító levelekkel, és a token-tábla korlátlanul nőne.
  const ip = await kliensIp();
  const parok = [
    [SZABALYOK.jelszoEmail, email],
    [SZABALYOK.jelszoIp, ip],
  ] as const;
  const varas = await korlatozva([...parok]);
  if (varas !== null) {
    return { hiba: `Túl sok kérés. Próbáld újra ${varas} perc múlva.` };
  }
  await rogzit([...parok]);

  const felhasznalo = await felhasznaloEmailAlapjan(email);

  // Akkor is „sikert" jelzünk, ha nincs ilyen fiók — különben ki lehetne
  // deríteni, hogy egy adott cím regisztrálva van-e.
  if (!felhasznalo) return { kesz: true };

  const token = randomBytes(32).toString("hex");
  await db.insert(jelszoTokenek).values({
    tokenHash: tokenHash(token),
    userId: felhasznalo.id,
    expiresAt: Date.now() + ERVENYES_PERC * 60 * 1000,
  });

  // ⚠️ E-mail-küldés még nincs. Amíg nincs, fejlesztői módban kiírjuk a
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
    token: z.string().regex(/^[a-f0-9]{64}$/, "Érvénytelen link. Kérj újat."),
    jelszo: z.string().max(JELSZO_MAX * 4),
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
    .select({ tokenHash: jelszoTokenek.tokenHash, user: users })
    .from(jelszoTokenek)
    .innerJoin(users, eq(jelszoTokenek.userId, users.id))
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

  // Az erősséget itt, a token ellenőrzése UTÁN nézzük: így ismerjük a nevet
  // és az e-mail-címet, és azokat is ki tudjuk szűrni a jelszóból.
  const ertekeles = jelszoErtekel(jelszo, [sor.user.nev, sor.user.email]);
  if (!ertekeles.ok) return { hiba: JELSZO_UZENET[ertekeles.hibak[0]] };

  await db
    .update(users)
    .set({ passwordHash: await jelszotHashel(jelszo) })
    .where(eq(users.id, sor.user.id));

  await db
    .update(jelszoTokenek)
    .set({ felhasznaltE: true })
    .where(eq(jelszoTokenek.tokenHash, sor.tokenHash));

  // Jelszóváltás után minden korábbi munkamenet érvénytelen — ha valaki
  // idegen eszközön bent maradt, most kiesik.
  await osszesMunkamenetZar(sor.user.id);

  return { kesz: true };
}
