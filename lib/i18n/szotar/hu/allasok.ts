import { tobb } from "../../sablon";

/**
 * Az állásbörze: `/munkalehetosegek` lista, szűrők, lapozó, hirdetés-részletek, jelentkezés gomb, kereső mező.
 */
export const allasok = {
  meta: {
    cim: "Munkalehetőségek",
    leiras:
      "Szűrj szakmára, megyére, bérre és beosztásra, és jelentkezz egy kattintással. Önéletrajz nem kell.",
  },

  oldalfej: {
    cimke: "Állások",
    cim: "Munkalehetőségek",
    leiras:
      "Szűrj szakmára, megyére, bérre és beosztásra. Ha megvan, amit keresel, egy kattintással jelentkezel — önéletrajz nélkül.",
  },

  kereses: {
    cimke: "Keresés munkakörre, cégre, településre",
    placeholder: "Keress rá: targoncás, hegesztő, Debrecen…",
  },

  /** A jelzőszámok a lista fölött (`jelzoszamok()` a page.tsx-ben). */
  jelzoszamok: {
    nyitottAllas: tobb({ one: "nyitott állás", other: "nyitott állás" }),
    maKerultFel: tobb({ one: "ma került fel", other: "ma került fel" }),
    atlagosBer: "átlagos bér",
    /** „{osszeg} e Ft" — az átlagos bér, ezer forintra kerekítve. */
    ezerFt: "{osszeg} e Ft",
  },

  /** A modell magyarázata a lista fölötti kártyán. */
  modell: {
    cim: "Jelentkezni egy kattintás.",
    leiras:
      "Nem kell önéletrajzot írnod és csatolnod. Egyszer kitöltöd a profilod, és onnantól bármelyik munkára jelentkezhetsz eggyel. A munkáltató pedig",
    kiemelt: "rangsorolva látja",
    leirasVege:
      "a jelentkezéseket, indoklással — így a tiéd nem vész el a kupacban. És amíg a profilod látható, a munkáltatók maguk is megtalálhatnak.",
  },

  /** Bérmegjelenítés — a listakártyán és a részletes oldalon is ezt használja. */
  ber: {
    cimke: "Bér",
    megegyezesSzerint: "Megegyezés szerint",
    egyertek: "{osszeg} Ft",
    tartomany: "{also} – {felso} Ft",
    havonta: "Ft / hó",
  },

  lista: {
    talalatCim: tobb({ one: "{n} találat", other: "{n} találat" }),
    szurveSzoveg: "{n} lehetőségből szűrve",
    oldalSzoveg: "{oldal}. oldal a {oldalak}-ből",

    helyszinCimke: "Helyszín",
    beosztasCimke: "Beosztás",
    azonnaliKezdes: "Azonnali kezdés",
    szallas: "Szállás",
    jelentkezesGomb: "Jelentkezés",

    ures: {
      cim: "Erre most nincs találat",
      leiras:
        "Próbálj tágítani: vegyél fel több szakmát, engedd el a megyét, vagy vállalj szállásos munkát. Ha inkább megvárnád a jót — mentsd el a feltételeidet, és szólunk, amint érkezik ilyen.",
      szurokTorlese: "Szűrők törlése",
      ertesitsetek: "Szóljatok, ha jön ilyen",
    },

    cta: {
      cim: "Nem találtad meg, amit kerestél?",
      leiras:
        "Készíts profilt: a jelentkezés egy kattintás lesz, és a munkáltatók is megtalálhatnak. A hirdetések naponta frissülnek.",
      gomb: "Profilt készítek",
    },

    mintaMegjegyzes:
      "A fenti pozíciók minták, amiket a rendszer bemutatásához készítettünk — nem valódi álláshirdetések.",
  },

  szurok: {
    gomb: "Szűrők",
    talalatSzam: tobb({ one: "{n} találat", other: "{n} találat" }),
    fejlec: "Szűrés",
    torles: "Törlés",

    szakmaCim: "Milyen munkát keresel?",
    szakmakAriaLabel: "Szakmák",
    szakmaTobbSugo:
      "Több szakmát is bejelölhetsz — bármelyikre illő munkát mutatunk.",

    holCim: "Hol dolgoznál?",
    megyeCimke: "Megye",
    megyeMindegy: "Mindegy",
    csakSzallasos: "Csak ahol van szállás",
    szallasSugo:
      "Ha vállalnál munkásszállót, az ország másik felében is találhatsz munkát.",

    berCim: "Mennyiért mennél el?",
    berCsuszka: {
      cimke: "Legalább ennyit keresnék",
      mindegy: "Mindegy",
      ertekSablon: "{osszeg} Ft / hó",
      ariaMindegy: "Mindegy, nincs alsó határ",
      ariaErtekSablon: "Legalább {osszeg} forint havonta",
      minimalber: "Minimálbér",
      plafonSablon: "{osszeg} e Ft",
      sugoMindegy: "Húzd jobbra, ha csak a jobban fizető munkák érdekelnek.",
      sugoErtek: "Csak azok a munkák maradnak, ahol ennyit vagy többet fizetnek.",
    },

    munkarendCim: "Milyen beosztásban?",
    munkarendAriaLabel: "Munkarend",

    kezdesCim: "Mikortól?",
    csakAzonnali: "Csak azonnal kezdhető munkák",

    talalatMegnezese: tobb({
      one: "{n} találat megnézése",
      other: "{n} találat megnézése",
    }),
    szuresFolyamatban: "Szűrés folyamatban",

    aktiv: {
      megyeSablon: "{megye} megye",
      berTolSablon: "{osszeg} Ft-tól",
      vanSzallas: "Van szállás",
      azonnalKezdheto: "Azonnal kezdhető",
      kulcsszoSablon: `„{szoveg}"`,
      eltavolitas: "szűrő eltávolítása",
    },

    rendezes: {
      cimke: "Rendezés",
      legfrissebb: "Legfrissebb",
      legmagasabbBer: "Legmagasabb bér",
      legalacsonyabbBer: "Legalacsonyabb bér",
    },
  },

  lapozo: {
    ariaLabel: "Lapozás a találatok között",
    elozo: "Előző",
    kovetkezo: "Következő",
    oldalAriaLabel: "{oldal}. oldal",
    mobilSzoveg: "{oldal} / {oldalak}. oldal",
  },

  reszletek: {
    meta: {
      nemTalalhato: "Nem található",
    },
    vissza: "Vissza a lehetőségekhez",
    azonnaliKezdes: "Azonnali kezdés",
    szallasBiztositott: "Szállás biztosított",
    munkarendEgyeztetesSzerint: "Egyeztetés szerint",

    helyszinCimke: "Helyszín",
    munkarendCimke: "Munkarend",

    munkarolCim: "A munkáról",
    elvarasokCim: "Mit várnak el",

    cta: {
      cim: "Érdekel ez a munka?",
      beleptSzoveg:
        "Egy kattintás, és a jelentkezésed megérkezik a munkáltatóhoz. Nem kell önéletrajzot csatolnod — a profilodból dolgozunk.",
      nincsBeleptSzoveg:
        "A jelentkezéshez fiók kell. Az elkészítése pár perc, és onnantól egy kattintással jelentkezhetsz bármelyik munkára — önéletrajz nélkül.",
      jelentkezem: "Jelentkezem",
      ingyenes: "Ingyenes, és bármikor törölheted a fiókod.",
    },

    mintaMegjegyzes:
      "Ez egy minta-pozíció, amit a rendszer bemutatásához készítettünk — nem valódi álláshirdetés.",
  },

  jelentkezesGomb: {
    mar: {
      cim: "Jelentkeztél erre a munkára.",
      leiras:
        "A munkáltató a jelentkezéseket rangsorolva látja. Ha érdekelsz, jelentkezni fog nálad.",
    },
    gomb: "Jelentkezem",
    hibak: {
      nemJelolt: "Ehhez álláskeresőként kell belépned.",
      hianyzikPozicio: "Hiányzik, hogy melyik munkára jelentkezel.",
      nemElerheto: "Ez a munka már nem elérhető.",
    },
  },
};
