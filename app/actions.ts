"use server";

import { atiranyit } from "@/lib/i18n/atiranyit";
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
import { JELSZO_MAX, jelszoErtekel, type JelszoHiba } from "@/lib/jelszo-erosseg";
import {
  SZABALYOK,
  kliensIp,
  korlatozva,
  nullaz,
  rogzit,
} from "@/lib/korlatozas";
import { TELEFON_HIBA, telefonNormalizal } from "@/lib/telefon";
import { jeloltProfilok, munkaltatoProfilok } from "@/lib/schema";

export type UrlapAllapot = { hiba?: string } | undefined;

/**
 * A jelszóhibák szövege. Egyszerre csak egyet mutatunk — a legelsőt —, mert
 * egy lista hibaüzenet egy telefon kijelzőjén több zajt ad, mint segítséget.
 * A részletes, élő visszajelzést az űrlap erősségjelzője adja gépelés közben.
 */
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

function varjUzenet(perc: number) {
  return `Túl sok próbálkozás. Próbáld újra ${perc} perc múlva.`;
}

const belepesSema = z.object({
  email: z.string().trim().max(254).email("Ez nem érvényes e-mail-cím."),
  jelszo: z.string().min(1, "Add meg a jelszavad.").max(JELSZO_MAX * 4),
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

  const { email, jelszo } = ellenorzott.data;
  const ip = await kliensIp();
  const parok = [
    [SZABALYOK.belepesEmail, email],
    [SZABALYOK.belepesIp, ip],
  ] as const;

  // A korlátot a bcrypt ELŐTT nézzük: a lezárt fióknál a támadó ne égethessen
  // szerveridőt a hash-összehasonlításra.
  const varas = await korlatozva([...parok]);
  if (varas !== null) return { hiba: varjUzenet(varas) };

  const felhasznalo = await hitelesit(email, jelszo);

  // Ugyanaz az üzenet hibás e-mailre és hibás jelszóra — így nem derül ki,
  // hogy egy adott cím regisztrálva van-e. A válaszidő is azonos (`hitelesit`).
  if (!felhasznalo) {
    await rogzit([...parok]);
    return { hiba: "Hibás e-mail-cím vagy jelszó." };
  }

  await nullaz(SZABALYOK.belepesEmail, email);
  await munkamenetIndit(felhasznalo.id);

  // Ha védett oldalról irányítottuk ide, oda visszük vissza.
  const tovabb = biztonsagosUtvonal(adat.get("tovabb"));
  await atiranyit(tovabb ?? kezdolap(felhasznalo.role));
}

const regisztracioSema = z.object({
  szerep: z.enum(["jelolt", "munkaltato"]),
  nev: z.string().trim().min(2, "Add meg a neved.").max(120),
  email: z.string().trim().max(254).email("Ez nem érvényes e-mail-cím."),
  /**
   * Nem kötelező, de ha megadják, legyen valódi.
   * A `transform` egyben egységesíti is a tárolt alakot.
   */
  telefon: z
    .string()
    .trim()
    .max(30, TELEFON_HIBA)
    .transform((v) => telefonNormalizal(v))
    .refine((v): v is string => v !== null, TELEFON_HIBA)
    .optional(),
  jelszo: z.string(),
  cegnev: z.string().trim().max(200).optional(),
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

  if (szerep === "munkaltato" && !cegnev) {
    return { hiba: "Add meg a cég nevét." };
  }

  const ertekeles = jelszoErtekel(jelszo, [nev, email]);
  if (!ertekeles.ok) return { hiba: JELSZO_UZENET[ertekeles.hibak[0]] };

  // A regisztráció korlátja IP-címre szól. Két okból: tömeges álfiók-gyártás
  // ellen, és mert az alábbi „már van fiók" üzenet elárulja, hogy egy cím
  // regisztrált-e — a korlát ezt a lekérdezést teszi lassúvá.
  const ip = await kliensIp();
  const varas = await korlatozva([[SZABALYOK.regisztracioIp, ip]]);
  if (varas !== null) return { hiba: varjUzenet(varas) };
  await rogzit([[SZABALYOK.regisztracioIp, ip]]);

  if (await felhasznaloEmailAlapjan(email)) {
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
      cegnev: cegnev!,
      updatedAt: most,
    });
  }

  await munkamenetIndit(userId);

  const tovabb = biztonsagosUtvonal(adat.get("tovabb"));
  await atiranyit(tovabb ?? kezdolap(szerep));
}
