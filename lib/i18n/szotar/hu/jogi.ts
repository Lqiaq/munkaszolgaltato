/**
 * Az adatkezelési tájékoztató szövegei (`/adatkezeles`).
 */
export const jogi = {
  meta: {
    cim: "Adatkezelés",
    leiras: "Milyen adatokat kezelünk, meddig, és mihez van jogod.",
  },

  fej: {
    cimke: "Átláthatóság",
    cim: "Adatkezelés",
    leiras: "Itt írjuk le, milyen adatokat kezelünk, miért, meddig, és mihez van jogod.",
  },

  /** A „még készül" figyelmeztető kártya. A szöveg közben kiemeléseket (`<strong>`) tartalmaz. */
  keszul: {
    cim: "Ez az oldal még készül",
    jelveny: "Nem végleges",
    leirasElotte:
      "A ReadyMatch fejlesztés alatt áll. A végleges adatkezelési tájékoztató még nincs és",
    leirasKiemelt1: "az éles indulás előtt",
    leirasKozepe: "kerül ide. Addig a rendszerben",
    leirasKiemelt2: "ne vigyél fel valódi személyes adatot",
    leirasVege: "— a jelenlegi profilok tesztadatok.",
    leirasMasodik:
      "Az alábbiak a tervezett működést írják le. Jogilag kötelező erővel a végleges dokumentum bír majd.",
  },

  adatkorok: {
    cim: "Milyen adatokat kezelünk",
    csoportok: [
      {
        cim: "Amit te adsz meg",
        elemek: [
          "Neved, e-mail-címed, telefonszámod",
          "Szakmád, tapasztalatod, képesítéseid, jogosítványaid",
          "Megye és település (pontos címet nem kérünk)",
          "Bérigény, vállalt bejárás, szállás- és műszakvállalás",
          "Bemutatkozás, ha írsz",
        ],
      },
      {
        cim: "Amit a rendszer állít elő",
        elemek: [
          "Profil-teljességi mutató",
          "Illeszkedési pontszámok a keresésekhez",
          "Naplóbejegyzések arról, mikor és mit módosítottál",
        ],
      },
      {
        cim: "Amit NEM kérünk",
        elemek: [
          "Pontos lakcím",
          "Személyi szám, TAJ-szám, adóazonosító",
          "Egészségi állapot",
          "Erkölcsi bizonyítvány",
          "Fénykép",
        ],
      },
    ],
  },

  /** A „Ki látja" szakasz. A szöveg közben kiemeléseket (`<strong>`) tartalmaz. */
  kilatja: {
    cim: "Ki látja",
    sor1Kiemelt: "A munkáltató",
    sor1Kozepe:
      "a szakmádat, tapasztalatodat és feltételeidet látja — a nevedet, a képedet és az elérhetőségedet",
    sor1Kiemelt2: "nem",
    sor1Vege: ", amíg te meg nem erősíted.",
    sor2Kiemelt: "Rajtad kívül senki",
    sor2Vege: "nem módosíthatja a profilodat.",
    sor3Elotte: "A profilod",
    sor3Kiemelt: "bármikor kivehető a keresésekből",
    sor3Vege: "— jelentkezni onnantól is tudsz, ugyanúgy.",
  },

  /** Az „Adattovábbítás" szakasz. Az első bekezdés közben kiemelést (`<strong>`) tartalmaz. */
  adattovabbitas: {
    cim: "Adattovábbítás",
    bekezdes1Elotte:
      "A profilépítéshez és a párosításhoz mesterséges intelligenciát tervezünk használni. Ide",
    bekezdes1Kiemelt: "nem küldjük el",
    bekezdes1Utana:
      "a nevedet, e-mail-címedet, telefonszámodat és pontos lakcímedet — kizárólag a szakmai tartalmat, ami alapján a párosítás történik.",
    bekezdes2:
      "Ahol lehet, EU-n belüli feldolgozást választunk. Ingyenes AI-szolgáltatást nem használunk, mert azoknál a beküldött adat felhasználható lenne modelltanításra.",
  },

  meddig: {
    cim: "Meddig őrizzük",
    leiras:
      "A profilod addig marad, amíg te szeretnéd. Ha sokáig nem lépsz be, rákérdezünk, hogy aktuális-e még — és ha nem válaszolsz, töröljük. A pontos időtartamot a végleges tájékoztató rögzíti.",
  },

  jogok: {
    cim: "Mihez van jogod",
    tetelek: [
      { cim: "Hozzáférés", leiras: "Bármikor megnézheted, milyen adataid vannak nálunk." },
      { cim: "Helyesbítés és export", leiras: "Javíthatod, és letöltheted az adataidat." },
      { cim: "Törlés", leiras: "Egy kattintással törölheted a fiókod és vele az adataidat." },
    ],
    zaro: "Kérdésed van? Írj az ügyfélszolgálatnak — igyekszünk érthetően válaszolni.",
  },
};
