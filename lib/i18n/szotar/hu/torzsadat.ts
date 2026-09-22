/**
 * Törzsadat-címkék.
 *
 * ## Kulcs és címke
 *
 * Az adatbázisban a szakma, a műszak, a végzettség és a nyelv **magyar
 * értékként** tárolódik (`"Targoncavezető"`, `"Két műszak"`). Ez a kulcs —
 * erre szűrünk, és ez nem változik a felület nyelvével.
 *
 * A felület viszont a **címkét** mutatja, ami nyelvenként más. Ezért itt a
 * kulcs mindig a magyar érték, és csak a jobb oldal fordul. Magyarul a kettő
 * azonos.
 *
 * Ha a kulcs nincs a listában (pl. egy régi, szabad szövegként beírt érték),
 * a felület magát a kulcsot mutatja — lásd `lib/i18n/cimkek.ts`.
 *
 * **A megyék nem szerepelnek itt**: tulajdonnevek, és a látogató a
 * közúti táblákon is magyarul látja őket.
 */
export const torzsadat = {
  szakmak: {
    "Targoncavezető": "Targoncavezető",
    "Raktáros": "Raktáros",
    "Hegesztő": "Hegesztő",
    "Lakatos": "Lakatos",
    "CNC-gépkezelő": "CNC-gépkezelő",
    "Villanyszerelő": "Villanyszerelő",
    "Vízvezeték-szerelő": "Vízvezeték-szerelő",
    "Kőműves": "Kőműves",
    "Ács": "Ács",
    "Festő, mázoló": "Festő, mázoló",
    "Asztalos": "Asztalos",
    "Autószerelő": "Autószerelő",
    "Gépkocsivezető (C)": "Gépkocsivezető (C)",
    "Gépkocsivezető (E)": "Gépkocsivezető (E)",
    "Betanított munkás": "Betanított munkás",
    "Összeszerelő": "Összeszerelő",
    "Karbantartó": "Karbantartó",
    "Takarító": "Takarító",
    "Konyhai kisegítő": "Konyhai kisegítő",
    "Szakács": "Szakács",
  } as Record<string, string>,

  muszakok: {
    "Egy műszak": "Egy műszak",
    "Két műszak": "Két műszak",
    "Három műszak": "Három műszak",
    "Rugalmas": "Rugalmas",
  } as Record<string, string>,

  vegzettsegek: {
    "Általános iskola": "Általános iskola",
    "Szakiskola, szakmunkásképző": "Szakiskola, szakmunkásképző",
    "Szakközépiskola, érettségi": "Szakközépiskola, érettségi",
    "Technikum, szakképesítés": "Technikum, szakképesítés",
    "Főiskola, egyetem": "Főiskola, egyetem",
  } as Record<string, string>,

  nyelvek: {
    "Német": "Német",
    "Angol": "Angol",
    "Holland": "Holland",
    "Szlovák": "Szlovák",
    "Román": "Román",
    "Szerb": "Szerb",
    "Horvát": "Horvát",
    "Ukrán": "Ukrán",
    "Cseh": "Cseh",
    "Lengyel": "Lengyel",
    "Szlovén": "Szlovén",
    "Orosz": "Orosz",
    "Olasz": "Olasz",
    "Francia": "Francia",
    "Spanyol": "Spanyol",
    "Svéd": "Svéd",
    "Norvég": "Norvég",
    "Dán": "Dán",
  } as Record<string, string>,

  nyelvszintek: {
    alap: { cimke: "Alapszint", leiras: "Néhány szó, egyszerű mondatok" },
    kozep: { cimke: "Középszint", leiras: "Elboldogulok a munkahelyen" },
    felso: { cimke: "Felsőfok", leiras: "Bármiről tudok beszélni" },
  },
};
