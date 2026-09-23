import { tobb } from "../../sablon";

/**
 * A jelölti felület az áttekintőn kívül: ajánlatok, jelentkezéseim, értesítések, profil és annak részei.
 */
export const jelolt = {
  ajanlatok: {
    meta: { cim: "Neked ajánljuk" },
    cim: "Neked ajánljuk",
    leiras:
      "Ezek a munkák illenek a profilodhoz. Jelentkezni bármelyikre tudsz — ahogy a többire is.",
    talalat: tobb({ one: "{n} találat", other: "{n} találat" }),
    nincsErdeklodes: {
      cim: "Add meg, milyen munka érdekel",
      leiras:
        "A profilodban válaszd ki, milyen munkakörökre gondoltál. Onnantól tudunk ajánlani neked.",
      gomb: "Profil kitöltése",
    },
    nincsIlleszkedes: {
      cim: "Most nincs, ami illene hozzád",
      leiras:
        "A feltételeidnek egyelőre nem felel meg lehetőség. Ha tágítasz — több munkakör, nagyobb távolság, szállásos munka —, több esélyed van.",
      gomb: "Feltételek módosítása",
    },
    helyszinSrOnly: "Helyszín",
    berSrOnly: "Bér",
    penznemRovidites: "Ft",
    muszakSrOnly: "Műszak",
    szallas: "Szállás",
    illeszkedes: "Illeszkedés",
    lablec:
      "Az ajánlásokat a profilodban megadott feltételek alapján állítjuk össze. Ha módosítasz rajtuk, ez a lista is változik.",
    also:
      "Az ajánlások segítenek, de nem helyettesítik a keresést: a teljes kínálatot a Munkák oldalon böngészheted, és bárhova jelentkezhetsz.",
  },

  jelentkezeseim: {
    meta: { cim: "Jelentkezéseim" },
    cim: "Jelentkezéseim",
    leiras: "Ide gyűlnek a munkák, amikre jelentkeztél. Itt látod, hol tart mindegyik.",
    allapotok: {
      uj: {
        cimke: "Elküldve",
        magyarazat: "A munkáltató még nem nézte meg.",
      },
      megnezve: {
        cimke: "Megnézték",
        magyarazat: "A munkáltató megnyitotta a jelentkezésed.",
      },
      meghivva: {
        cimke: "Meghívtak",
        magyarazat: "A munkáltató fel akarja venni veled a kapcsolatot.",
      },
      elutasitva: {
        cimke: "Nem folytatják",
        magyarazat: "Ezúttal mást választottak. Ez nem rólad szól.",
      },
    },
    ures: {
      cim: "Még nem jelentkeztél sehova",
      leiras:
        "Nézz körül a munkák között, szűrj a feltételeidre, és jelentkezz egy kattintással. Önéletrajz nem kell hozzá.",
      gomb: "Munkák böngészése",
    },
    helyszinSrOnly: "Helyszín",
    berSrOnly: "Bér",
    penznemRovidites: "Ft",
    jelentkezesIdejeSrOnly: "Jelentkezés ideje",
    lablec:
      "A munkáltató a jelentkezéseket rangsorolva látja, indoklással — nem önéletrajzokat néz át. Minél pontosabb a profilod, annál előrébb kerülsz.",
  },

  ertesitesek: {
    meta: { cim: "Értesítések" },
    leiras:
      "Itt gyűlnek össze a fontos dolgok: mi történt a jelentkezéseiddel, és minden, amiről tudnod érdemes.",
    peldak: [
      "Ha a munkáltató megnézte a jelentkezésed",
      "Ha meghívnak beszélgetésre",
      "Ha új munka került fel, ami illik a feltételeidhez",
      "Ha régóta nem frissítetted a profilod — évente egyszer rákérdezünk",
    ],
  },

  profil: {
    meta: { cim: "Profilom" },
    cim: "Profilom",
    leiras:
      "Ez megy el minden jelentkezéseddel — és ez adja a sorrendet a munkáltatónál. A neved, a képed és az elérhetőséged nem megy vele.",

    lathatosag: {
      aktivCim: "Szerepelsz a jelöltkeresésben",
      inaktivCim: "Nem szerepelsz a jelöltkeresésben",
      aktivLeiras:
        "A munkáltatók a jelöltek között keresve is rád találhatnak, és megszólíthatnak. Az elérhetőséged ilyenkor sem látszik.",
      inaktivLeiras:
        "A munkáltatók keresésében nem jelensz meg. Böngészni és jelentkezni ettől függetlenül ugyanúgy tudsz.",
      elrejtesSrOnly: "Profil elrejtése",
      lathatovaSrOnly: "Profil láthatóvá tétele",
    },

    urlap: {
      lepesekNavCimke: "A profil kitöltésének lépései",
      lepesSzakmai: "Szakmai adatok",
      lepesSzemelyes: "Személyes adatok",

      szakmaiCim: "Mit dolgozol most?",
      szakmaiLeiras:
        "Ez a jelenlegi szakmád. Nem baj, ha másfelé szeretnél menni — azt a következő részben adod meg.",
      szakmaCimke: "Szakma",
      szakmaValasztas: "Válassz szakmát…",
      tapasztalatCimke: "Hány éve csinálod?",
      tapasztalatSugo: "Elég a nagyjábóli szám.",
      jogositvanyCimke: "Jogosítványok, gépkezelői engedélyek",
      jogositvanySugo:
        "Például: B kategória, targoncavezetői engedély, hegesztő vizsga.",
      vegzettsegCimke: "Legmagasabb végzettség",
      vegzettsegNemAdomMeg: "Nem adom meg",

      nyelvCim: "Milyen nyelveket beszélsz?",
      nyelvLeiras:
        "Válaszd ki a nyelvet, aztán jelöld be, milyen szinten beszéled. Külföldi munkánál sokszor ez az első kérdés.",

      erdeklodesCim: "Milyen munka érdekel?",
      erdeklodesLeiras:
        "Ezek alapján ajánlunk neked munkákat. Többet is választhatsz, és nem kell, hogy egyezzen a mostani szakmáddal.",

      feltetelekCim: "Mik a feltételeid?",
      feltetelekLeiras:
        "Ebből lesz a sorrend a munkáltatónál, és ebből ajánlunk neked munkát. Jelentkezni ettől függetlenül bárhova tudsz.",
      megyeCimke: "Megye",
      megyeValasztas: "Válassz megyét…",
      telepulesCimke: "Település",
      berigenyCimke: "Mennyi a legkevesebb, amiért elmennél? (Ft / hó, nettó)",
      berigenySugo:
        "Ennél kevesebbért nem ajánlunk neked munkát. Jelentkezni azért ide is tudsz, ha akarsz.",
      bejarasCimke: "Hány kilométert vállalsz oda-vissza naponta?",
      mikortolCimke: "Mikortól tudnál kezdeni?",
      mikortolSugo: "Hagyd üresen, ha azonnal.",
      szallasCimke: "Érdekel a szállásos munka",
      szallasSugo: "Ha van munkásszálló, távolabbi helyeket is ajánlunk.",
      muszakCimke: "Vállalok több műszakot",

      bemutatkozasCim: "Mit érdemes tudni rólad?",
      bemutatkozasLeiras:
        "Írd le a saját szavaiddal. Nem kell szépen fogalmazni — hamarosan segítünk kérdésekkel, hogy ez könnyebb legyen.",
      bemutatkozasMezo: "Rövid bemutatkozás",
      bemutatkozasPelda:
        "Például: 8 éve dolgozom raktárban, targoncáznom is van engedélyem…",

      tovabbGomb: "Tovább a személyes adatokhoz",

      szemelyesCim: "Személyes adatok",
      szemelyesLeirasEros: "Ezt a munkáltatók nem látják.",
      szemelyesLeiras:
        "Amikor jelentkezel valahova, a munkáltató a szakmádat és a feltételeidet kapja meg. A neved, a képed és az elérhetőséged csak akkor, ha megerősíted.",

      nevCimke: "Név",
      nevRovidHiba: "Add meg a neved.",
      nevTulHosszuHiba: "Ez túl hosszú név.",

      emailCimke: "E-mail-cím",
      emailSugo: "Ezzel lépsz be, és ide küldjük az értesítéseket.",
      emailErvenytelenHiba: "Ez az e-mail-cím nem tűnik érvényesnek.",
      emailFoglaltHiba: "Ezzel az e-mail-címmel már van fiók.",

      szuletesiDatumCimke: "Születési dátum",
      szuletesiDatumSugo:
        "A munkaviszonyhoz kell, és van munka, ami korhoz kötött. A rangsorolásba nem számít bele.",
      szuletesiDatumErvenytelenHiba: "Ez a dátum nem érvényes.",
      szuletesiDatumEvHiba: "Ellenőrizd a születési évet.",

      telefonCimke: "Telefonszám",
      telefonSugoElotag: "A legtöbb munkáltató telefonon keresne.",
      telefonPlaceholder: "+36 30 123 4567",

      visszaGomb: "Vissza",
      mentesGomb: "Profil mentése",
      elmentve: "Elmentve.",
      belepesUjraHiba: "Lépj be újra.",
    },

    fenykep: {
      elonezetAlt: "A profilképed előnézete",
      feltoltesGomb: "Kép feltöltése",
      masikGomb: "Másik képet választok",
      folyamatban: "Egy pillanat…",
      eltavolitasGomb: "Eltávolítás",
      leiras:
        "Nem kötelező. Egy hétköznapi, jól látható arckép elég — nem kell hozzá öltöny. A munkáltató a jelentkezésednél nem látja.",
      hibaNemKep: "Ez nem képfájl. JPG vagy PNG kell.",
      hibaTulNagy: "Ez a kép túl nagy. Próbálj egy kisebbet.",
      hibaBeolvasas: "Ezt a képet nem sikerült beolvasni. Próbálj egy másikat.",
    },

    szakmaValaszto: {
      uresAllapot: "Válassz legalább egyet, hogy tudjunk ajánlani neked.",
      darabszam: tobb({
        one: "{n} munkakört választottál.",
        other: "{n} munkakört választottál.",
      }),
    },

    nyelvValaszto: {
      eltavolitasSrOnly: "{nyelv} eltávolítása",
      szintLegend: "{nyelv} — a tudásod szintje",
      hozzaadasCimke: "Nyelv hozzáadása",
      valasztasPlaceholder: "Válassz nyelvet…",
      uresAllapot:
        "Nem kötelező. Ha beszélsz nyelvet, itt add meg — sok külföldi munkánál ez dönt.",
      darabszam: tobb({
        one: "{n} nyelvet adtál meg.",
        other: "{n} nyelvet adtál meg.",
      }),
    },
  },
};
