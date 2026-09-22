/**
 * Ideiglenes törzsadat az Ü0-hoz.
 *
 * ⚠️ Az Ü1-ben ezt a teljes ESCO-alapú szakma- és kompetencia-taxonómia váltja
 * fel, magyar kékgalléros kiegészítésekkel. Az itteni lista csak arra való,
 * hogy a keresés bemutatható legyen — NEM ez a végleges szakmastruktúra.
 *
 * A végleges listát a debreceni szempontrendszer-műhelyen vesszük fel az
 * ügyféllel (lásd: Obsidian → Munkaerő-közvetítő → Egyhónapos terv, Hét 3).
 */

/**
 * Havi bruttó minimálbér — a bércsúszka alsó határa.
 *
 * ⚠️ ÉVENTE FRISSÍTENDŐ. Amíg a szám csak itt szerepel, egy sor átírása.
 *
 * A csúszka legalsó állásában NEM szűrünk: az azt jelenti, hogy „mindegy".
 * Így az sem esik ki a listából, ami — nettó összegként megadva — a bruttó
 * minimálbér alatt van.
 */
export const MINIMALBER = 328_600;

export const SZAKMAK = [
  "Targoncavezető",
  "Raktáros",
  "Hegesztő",
  "Lakatos",
  "CNC-gépkezelő",
  "Villanyszerelő",
  "Vízvezeték-szerelő",
  "Kőműves",
  "Ács",
  "Festő, mázoló",
  "Asztalos",
  "Autószerelő",
  "Gépkocsivezető (C)",
  "Gépkocsivezető (E)",
  "Betanított munkás",
  "Összeszerelő",
  "Karbantartó",
  "Takarító",
  "Konyhai kisegítő",
  "Szakács",
] as const;

export const MEGYEK = [
  "Bács-Kiskun",
  "Baranya",
  "Békés",
  "Borsod-Abaúj-Zemplén",
  "Budapest",
  "Csongrád-Csanád",
  "Fejér",
  "Győr-Moson-Sopron",
  "Hajdú-Bihar",
  "Heves",
  "Jász-Nagykun-Szolnok",
  "Komárom-Esztergom",
  "Nógrád",
  "Pest",
  "Somogy",
  "Szabolcs-Szatmár-Bereg",
  "Tolna",
  "Vas",
  "Veszprém",
  "Zala",
] as const;

/**
 * Legmagasabb befejezett végzettség.
 *
 * Rövid, zárt lista — szabad szövegként ugyanaz a végzettség ötféleképpen
 * érkezne be, és összehasonlíthatatlan lenne. A sorrend a magyar
 * iskolarendszert követi, de a rangsorolásnak **nem** bemenete: szakmunkánál
 * a gyakorlat és a papír számít, nem az érettségi.
 */
export const VEGZETTSEGEK = [
  "Általános iskola",
  "Szakiskola, szakmunkásképző",
  "Szakközépiskola, érettségi",
  "Technikum, szakképesítés",
  "Főiskola, egyetem",
] as const;

/**
 * Műszakrend.
 *
 * Az érték az adatbázisban és az URL-ben is ez a magyar szöveg — a
 * megjelenített címke nyelvenként más (`lib/i18n/cimkek.ts` → `muszakCimke`).
 */
export const MUSZAKOK = ["Egy műszak", "Két műszak", "Három műszak", "Rugalmas"] as const;

export type Szakma = (typeof SZAKMAK)[number];
export type Megye = (typeof MEGYEK)[number];
