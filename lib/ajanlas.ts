import { eq } from "drizzle-orm";
import { db } from "./db";
import { poziciok, type JeloltProfil, type Pozicio } from "./schema";

/**
 * Jelölti oldali ajánlás.
 *
 * A rendszer **kétirányú**. A munkáltatói keresés a jelöltek közül szűr; ez
 * itt a másik irány: a jelölt megadja, mi érdekli és mik a feltételei, és
 * ebből kap ajánlásokat.
 *
 * A szűrés determinisztikus — a jelölt megadott adataiból dolgozik, nem
 * találgat. Az AI-alapú rangsorolás az Ü6 ütemben jön, és a **leszűrt**
 * halmazon fog dolgozni: ez a „300-ból 10" belső szűrő.
 */

export type Ajanlas = {
  pozicio: Pozicio;
  /** 0–100, mennyire illik a jelölthöz */
  pontszam: number;
  /** Miért ajánljuk — a felületen is megjelenik */
  indokok: string[];
};

/** Igényel-e a pozíció műszakvállalást. */
function muszakosE(muszak: string | null) {
  if (!muszak) return false;
  return /két|három|több/i.test(muszak);
}

export async function ajanlasokJeloltnek(
  profil: JeloltProfil
): Promise<Ajanlas[]> {
  const erdeklodes =
    profil.erdeklodesiSzakmak
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) ?? [];

  // Ha még nem adott meg érdeklődést, a jelenlegi szakmájából indulunk ki.
  const keresettSzakmak =
    erdeklodes.length > 0 ? erdeklodes : profil.szakma ? [profil.szakma] : [];

  if (keresettSzakmak.length === 0) return [];

  const osszes = await db
    .select()
    .from(poziciok)
    .where(eq(poziciok.publikus, true))
    .all();

  const talalatok: Ajanlas[] = [];

  for (const z of osszes) {
    // 1. Szakma — ez kizáró. Ami nem érdekli, azt nem ajánljuk.
    if (!keresettSzakmak.includes(z.szakma)) continue;

    const indokok: string[] = [];
    let pontszam = 40; // az alap: a szakma stimmel

    // 2. Bér — kizáró. Amiért nem menne el, azt ne is lássa.
    const kinalt = z.berMax ?? z.berMin;
    if (profil.berigenyMin && kinalt) {
      if (kinalt < profil.berigenyMin) continue;
      pontszam += 25;
      indokok.push(
        kinalt >= profil.berigenyMin * 1.15
          ? "A bér érezhetően a küszöböd fölött van"
          : "A bér eléri, amit kértél"
      );
    }

    // 3. Helyszín — vagy egy megyében vagytok, vagy van szállás és az érdekel
    const egyMegyeben = profil.megye && z.megye === profil.megye;
    const szallassalElerheto = z.szallas && profil.vallalSzallast;

    if (egyMegyeben) {
      pontszam += 25;
      indokok.push(`${z.megye} megyében van, ahol laksz`);
    } else if (szallassalElerheto) {
      pontszam += 15;
      indokok.push("Távolabb van, de szállást biztosítanak");
    } else if (profil.megye) {
      // Se nem közeli, se nem szállásos — nem zaklatjuk vele.
      continue;
    }

    // 4. Műszak — ha kell és nem vállalja, kizáró
    if (muszakosE(z.muszak)) {
      if (!profil.vallalMuszakot) continue;
      pontszam += 5;
      indokok.push("Vállalsz több műszakot, itt pedig az kell");
    }

    // 5. Azonnali kezdés — bónusz, ha a jelölt is ráér
    if (z.azonnali && !profil.mikortol) {
      pontszam += 5;
      indokok.push("Azonnal kezdhetnél");
    }

    talalatok.push({
      pozicio: z,
      pontszam: Math.min(100, pontszam),
      indokok,
    });
  }

  return talalatok.sort((a, b) => b.pontszam - a.pontszam);
}
