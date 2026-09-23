/**
 * A `/hogyan-mukodik` oldal.
 *
 * ⚠️ Fordított keresés (DESIGN.md 8.). Ez az oldal magyarázza el a modellt,
 * tehát itt a legfontosabb, hogy **csak azt ígérje, ami igaz** — ami még nincs
 * kész, ott „Hamarosan" áll (`hamarosan: true`).
 */
export const hogyanMukodik = {
  meta: {
    cim: "Hogyan működik",
    leiras:
      "Nem te keresel munkát — a munka talál meg téged. Egyszer megadod, mit szeretnél, és a munkáltatók a feltételeid alapján találnak rád.",
  },

  fej: {
    cimke: "A modell",
    cim: "Hogyan működik",
    leiras:
      "Nem te keresel munkát — a munka talál meg téged. Egyszer megadod, mit szeretnél, és a munkáltatók a te feltételeid alapján találnak rád.",
  },

  jelolt: {
    felirat: "Ha munkát keresel",
    lepesek: [
      {
        cim: "Megadod, mit szeretnél",
        ido: "kb. 15 perc, egyszer",
        reszletek: [
          "Megadod, mit dolgozol és hány éve.",
          "Megadod, mennyit szeretnél keresni.",
          "Megadod, hol laksz, mennyit utaznál, és vállalsz-e szállást vagy műszakot.",
          "Ennyi. Önéletrajzot nem kell írnod, és többé nem kell elővenned.",
        ],
      },
      {
        cim: "A profilod dolgozik helyetted",
        ido: "amíg látható vagy",
        reszletek: [
          "A munkáltatók a saját feltételeik szerint keresnek: szakma, bér, hely, műszak.",
          "Ha a te feltételeid egyeznek, ott vagy a találataik között — nem kell naponta böngészned.",
          "Minél teljesebb a profilod, annál előrébb kerülsz a rangsorban.",
          "A neved, a képed és az elérhetőséged ilyenkor nem látszik.",
        ],
      },
      {
        cim: "Megtalálnak",
        ido: "itt a különbség",
        reszletek: [
          "Ha egy munkáltató érdeklődik irántad, szólunk.",
          "Te döntöd el, hogy válaszolsz-e.",
          "Közben, ha kedved van, magad is böngészhetsz és jelentkezhetsz — de nem kell.",
        ],
      },
    ],
  },

  munkaltato: {
    felirat: "Ha embert keresel",
    cim: "Ne hirdess. Keress.",
    lepesek: [
      {
        cim: "Beállítod, kit keresel",
        leiras: "Szakma, bér, hely, műszak, tapasztalat, nyelvtudás.",
        hamarosan: false,
      },
      {
        cim: "Látod, hányan felelnek meg",
        leiras:
          "A profiljukkal és az illeszkedés indoklásával — még mielőtt bármit fizetnél.",
        hamarosan: false,
      },
      {
        cim: "Megkapod a legalkalmasabbakat",
        leiras:
          "Rangsorolva, indoklással. A kiválasztottak elérhetőségét a csomagod szerint oldhatod fel.",
        hamarosan: true,
      },
    ],
    gomb: "Munkáltatóként regisztrálok",
  },

  vallalasok: {
    cim: "Amit vállalunk",
    kartyak: [
      {
        cim: "Az elérhetőséged védett",
        leiras:
          "A munkáltató a szakmádat és a feltételeidet látja. A nevedet, a képedet és a telefonszámodat nem látja szabadon.",
        hamarosan: false,
      },
      {
        cim: "Te döntöd el, megtalálhatnak-e",
        leiras:
          "Egy kapcsolóval kilépsz a keresésekből, és ugyanígy vissza. Ha nem keresel, nem is találnak meg.",
        hamarosan: false,
      },
      {
        cim: "Bármikor törölheted",
        leiras:
          "Egy kattintás, és az adataid megszűnnek a rendszerben. Nem kell indokolnod.",
        hamarosan: true,
      },
    ],
  },

  miertEriMeg: {
    cim: "Miért éri meg kitölteni a profilt",
    kartyak: [
      {
        cim: "Nem kell önéletrajzot írnod",
        leiras:
          "Egyszer kitöltöd, és onnantól az dolgozik helyetted. Nem kell fájlt keresgélni, feltölteni, frissítgetni.",
      },
      {
        cim: "Amit megadsz, arra találnak meg",
        leiras:
          "A munkáltató a feltételei alapján keres. Ha nem adod meg a bérigényed vagy a lakóhelyed, arra a keresésre nem is jelensz meg.",
      },
    ],
  },

  zaro: {
    cim: "Egyszer kitöltöd — és utána a munka talál meg téged.",
    regisztralok: "Regisztrálok",
    korulnezek: "Előbb körülnézek",
    kerdes: "Kérdésed van? Nézd meg az ügyfélszolgálatot.",
  },
};
