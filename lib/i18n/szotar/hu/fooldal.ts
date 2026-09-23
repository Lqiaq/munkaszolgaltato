/**
 * A nyitóoldal (`/`) és a hero-mockup.
 *
 * ⚠️ A termék **fordított keresés** — lásd `DESIGN.md` 8. szakasz. A nyitóoldal
 * első üzenete az, hogy a jelöltnek nem kell keresnie. A böngészés mellékút.
 */
export const fooldal = {
  meta: {
    cim: "ReadyMatch — hagyd, hogy a munka megtaláljon",
    leiras:
      "Add meg, mennyit szeretnél keresni, mivel foglalkoznál és hol. A munkáltatók a te feltételeid alapján találnak meg. Ingyenes, önéletrajz nélkül.",
  },

  hero: {
    felirat: "Kékgalléros szakembereknek",
    cimEleje: "Ne te keress munkát.",
    cimKiemelt: "Hagyd, hogy a munka megtaláljon.",
    bevezeto:
      "Add meg egyszer, mennyit szeretnél keresni, mivel foglalkoznál és hol. A munkáltatók a te feltételeid alapján találnak meg — nem neked kell naponta böngészni. Önéletrajz nem kell.",
    fogomb: "Regisztrálok — ingyenes",
    masodgomb: "Embert keresek",
    apro: "Ingyenes. Egy kapcsolóval bármikor elrejtheted a profilod.",
  },

  /**
   * A hero jobb oldalán a telefon. Egy megkeresést mutat: a munkáltató talált
   * rá a jelöltre, és a jelölt feltételei egyenként kipipálódnak.
   *
   * A fejléce hirdetési felület: a cégeknek szól, hogy itt ők is
   * szerepelhetnek — ezért ez az egyetlen kattintható része (ügyfélszolgálat).
   *
   * A példák kitaláltak — a cégnév tulajdonnév, nem fordul. A bér szám, a
   * nyelv szerint formázódik.
   */
  mockup: {
    hirdetes: {
      kerdes: "Szeretnél itt szerepelni?",
      link: "Vedd fel velünk a kapcsolatot",
    },
    talalt: "{ceg} szeretne beszélni veled",
    feltetelekCim: "A te feltételeid",
    ber: "{ber} / hó",
    erdekel: "Érdekel",
    mostNem: "Most nem",
    lablec: "A munkáltató a te feltételeid alapján talált rád.",
    peldak: [
      {
        ceg: "Fém-Tech Kft.",
        pozicio: "Hegesztő",
        ber: 460000,
        feltetelek: ["Legalább 450 000 Ft", "30 km-en belül", "Két műszak"],
      },
      {
        ceg: "Logisztik Zrt.",
        pozicio: "Targoncavezető",
        ber: 390000,
        feltetelek: ["Legalább 380 000 Ft", "Szállással", "Azonnali kezdés"],
      },
      {
        ceg: "Precíz Ipar Kft.",
        pozicio: "CNC-gépkezelő",
        ber: 520000,
        feltetelek: ["Legalább 500 000 Ft", "Győr környékén", "Nappali műszak"],
      },
    ],
  },

  szakmak: {
    cim: "Szakmák, amikre most keresnek embert",
  },

  jeloltLepesek: {
    felirat: "Ha munkát keresel",
    cim: "Három lépés, és utána nem neked kell keresni",
    lepesek: [
      {
        cim: "Megadod, mit szeretnél",
        leiras:
          "Mennyit szeretnél keresni, mivel foglalkoznál, hol és milyen műszakban. Pár perc, önéletrajz nélkül.",
      },
      {
        cim: "A profilod dolgozik helyetted",
        leiras:
          "Nem kell naponta böngészned. A munkáltatók a feltételeid alapján keresnek — és a hozzájuk legjobban illők kerülnek eléjük.",
      },
      {
        cim: "Megtalálnak",
        leiras:
          "Ha egy munkáltató érdeklődik irántad, szólunk. Te döntöd el, hogy válaszolsz-e.",
      },
    ],
  },

  munkaltato: {
    felirat: "Ha embert keresel",
    cim: "Ne hirdess. Keress.",
    bevezeto:
      "Nem kell hirdetést feladnod és száz jelentkezést átnézned. Beállítod, kit keresel, és megkapod azokat, akik a legjobban illenek — rangsorolva, indoklással.",
    pontok: [
      {
        cim: "Pontos szűrés",
        leiras: "Szakma, bér, hely, műszak, tapasztalat, nyelvtudás.",
      },
      {
        cim: "Előre látod, hány embert találsz",
        leiras: "Mielőtt bármit fizetnél.",
      },
      {
        cim: "Rangsor indoklással",
        leiras: "Minden jelöltnél ott áll, miért illik a munkához.",
      },
    ],
    gomb: "Munkáltatóként regisztrálok",
  },

  miertMas: {
    cim: "Miért más, mint egy állásportál",
    kartyak: [
      {
        cim: "Nem neked kell keresni",
        leiras:
          "Egyszer kitöltöd, és onnantól a profilod dolgozik. Nincs napi böngészés, nincs önéletrajz-küldözgetés.",
      },
      {
        cim: "A feltételeid számítanak",
        leiras:
          "A munkáltató azokat látja, akiknek a feltételei egyeznek az övével — bér, hely, műszak. Nem kell magyarázkodnod.",
      },
      {
        cim: "Te döntöd el, ki lát",
        leiras:
          "Egy kapcsolóval bármikor elrejtheted a profilod. Ha nem keresel, nem is találnak meg.",
      },
    ],
    szemelyiseg: {
      cim: "Nem csak a papír számít",
      leiras:
        "Rövid kérdések a munkastílusodról — hogy ne csak a végzettséged, hanem te is illeszkedj a csapathoz.",
    },
  },

  zaro: {
    cim: "Pár perc most — és utána a munka talál meg téged.",
    gomb: "Regisztrálok",
  },
};
