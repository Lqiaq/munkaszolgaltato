import { and, eq, sql } from "drizzle-orm";
import { db } from "./db";
import {
  jelentkezesek,
  jeloltProfilok,
  poziciok,
  users,
  type JeloltProfil,
  type Pozicio,
} from "./schema";

/**
 * Illeszkedés-pontozás — a termék magja.
 *
 * ## Mire való
 *
 * A rendszer működésében normál állásportál: a jelölt böngész, szűr és
 * jelentkezik. **Az újdonság a munkáltatói oldalon van:** a beérkező
 * jelentkezéseket rangsorolva kapja meg, indoklással — nem kell háromszáz
 * jelentkezést átnéznie. Ezért fizet.
 *
 * Ugyanez a pontszám szolgálja ki a jelölti ajánlásokat is. **Egyetlen
 * függvény mindkét irányra**, mert ha kettő lenne, előbb-utóbb elcsúsznának,
 * és a munkáltató mást látna, mint amit a jelöltnek ígértünk.
 *
 * ## Miért determinisztikus
 *
 * Strukturált adaton nincs mit „megérteni": ha a jelölt megadta, hogy 40 km-t
 * ingázik, az adat. Ezért olcsó, kiszámítható és auditálható — és minden
 * pontszám mellett ott az indoklás, ahogy azt az EU AI Act és a GDPR 22. cikke
 * megkívánja. A rendszer **rangsorol és indokol, de nem utasít el.**
 */

/**
 * Egy indoklás — **kód és értékek, nem kész mondat.**
 *
 * ## Miért nem szöveg
 *
 * Korábban itt kész magyar mondatok születtek („Hegesztőként dolgozik most").
 * A felület viszont háromnyelvű, és egy kész mondatot nem lehet lefordítani
 * — csak újraírni. Ezért a pontozó azt mondja meg, **mi** történt (kód) és
 * **mivel** (értékek); a mondat a megjelenítéskor, a látogató nyelvén áll
 * össze (`lib/i18n/indok.ts`).
 *
 * ## Miért van külön `negativ` jelző
 *
 * A rangsor-oldal eddig a **szöveg elejéből** találta ki, hogy egy indok
 * figyelmeztetés-e (`startsWith("Más szakma")`). Lefordított szövegnél ez
 * csendben elromlott volna: minden indok pipát kapott volna. Most a pontozó
 * maga mondja meg.
 */
export type IndokKod =
  | "szakmaJelenlegi"
  | "szakmaErdekli"
  | "szakmaMas"
  | "tapasztalat"
  | "berFelette"
  | "berEleri"
  | "berKevesebb"
  | "helyMegye"
  | "helySzallassal"
  | "helyTavol"
  | "muszakVallal"
  | "muszakNemVallal"
  | "azonnal"
  | "nincsProfil";

export type Indok = {
  kod: IndokKod;
  /** Kizáró eltérés — a felület figyelmeztetésként mutatja. */
  negativ: boolean;
  /** A mondat változó részei. A szakma a törzsadat-kulcs (magyar érték). */
  ertekek?: { szakma?: string; ev?: number; ber?: number; megye?: string };
};

export type Ertekeles = {
  /** 0–100 */
  pontszam: number;
  /** Miért ennyi — a felületen is megjelenik. */
  indokok: Indok[];
  /** Van-e kizáró eltérés (a jelölt feltételeivel ellentétes). */
  kizaro: boolean;
};

export type Ajanlas = { pozicio: Pozicio; pontszam: number; indokok: Indok[] };

export type Jelentkezo = {
  jelentkezes: typeof jelentkezesek.$inferSelect;
  profil: JeloltProfil | undefined;
  pontszam: number;
  indokok: Indok[];
};

/** Igényel-e a pozíció műszakvállalást. */
function muszakosE(muszak: string | null) {
  if (!muszak) return false;
  return /két|három|több/i.test(muszak);
}

/**
 * Mennyire illik egy pozíció és egy jelölt egymáshoz.
 *
 * A `kizaro` nem azt jelenti, hogy a jelentkezést eldobjuk — a munkáltató
 * minden jelentkezést lát. Csak azt, hogy a lista aljára kerül, és megmondjuk,
 * miért. A jelölti **ajánlásoknál** viszont valóban kihagyjuk: felesleges
 * olyat kínálni, amit ő maga zárt ki.
 */
export function ertekel(profil: JeloltProfil, z: Pozicio): Ertekeles {
  const indokok: Indok[] = [];
  const jo = (kod: IndokKod, ertekek?: Indok["ertekek"]) =>
    indokok.push({ kod, negativ: false, ertekek });
  const rossz = (kod: IndokKod, ertekek?: Indok["ertekek"]) =>
    indokok.push({ kod, negativ: true, ertekek });
  let pontszam = 0;
  let kizaro = false;

  // 1. Szakma — a legnagyobb súly. Vagy a jelenlegi szakmája, vagy amire vágyik.
  const erdeklodes =
    profil.erdeklodesiSzakmak?.split(",").map((e) => e.trim()).filter(Boolean) ??
    [];
  if (profil.szakma === z.szakma) {
    pontszam += 40;
    jo("szakmaJelenlegi", { szakma: z.szakma });
  } else if (erdeklodes.includes(z.szakma)) {
    pontszam += 32;
    jo("szakmaErdekli", { szakma: z.szakma });
  } else {
    kizaro = true;
    rossz("szakmaMas");
  }

  // 2. Tapasztalat
  if (profil.tapasztalatEv !== null) {
    if (profil.tapasztalatEv >= 5) {
      pontszam += 15;
      jo("tapasztalat", { ev: profil.tapasztalatEv });
    } else if (profil.tapasztalatEv >= 2) {
      pontszam += 10;
      jo("tapasztalat", { ev: profil.tapasztalatEv });
    } else {
      pontszam += 4;
    }
  }

  // 3. Bér — a jelölt küszöbe a kínált bérhez képest
  const kinalt = z.berMax ?? z.berMin;
  if (profil.berigenyMin && kinalt) {
    if (kinalt >= profil.berigenyMin * 1.15) {
      pontszam += 25;
      jo("berFelette");
    } else if (kinalt >= profil.berigenyMin) {
      pontszam += 20;
      jo("berEleri");
    } else {
      kizaro = true;
      rossz("berKevesebb", { ber: profil.berigenyMin });
    }
  }

  // 4. Helyszín — egy megye, vagy szállással elérhető
  if (profil.megye && z.megye === profil.megye) {
    pontszam += 20;
    jo("helyMegye", { megye: z.megye });
  } else if (z.szallas && profil.vallalSzallast) {
    pontszam += 12;
    jo("helySzallassal");
  } else if (profil.megye) {
    kizaro = true;
    rossz("helyTavol", { megye: profil.megye });
  }

  // 5. Műszak
  if (muszakosE(z.muszak)) {
    if (profil.vallalMuszakot) {
      pontszam += 5;
      jo("muszakVallal");
    } else {
      kizaro = true;
      rossz("muszakNemVallal");
    }
  }

  // 6. Azonnali kezdés
  if (z.azonnali && !profil.mikortol) {
    pontszam += 5;
    jo("azonnal");
  }

  return { pontszam: Math.min(100, pontszam), indokok, kizaro };
}

/**
 * Jelölti ajánlások — a böngészés mellé, nem helyette.
 *
 * Kihagyja azt, ami a jelölt saját feltételeivel ellentétes: felesleges olyat
 * ajánlani, amit ő maga zárt ki. Böngészni viszont mindent tud.
 */
export async function ajanlasokJeloltnek(
  profil: JeloltProfil
): Promise<Ajanlas[]> {
  const osszes = await db
    .select()
    .from(poziciok)
    .where(eq(poziciok.publikus, true))
    .all();

  const talalatok: Ajanlas[] = [];
  for (const z of osszes) {
    const { pontszam, indokok, kizaro } = ertekel(profil, z);
    if (kizaro) continue;
    talalatok.push({ pozicio: z, pontszam, indokok });
  }
  return talalatok.sort((a, b) => b.pontszam - a.pontszam);
}

/**
 * Egy pozíció jelentkezői, **rangsorolva**.
 *
 * Ez az, amiért a munkáltató fizet. Minden jelentkezés megjelenik — a
 * rendszer nem utasít el senkit —, de a sorrend és az indoklás megmondja,
 * kivel érdemes kezdeni.
 */
export async function jelentkezokRangsorolva(
  pozicioId: string
): Promise<Jelentkezo[]> {
  const z = await db
    .select()
    .from(poziciok)
    .where(eq(poziciok.id, pozicioId))
    .get();
  if (!z) return [];

  const sorok = await db
    .select({ jelentkezes: jelentkezesek, profil: jeloltProfilok })
    .from(jelentkezesek)
    .leftJoin(jeloltProfilok, eq(jeloltProfilok.userId, jelentkezesek.jeloltId))
    .where(eq(jelentkezesek.pozicioId, pozicioId))
    .all();

  return sorok
    .map(({ jelentkezes, profil }) => {
      if (!profil) {
        return {
          jelentkezes,
          profil: undefined,
          pontszam: 0,
          indokok: [{ kod: "nincsProfil", negativ: true } satisfies Indok],
        };
      }
      const { pontszam, indokok } = ertekel(profil, z);
      return { jelentkezes, profil, pontszam, indokok };
    })
    .sort((a, b) => b.pontszam - a.pontszam);
}

/** Jelentkezett-e már erre a pozícióra. */
export async function jelentkezettE(pozicioId: string, jeloltId: string) {
  const sor = await db
    .select({ id: jelentkezesek.id })
    .from(jelentkezesek)
    .where(
      and(
        eq(jelentkezesek.pozicioId, pozicioId),
        eq(jelentkezesek.jeloltId, jeloltId)
      )
    )
    .get();
  return Boolean(sor);
}

/** A jelölt saját jelentkezései, a pozícióval együtt. */
export async function sajatJelentkezesek(jeloltId: string) {
  return db
    .select({ jelentkezes: jelentkezesek, pozicio: poziciok })
    .from(jelentkezesek)
    .innerJoin(poziciok, eq(poziciok.id, jelentkezesek.pozicioId))
    .where(eq(jelentkezesek.jeloltId, jeloltId))
    .all();
}

/**
 * Egy munkáltató **összes** jelentkezése, pontozva, egyetlen lekérdezésből.
 *
 * A `jelentkezokRangsorolva` egy pozícióra dolgozik. Az áttekintőnek viszont a
 * teljes kép kell — melyik a legjobb jelölt *bárhol*, és hogyan oszlanak meg a
 * pontszámok. Pozíciónként külön lekérdezni ezt N+1 lenne.
 */
export async function munkaltatoJelentkezesei(munkaltatoId: string) {
  const sorok = await db
    .select({
      jelentkezes: jelentkezesek,
      pozicio: poziciok,
      profil: jeloltProfilok,
    })
    .from(jelentkezesek)
    .innerJoin(poziciok, eq(poziciok.id, jelentkezesek.pozicioId))
    .leftJoin(jeloltProfilok, eq(jeloltProfilok.userId, jelentkezesek.jeloltId))
    .where(eq(poziciok.munkaltatoId, munkaltatoId))
    .all();

  return sorok
    .map(({ jelentkezes, pozicio, profil }) => {
      if (!profil) {
        return { jelentkezes, pozicio, profil: undefined, pontszam: 0 };
      }
      const { pontszam } = ertekel(profil, pozicio);
      return { jelentkezes, pozicio, profil, pontszam };
    })
    .sort((a, b) => b.pontszam - a.pontszam);
}

/** Egy munkáltató pozíciói, jelentkezésszámmal. */
export async function munkaltatoPoziciok(munkaltatoId: string) {
  // Két lekérdezés, nem pozíciónként egy: a jelentkezésszámokat egyetlen
  // csoportosított számlálás adja. A pozíciók sorrendje a korábbi marad.
  const [sajat, szamok] = await Promise.all([
    db
      .select()
      .from(poziciok)
      .where(eq(poziciok.munkaltatoId, munkaltatoId))
      .all(),
    db
      .select({
        pozicioId: jelentkezesek.pozicioId,
        darab: sql<number>`count(*)`,
      })
      .from(jelentkezesek)
      .innerJoin(poziciok, eq(jelentkezesek.pozicioId, poziciok.id))
      .where(eq(poziciok.munkaltatoId, munkaltatoId))
      .groupBy(jelentkezesek.pozicioId)
      .all(),
  ]);

  const szamSzerint = new Map(szamok.map((s) => [s.pozicioId, Number(s.darab)]));
  return sajat.map((z) => ({
    pozicio: z,
    jelentkezesSzam: szamSzerint.get(z.id) ?? 0,
  }));
}

/** Csak a jelentkezés elfogadása után adjuk ki az elérhetőséget. */
export async function jelentkezoElerhetosege(jeloltId: string) {
  return db
    .select({ nev: users.nev, email: users.email, telefon: users.telefon })
    .from(users)
    .where(eq(users.id, jeloltId))
    .get();
}
