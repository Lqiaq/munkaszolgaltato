/**
 * Nyelvtudás — nyelv + szint párok.
 *
 * ## Miért nem szabad szöveg
 *
 * Korábban egyetlen beírható mező volt. Ugyanaz a tudás ötféleképpen érkezett
 * be („német alapfok", „ném. társalgási", „tudok németül egy kicsit"), és így
 * **szűrni nem lehetett rá**. Zárt lista + három szint viszont
 * összehasonlítható: a munkáltató rá tud keresni arra, akinek van legalább
 * középszintű németje.
 *
 * ## A tárolás
 *
 * A `jelolt_profilok.nyelvek` oszlopban `Nyelv:szint` párok, vesszővel
 * elválasztva — például `Német:kozep,Angol:alap`. Ugyanaz az idióma, mint az
 * `erdeklodesi_szakmak`-nál: az Ü1-ben mindkettő külön táblába kerül, addig
 * viszont egy oszlop is elég, és olvasható marad az adatbázisban.
 *
 * A **szint kódja stabil** (`alap` / `kozep` / `felso`), a címke viszont
 * változhat — ezért nem a címkét tároljuk.
 */

/**
 * Választható nyelvek.
 *
 * A sorrend nem ábécé: elöl az, ami a magyar szakmunkás-vándorlásban tényleg
 * számít (német, angol), utána a szomszédos országok nyelvei, végül a többi.
 */
export const NYELVEK = [
  "Német",
  "Angol",
  "Holland",
  "Szlovák",
  "Román",
  "Szerb",
  "Horvát",
  "Ukrán",
  "Cseh",
  "Lengyel",
  "Szlovén",
  "Orosz",
  "Olasz",
  "Francia",
  "Spanyol",
  "Svéd",
  "Norvég",
  "Dán",
] as const;

/**
 * Három szint, hétköznapi nyelven.
 *
 * Nem A1–C2: a célközönség nem nyelvvizsgára készül, hanem munkát keres. Az a
 * kérdés, hogy elboldogul-e a műhelyben — a leírás ezért mindig gyakorlati
 * helyzetet mond, nem nyelvtani szintet.
 */
export const NYELVSZINTEK = [
  {
    kod: "alap",
    cimke: "Alapszint",
    leiras: "Néhány szó, egyszerű mondatok",
  },
  {
    kod: "kozep",
    cimke: "Középszint",
    leiras: "Elboldogulok a munkahelyen",
  },
  {
    kod: "felso",
    cimke: "Felsőfok",
    leiras: "Bármiről tudok beszélni",
  },
] as const;

export type NyelvszintKod = (typeof NYELVSZINTEK)[number]["kod"];

export type Nyelvtudas = { nyelv: string; szint: NyelvszintKod };

const SZINT_KODOK = new Set<string>(NYELVSZINTEK.map((sz) => sz.kod));
const NYELV_NEVEK = new Set<string>(NYELVEK);

/** Egy szintkód emberi neve. Ismeretlen kódra a kódot adja vissza. */
export function szintCimke(kod: string): string {
  return NYELVSZINTEK.find((sz) => sz.kod === kod)?.cimke ?? kod;
}

/**
 * Tárolt szövegből lista.
 *
 * Elnéző: ami nem érvényes nyelv vagy szint, azt kihagyja, nem hibázik. Így a
 * korábbi, szabad szöveges tartalom (`"német, angol"`) sem tör el semmit —
 * egyszerűen üres listaként jön vissza, és a jelölt újra kiválasztja.
 */
export function nyelvekBeolvas(ertek: string | null | undefined): Nyelvtudas[] {
  if (!ertek) return [];
  const talalt: Nyelvtudas[] = [];
  for (const darab of ertek.split(",")) {
    const [nyelv, szint] = darab.split(":").map((r) => r.trim());
    if (!NYELV_NEVEK.has(nyelv) || !SZINT_KODOK.has(szint)) continue;
    if (talalt.some((t) => t.nyelv === nyelv)) continue; // egy nyelv egyszer
    talalt.push({ nyelv, szint: szint as NyelvszintKod });
  }
  return talalt;
}

/** Listából tárolható szöveg. Üres lista → `null`, hogy ne üres string kerüljön a mezőbe. */
export function nyelvekOsszefuz(lista: Nyelvtudas[]): string | null {
  if (lista.length === 0) return null;
  return lista.map((t) => `${t.nyelv}:${t.szint}`).join(",");
}

/**
 * Űrlapról érkező érték megtisztítása.
 *
 * Az űrlap rejtett mezőt küld, azt pedig meg lehet kerülni — ezért a mentés
 * előtt ugyanazon a szűrőn megy át, mint a beolvasás.
 */
export function nyelvekTisztit(ertek: unknown): string | null {
  return nyelvekOsszefuz(
    nyelvekBeolvas(typeof ertek === "string" ? ertek : null)
  );
}
