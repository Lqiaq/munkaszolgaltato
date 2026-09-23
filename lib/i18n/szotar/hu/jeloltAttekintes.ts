import { tobb } from "../../sablon";

/**
 * A jelölti áttekintő (`/jelolt`).
 *
 * ⚠️ Fordított keresés (DESIGN.md 8.): a jelölt fő kérdése itt nem az, hogy
 * „mit böngésszek", hanem az, hogy **megtalálhatnak-e**, és **mi alapján**.
 * Ezért az állapot áll elöl, a böngészés hátul.
 */
export const jeloltAttekintes = {
  meta: { cim: "Áttekintés" },

  hero: {
    felirat: "Álláskereső",
    udvozles: "Szia, {nev}!",
    lathato: "A profilod látható — a munkáltatók megtalálhatnak.",
    rejtett: "A profilod most rejtve van — senki nem talál meg.",
    hianyos: "Töltsd ki a profilod, és a munkáltatók elkezdhetnek megtalálni.",
    gombKitoltes: "Profil kitöltése",
    gombFolytatas: "Profil folytatása",
    gombProfil: "Profilom",
    gombLathatova: "Láthatóvá teszem",
  },

  /** A jobb oldali kártya: amit a munkáltató a keresésben lát. */
  allapot: {
    cim: "Ez alapján találnak meg",
    lathatosag: "Láthatóság",
    lathatoIgen: "Látható",
    lathatoNem: "Rejtve",
    szakma: "Szakma",
    berigeny: "Bérigény",
    berigenyErtek: "legalább {ber}",
    hely: "Hely",
    nincsMegadva: "nincs megadva",
    modosit: "Módosítom",
  },

  teljesseg: {
    cimke: "Profil teljessége",
    majdnem: "Már csak egy-két mező, és kész a profilod.",
    tolts: "Minél teljesebb a profilod, annál többször kerülsz a munkáltatók elé.",
    magyarazat:
      "A munkáltató a feltételei alapján keres, és a rangsort a profilod adatai adják: szakma, tapasztalat, bérigény, lakóhely. Amit nem adsz meg, arra nem is találhatnak meg.",
  },

  megkeresesek: {
    cim: "Megkeresések",
    uresCim: "Még nem keresett meg munkáltató",
    uresLeiras:
      "Ez így rendben van: a profilod addig is ott van a keresésekben. Ha valaki érdeklődik irántad, itt és az értesítéseid közt látod.",
    ertesitesek: "Értesítések beállítása",
  },

  ajanlasok: {
    cim: "Közben ezek a munkák is illenek hozzád",
    leiras:
      "Nem kell várnod: ha valami megtetszik, jelentkezhetsz is. A profilod közben tovább dolgozik.",
    osszes: "Összes munka",
    talalat: tobb({ one: "{n} találat", other: "{n} találat" }),
    illeszkedes: "Illeszkedés",
    helyszin: "Helyszín",
    ber: "Bér",
    muszak: "Műszak",
    szallas: "Szállás",
    uresCim: "Még nincs ajánlásunk",
    uresLeiras:
      "Töltsd ki a profilod, és ide kerülnek a hozzád illő munkák. Addig is böngészhetsz a teljes kínálatban.",
    bongeszes: "Munkák böngészése",
  },

  jelentkezesek: {
    cim: "Jelentkezéseid",
    osszegzes: tobb({
      one: "{n} munkára jelentkeztél. Az állapotát a Jelentkezéseim oldalon követheted.",
      other: "{n} munkára jelentkeztél. Az állapotukat a Jelentkezéseim oldalon követheted.",
    }),
    gomb: "Jelentkezéseim",
  },
};
