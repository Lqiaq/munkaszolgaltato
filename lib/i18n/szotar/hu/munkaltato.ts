import { tobb } from "../../sablon";

/**
 * A munkáltatói felület az áttekintőn kívül: pozíciók, rangsor, jelöltkeresés, jelölt adatlap, mentett keresések, értesítések, közös fejrész — és az admin oldal.
 */
export const munkaltato = {
  poziciok: {
    meta: { cim: "Meghirdetett munkáid" },
    hol: "Pozícióim",
    cim: "Meghirdetett munkáid",
    leiras:
      "A jelentkezőket rangsorolva mutatjuk, indoklással. Nyisd meg azt a pozíciót, ahol van mit átnézni.",
    merosor: {
      meghirdetett: { cimke: "meghirdetett", alcimke: "pozíció" },
      beerkezett: { cimke: "beérkezett", alcimke: "jelentkezés" },
      var: { cimke: "pozíció vár", alcimke: "átnézésre" },
    },
    ures: {
      cim: "Még nincs meghirdetett pozíciód",
      leiras:
        "A pozíciók feladása még készül. Addig a mintapozíciókon lehet megnézni, hogyan működik a jelentkezők rangsorolása.",
      gomb: "Mintapozíciók megtekintése",
    },
    helyszinCimke: "Helyszín",
    berCimke: "Bér",
    muszakDtCimke: "Műszak",
    forintCimke: "Ft",
    szallasCimke: "Szállás",
    jelentkezesCimke: "jelentkezés",
    labjegyzet:
      "A rendszer rangsorol és indokol, de nem utasít el senkit — minden jelentkezést látsz. A döntés a tiéd.",
  },

  rangsor: {
    meta: { cim: "Jelentkezők" },
    visszaCimke: "Vissza a pozícióimhoz",
    hol: "Jelentkezők",
    statusz: {
      meghirdetve: "Meghirdetve",
      nemPublikus: "Nem publikus",
    },
    ber: {
      egy: "{min} Ft / hó",
      tartomany: "{min} – {max} Ft / hó",
      megegyezes: "Megegyezés szerint",
    },
    merosor: {
      osszesen: { cimke: "jelentkezés", alcimke: "összesen" },
      jol: { cimke: "70% fölött", alcimke: "illeszkedik" },
      legutobbi: { cimke: "legutóbbi", alcimke: "jelentkezés" },
    },
    bevezeto:
      "A sorrendet a jelöltek megadott adatai adják: szakma, tapasztalat, bérigény, lakóhely, műszak- és szállásvállalás. Minden sor mellett ott áll, miért került oda.",
    ures: {
      cim: "Még nem jelentkezett senki",
      leiras: "Amint érkezik jelentkezés, itt jelenik meg — a legjobban illőkkel kezdve.",
    },
    szakmaHianyzik: "Nincs megadott szakma",
    tapasztalat: tobb({ one: "{n} év tapasztalat", other: "{n} év tapasztalat" }),
    teny: {
      lakohely: "Lakóhely",
      berigeny: "Bérigény",
      bejaras: "Bejárás",
      vegzettseg: "Végzettség",
      nyelvtudas: "Nyelvtudás",
      muszak: "Műszak",
      szallas: "Szállás",
    },
    berigenySablon: "{osszeg} Ft-tól",
    bejarasSablon: "{n} km",
    vallalMuszakot: "Vállal műszakot",
    vallalSzallast: "Vállal szállást",
    labjegyzet:
      "A jelöltek neve, fényképe és elérhetősége nem látszik. A kapcsolatfelvétel az Ü4 ütemben készül el — akkor is csak akkor kapod meg, ha a jelölt megerősíti.",
  },

  kereses: {
    meta: { cim: "Jelöltek keresése" },
    hol: "Keresés",
    cim: "Jelöltek keresése",
    leiras:
      "A jelentkezéseken túl magad is kereshetsz. Az elérhetőséget csak akkor látod, ha a jelölt megerősíti.",
    talalat: tobb({ one: "{n} találat", other: "{n} találat" }),
    szurve: tobb({ one: "{n} jelöltből szűrve", other: "{n} jelöltből szűrve" }),
    ures: {
      cim: "Nincs a feltételeknek megfelelő jelölt",
      kulcsszavas:
        'A(z) „{kulcsszo}" keresésre nincs találat a mostani szűrőkkel. Próbálj tágabb kifejezést, vagy törölj egy szűrőt.',
      altalanos:
        "Próbáld tágítani a szűrőket — például emeld a bérkeretet, vagy engedj több kilométert. Az adatbázis még épül, ezért most kevés a profil.",
    },
    szakmaHianyzik: "Szakma nincs megadva",
    tapasztalat: tobb({ one: "{n} év tapasztalat", other: "{n} év tapasztalat" }),
    helyszinCimke: "Helyszín",
    berigenyCimke: "Bérigény",
    berigenySablon: "{osszeg} Ft-tól",
    bejarasCimke: "Vállalt bejárás",
    bejarasSablon: "{n} km",
    mikortolCimke: "Mikortól",
    vallalSzallast: "Vállal szállást",
    vallalMuszakot: "Vállal műszakot",
    megnezem: "Megnézem",
    labjegyzet:
      "Az ajánlatküldés az Ü4 ütemben készül el. A rangsorolás és az indoklás az Ü6-ban jön — most a találatok szűrési sorrendben állnak.",

    kereso: {
      cimke: "Keresés szakmára, településre, jogosítványra",
      placeholder: "Keress rá: targoncás, hegesztő, Tatabánya…",
    },

    szurok: {
      talalat: tobb({ one: "{n} találat", other: "{n} találat" }),
      szuroGomb: "Szűrők",
      cim: "Szűrők",
      torles: "Törlés",
      mindegy: "Mindegy",
      szakmaCimke: "Szakma",
      megyeCimke: "Megye",
      berCimke: "Mennyit tudsz fizetni? (Ft / hó, nettó)",
      berSugo: "Csak azok a jelöltek jelennek meg, akik ennyiért elvállalnák.",
      tavolsagCimke: "Milyen messze van a munkahely? (km)",
      tavolsagSugo: "Csak azok jelennek meg, akik ennyit vállalnak.",
      tovabbiFeltetelek: "További feltételek",
      vallalSzallast: "Vállal szállást",
      vallalMuszakot: "Vállal műszakot",
      azonnalKezdene: "Azonnal kezdene",
      keresesFolyamatban: "Keresés…",
    },
  },

  jeloltAdatlap: {
    meta: { cim: "Jelölt adatlapja" },
    visszaCimke: "Vissza a találatokhoz",
    szakmaHianyzik: "Szakma nincs megadva",
    tapasztalat: tobb({ one: "{n} év tapasztalat", other: "{n} év tapasztalat" }),
    azonositoCimke: "Jelölt azonosító:",
    feltetelei: "Feltételei",
    nincsMegadva: "Nincs megadva",
    azonnal: "Azonnal",
    adat: {
      berigeny: "Bérigény",
      holLakik: "Hol lakik",
      vallaltBejaras: "Vállalt bejárás",
      mikortol: "Mikortól",
    },
    berigenySablon: "{osszeg} Ft-tól",
    bejarasSablon: "{n} km",
    vallalSzallasosMunkat: "Vállal szállásos munkát",
    vallalTobbMuszakot: "Vállal több műszakot",
    jogositvanyokCim: "Jogosítványok, engedélyek",
    bemutatkozasCim: "Amit magáról írt",
    kapcsolatfelvetel: {
      cim: "Kapcsolatfelvétel",
      leiras:
        "A jelölt neve és elérhetősége rejtve marad. Szólítsd meg — ha a jelölt érdeklődik, onnantól látod az adatait, és fel tudod venni vele a kapcsolatot.",
      gomb: "Megkeresés küldése",
      labjegyzet: "A megkeresés az Ü4 ütemben készül el.",
    },
  },

  mentett: {
    meta: { cim: "Mentett keresések" },
    hol: "Mentett",
    cim: "Mentett keresések",
    leiras: "Ha elmentesz egy keresést, szólunk, amint új jelölt illeszkedik rá.",
    ures: {
      cim: "Nincs mentett keresésed",
      leiras:
        "Állítsd be a szűrőket a keresésben, és mentsd el. Az értesítés az Ü3 ütemben készül el.",
    },
    gomb: "Irány a keresés",
  },

  ertesitesek: {
    meta: { cim: "Értesítések" },
    leiras:
      "Itt jelezzük, ha valami történik: jelentkezés érkezett, vagy új jelölt illeszkedik a keresésedre.",
    peldak: [
      "Ha jelentkezés érkezik valamelyik pozíciódra",
      "Ha a rangsor élére új jelölt került",
      "Ha új jelölt regisztrál, aki illeszkedik egy mentett keresésedre",
      "Ha lejár az előfizetésed",
    ],
  },

  admin: {
    meta: { cim: "Adminisztráció" },
    cim: "Adminisztráció",
    leiras: "Alapmutatók. Az Ü5 ütemben bővül moderációval és riportokkal.",
    mutatok: {
      jelolt: "Regisztrált jelölt",
      munkaltato: "Munkáltató",
      ajanlat: "Elküldött ajánlat",
    },
  },
};
