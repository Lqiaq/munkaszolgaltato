/**
 * A munkáltatói áttekintő (`/munkaltato`).
 *
 * ⚠️ Fordított keresés (DESIGN.md 8.): a munkáltató fő cselekvése a
 * **jelöltkeresés**, nem a hirdetés. A saját pozíciók és a rájuk érkező
 * jelentkezések mellékútként maradnak.
 */
export const munkaltatoAttekintes = {
  meta: { cim: "Áttekintés" },

  hero: {
    felirat: "Áttekintés",
    cegTartalek: "Munkáltatói fiók",
    bevezeto:
      "Nem hirdetsz és nem vársz. Beállítod, kit keresel, és megkapod a legalkalmasabbakat — rangsorolva, indoklással.",
    aktiv: "Aktív fiók",
    gomb: "Jelöltkeresés indítása",
  },

  /** A hero mérősora. Két sor felirat: szám alatt „mi" és „hol". */
  mero: {
    elerhetoCimke: "elérhető jelölt",
    elerhetoAl: "az adatbázisban",
    poziciokCimke: "nyitott",
    poziciokAl: "pozíció",
    jelentkezesCimke: "beérkezett",
    jelentkezesAl: "jelentkezés",
    legutobbiCimke: "legutóbbi",
    legutobbiAl: "jelentkezés",
  },

  lepesek: {
    cim: "Így találod meg az embered",
    elso: {
      cim: "Beállítod, kit keresel",
      leiras: "Szakma, bér, hely, műszak, tapasztalat, nyelvtudás.",
      cselekves: "Jelöltkeresés",
    },
    masodik: {
      cim: "Látod, hányan felelnek meg",
      leiras:
        "{n} elérhető jelölt közül — a profiljukkal és az illeszkedés indoklásával, még mielőtt bármit fizetnél.",
      cselekves: "Találatok megnézése",
    },
    harmadik: {
      cim: "Megkapod a legalkalmasabbakat",
      leiras:
        "A kiválasztott jelöltek elérhetőségét a csomagod szerint oldhatod fel, és felveheted velük a kapcsolatot.",
      cselekves: "Csomagok",
    },
  },

  jelentkezok: {
    cim: "Legjobb jelentkezők a hirdetéseidre",
    osszes: "Összes jelentkező",
    nincsSzakma: "Nincs megadott szakma",
    illeszkedes: "Illeszkedés",
  },

  megoszlas: {
    cim: "Illeszkedés megoszlása",
    osszegzes: "{n} jelentkezés, {m} pozícióra",
    felett70: "70% fölött illeszkedik",
    kozott: "40–69% között",
    alatt40: "40% alatt",
    lablec:
      "A rendszer rangsorol és indokol, de nem utasít el senkit — a 40% alattiakat is látod.",
  },

  mellekut: {
    cim: "Van saját hirdetésed is?",
    leiras:
      "A hirdetés mellékút: aki magától jelentkezik, azt is rangsorolva, indoklással kapod meg.",
    gomb: "Pozícióim és jelentkezők",
  },
};
