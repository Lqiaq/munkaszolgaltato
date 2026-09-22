import { tobb } from "../../sablon";

/**
 * Közös szövegek — fejléc, menü, lábléc, általános gombok és üzenetek.
 *
 * ⚠️ Új szöveg írása előtt olvasd el a `DESIGN.md` 8. szakaszát. A termék
 * **fordított keresés**: a jelöltet megtalálják, nem ő keres. Ami azt
 * sugallja, hogy a jelölt fő dolga a böngészés és a jelentkezés, az
 * a régi modell nyelve.
 */
export const kozos = {
  marka: "ReadyMatch",
  szlogen: "Regisztrálj egyszer — és hagyd, hogy megtaláljanak.",

  meta: {
    alapCim: "ReadyMatch — szakmunka, ami megtalál",
    alapLeiras:
      "Add meg, mennyit szeretnél keresni és mivel foglalkoznál. A munkáltatók a te feltételeid és a személyiséged alapján találnak meg. Ingyenes, önéletrajz nélkül.",
  },

  nyelvvalaszto: {
    cimke: "Nyelv",
    valtas: "Nyelv váltása",
  },

  fejlec: {
    fooldal: "Főoldal",
    hogyanMukodik: "Hogyan működik",
    munkak: "Munkalehetőségek",
    munkakRovid: "Munkák",
    ugyfelszolgalat: "Ügyfélszolgálat",
    belepes: "Belépés",
    regisztracio: "Regisztráció",
    sajatOldalam: "Saját oldalam",
    sajatOldal: "Saját oldal",
    kilepes: "Kilépés",
  },

  nav: {
    fo: "Fő navigáció",
    jelolt: {
      szerep: "Álláskereső",
      attekintes: "Áttekintés",
      attekintesRovid: "Kezdőlap",
      profil: "Profilom",
      profilRovid: "Profil",
      ertesitesek: "Értesítések",
      ertesitesekRovid: "Értesítés",
      munkak: "Munkák",
      jelentkezeseim: "Jelentkezéseim",
      jelentkezeseimRovid: "Jelentkezés",
    },
    munkaltato: {
      szerep: "Munkáltató",
      attekintes: "Áttekintés",
      attekintesRovid: "Kezdőlap",
      kereses: "Jelöltkeresés",
      keresesRovid: "Keresés",
      poziciok: "Pozícióim",
      poziciokRovid: "Pozíciók",
      ertesitesek: "Értesítések",
      ertesitesekRovid: "Értesítés",
    },
  },

  lablec: {
    cimke: "Lábléc",
    leiras:
      "Megadod, mennyit szeretnél keresni és mivel foglalkoznál — a munkáltatók megtalálnak. Kékgalléros szakembereknek és magyar munkáltatóknak.",
    adatkezeles: "Adatkezelés",
    fejlesztesAlatt: "A ReadyMatch fejlesztés alatt áll — a bemutató kitalált adatokkal működik.",
  },

  gombok: {
    vissza: "Vissza",
    visszaFooldalra: "Vissza a főoldalra",
    mentes: "Mentés",
    megse: "Mégse",
    tovabb: "Tovább",
    kereses: "Keresés",
    hamarosan: "Hamarosan",
  },

  telefon: {
    hiba: "Ez nem tűnik érvényes telefonszámnak. Például: +36 30 123 4567",
    sugo: "Például: +36 30 123 4567 vagy 06 30 123 4567.",
  },

  idopont: {
    ma: "ma",
    tegnap: "tegnap",
    napja: tobb({ one: "{n} napja", other: "{n} napja" }),
  },

  /** Az értesítés-nézet (`components/ertesitesek-nezet.tsx`) — jelöltnek és munkáltatónak közös. */
  ertesitesek: {
    cim: "Értesítések",
    uresCim: "Nincs új értesítésed",
    uresLeiras:
      "Amint történik valami, itt jelenik meg — és szólunk a telefonodra is, ha engedélyezed.",
    mirolCim: "Miről fogunk szólni",
    hogyanCim: "Hogyan kapod majd meg",
    telefon: "Értesítés a telefonodra — ingyenes, app telepítése nélkül",
    email: "E-mail, ha azt szeretnéd",
  },

  nemTalalhato: {
    cim: "Ez az oldal nem létezik",
    leiras:
      "Lehet, hogy elgépelted a címet, vagy az oldal időközben megszűnt.",
  },
};
