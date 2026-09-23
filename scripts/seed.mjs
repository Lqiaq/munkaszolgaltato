/**
 * Teszt-adat betöltése az Ü0 bemutatóhoz.
 *
 * Kitalált profilok — NEM valódi személyek adatai. Ez szándékos: az éles
 * adatkezeléshez előbb el kell készülnie az adatkezelési tájékoztatónak.
 *
 * Futtatás:  node scripts/seed.mjs
 */
import { createClient } from "@libsql/client/web";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { adatbazisKliensAdatai } from "./kornyezet.mjs";

const db = createClient(adatbazisKliensAdatai());

// Ugyanazt a sémát futtatjuk, amit a migrációs szkript — így a seed üres
// adatbázison, önállóan is működik.
await db.executeMultiple(readFileSync("./lib/schema.sql", "utf8"));

/** Létezik-e már ilyen sor? A seed többször is futtatható. */
async function vanMar(sql, args) {
  const eredmeny = await db.execute({ sql, args });
  return eredmeny.rows.length > 0;
}

const most = Date.now();
const jelszo = bcrypt.hashSync("tesztjelszo123", 11);

const JELOLTEK = [
  ["Targoncavezető", 8, "Komárom-Esztergom", "Tatabánya", 420000, 50, 1, 1, "B kategória, targoncavezetői engedély", "Raktárban dolgozom, targoncás engedéllyel. Több műszakot is vállalok."],
  ["Targoncavezető", 3, "Komárom-Esztergom", "Oroszlány", 380000, 30, 0, 1, "Targoncavezetői engedély", "Három éve targoncázom, megbízható vagyok."],
  ["Hegesztő", 12, "Fejér", "Székesfehérvár", 550000, 60, 1, 1, "Hegesztő vizsga (AWI, MIG)", "AWI és MIG hegesztésben is otthon vagyok, 12 év tapasztalattal."],
  ["Hegesztő", 5, "Komárom-Esztergom", "Tata", 480000, 40, 0, 0, "Hegesztő vizsga", "Bevont elektródás és MIG hegesztés."],
  ["CNC-gépkezelő", 6, "Győr-Moson-Sopron", "Győr", 520000, 35, 0, 1, "CNC gépkezelői bizonyítvány", "Esztergályos és marós gépeken is dolgoztam."],
  ["Villanyszerelő", 15, "Pest", "Érd", 600000, 45, 0, 0, "B kategória, villanyszerelő szakvizsga", "Ipari és lakossági munkákat egyaránt vállalok."],
  ["Gépkocsivezető (C)", 9, "Hajdú-Bihar", "Debrecen", 500000, 200, 1, 1, "C+E kategória, GKI kártya", "Belföldi és nemzetközi fuvarozásban is dolgoztam."],
  ["Raktáros", 2, "Komárom-Esztergom", "Tatabánya", 340000, 25, 0, 1, "B kategória", "Két éve raktárban dolgozom, tanulok targoncázni."],
  ["Lakatos", 20, "Veszprém", "Veszprém", 570000, 40, 0, 0, "Lakatos szakmunkás bizonyítvány", "Húsz év a szakmában, szerkezeti lakatos munkák."],
  ["Betanított munkás", 1, "Komárom-Esztergom", "Oroszlány", 300000, 20, 0, 1, null, "Gyorsan tanulok, szeretnék szakmát szerezni."],
];

const USER_SQL =
  "INSERT INTO users (id, email, password_hash, role, nev, telefon, created_at) VALUES (?,?,?,?,?,?,?)";
const PROFIL_SQL = `
  INSERT INTO jelolt_profilok
    (user_id, szakma, tapasztalat_ev, megye, telepules, berigeny_min, bejaras_km,
     vallal_szallast, vallal_muszakot, mikortol, jogositvanyok, bemutatkozas, lathato, updated_at)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,1,?)
`;
const CEG_SQL =
  "INSERT INTO munkaltato_profilok (user_id, cegnev, adoszam, megye, telepules, updated_at) VALUES (?,?,?,?,?,?)";
const VAN_USER = "SELECT 1 FROM users WHERE email = ?";

let ujFelhasznalok = 0;
for (const [i, jelolt] of JELOLTEK.entries()) {
  const email = `jelolt${i + 1}@teszt.hu`;
  if (await vanMar(VAN_USER, [email])) continue;
  const [
    szakma, tapasztalatEv, megye, telepules, berigenyMin, bejarasKm,
    vallalSzallast, vallalMuszakot, jogositvanyok, bemutatkozas,
  ] = jelolt;
  const id = randomUUID();
  await db.batch([
    { sql: USER_SQL, args: [id, email, jelszo, "jelolt", `Teszt Jelölt ${i + 1}`, null, most] },
    {
      sql: PROFIL_SQL,
      args: [
        id, szakma, tapasztalatEv, megye, telepules, berigenyMin, bejarasKm,
        vallalSzallast, vallalMuszakot, null, jogositvanyok, bemutatkozas, most,
      ],
    },
  ]);
  ujFelhasznalok++;
}

if (!(await vanMar(VAN_USER, ["ceg@teszt.hu"]))) {
  const id = randomUUID();
  await db.batch([
    { sql: USER_SQL, args: [id, "ceg@teszt.hu", jelszo, "munkaltato", "Teszt Ügyintéző", null, most] },
    { sql: CEG_SQL, args: [id, "Teszt Ipari Kft.", null, "Komárom-Esztergom", "Tatabánya", most] },
  ]);
  ujFelhasznalok++;
}

if (!(await vanMar(VAN_USER, ["admin@teszt.hu"]))) {
  await db.execute({
    sql: USER_SQL,
    args: [randomUUID(), "admin@teszt.hu", jelszo, "admin", "Teszt Admin", null, most],
  });
  ujFelhasznalok++;
}

/**
 * Minta-pozíciók a publikus munkalehetőség-oldalhoz.
 *
 * ⚠️ Kitalált cégek és állások — NEM valódi hirdetések. Az oldal ezekkel
 * mutatja meg, mire számíthat a jelölt, amíg valódi munkáltatók nincsenek.
 */
const POZICIOK = [
  {
    cegnev: "Fém-Tech Kft.",
    pozicio: "Hegesztő (AWI/MIG)",
    szakma: "Hegesztő",
    megye: "Komárom-Esztergom",
    telepules: "Tatabánya",
    berMin: 450000, berMax: 560000,
    muszak: "Két műszak", szallas: 0, azonnali: 1,
    leiras: "Fémszerkezetek gyártása, elsősorban AWI és MIG hegesztés. Kis csapat, gépesített műhely, tiszta munkakörnyezet.",
    elvarasok: "Hegesztő vizsga · Legalább 2 év tapasztalat · Rajzolvasás alapszinten",
  },
  {
    cegnev: "Logisztik Zrt.",
    pozicio: "Targoncavezető",
    szakma: "Targoncavezető",
    megye: "Komárom-Esztergom",
    telepules: "Oroszlány",
    berMin: 380000, berMax: 430000,
    muszak: "Három műszak", szallas: 1, azonnali: 1,
    leiras: "Raktári anyagmozgatás homlokvillás targoncával. Szállást biztosítunk a távolabbról érkezőknek.",
    elvarasok: "Targoncavezetői engedély · Műszakvállalás · Megbízhatóság",
  },
  {
    cegnev: "Precíz Ipar Kft.",
    pozicio: "CNC-gépkezelő",
    szakma: "CNC-gépkezelő",
    megye: "Győr-Moson-Sopron",
    telepules: "Győr",
    berMin: 520000, berMax: 640000,
    muszak: "Két műszak", szallas: 0, azonnali: 0,
    leiras: "Forgácsolt alkatrészek gyártása CNC esztergán és marón. Betanítást biztosítunk a gépeinkre.",
    elvarasok: "CNC gépkezelői bizonyítvány · Mérőeszközök ismerete · Precíz munkavégzés",
  },
  {
    cegnev: "Volt-Ép Kft.",
    pozicio: "Villanyszerelő",
    szakma: "Villanyszerelő",
    megye: "Fejér",
    telepules: "Székesfehérvár",
    berMin: 600000, berMax: 750000,
    muszak: "Egy műszak", szallas: 0, azonnali: 1,
    leiras: "Ipari és lakossági villanyszerelési munkák a régióban. Céges autót és szerszámot biztosítunk.",
    elvarasok: "Villanyszerelő szakvizsga · B kategóriás jogosítvány · Önálló munkavégzés",
  },
  {
    cegnev: "Duna Trans Kft.",
    pozicio: "Nemzetközi gépkocsivezető",
    szakma: "Gépkocsivezető (E)",
    megye: "Hajdú-Bihar",
    telepules: "Debrecen",
    berMin: 700000, berMax: 900000,
    muszak: "Rugalmas", szallas: 0, azonnali: 0,
    leiras: "Nyugat-európai fuvarok, kéthetes turnusokban. Új, automata váltós vontatók.",
    elvarasok: "C+E kategória · GKI kártya · Digitális tachográf kártya · Alap német vagy angol",
  },
  {
    cegnev: "Alföld Raktár Kft.",
    pozicio: "Raktáros",
    szakma: "Raktáros",
    megye: "Hajdú-Bihar",
    telepules: "Debrecen",
    berMin: 340000, berMax: 400000,
    muszak: "Két műszak", szallas: 0, azonnali: 1,
    leiras: "Árubevételezés, komissiózás, készletellenőrzés kézi terminállal. Betanítás az első két hétben.",
    elvarasok: "Alapfokú számítógépes ismeret · Pontosság · Fizikai terhelhetőség",
  },
  {
    cegnev: "Kelet-Építő Kft.",
    pozicio: "Kőműves",
    szakma: "Kőműves",
    megye: "Szabolcs-Szatmár-Bereg",
    telepules: "Nyíregyháza",
    berMin: 420000, berMax: 520000,
    muszak: "Egy műszak", szallas: 1, azonnali: 1,
    leiras: "Családi házak és kisebb társasházak szerkezetépítése. Vidéki munkáknál szállás és napidíj jár.",
    elvarasok: "Kőműves szakma · Falazás, vakolás önállóan · Csapatmunka",
  },
  {
    cegnev: "Panoráma Nyílászáró Kft.",
    pozicio: "Asztalos",
    szakma: "Asztalos",
    megye: "Veszprém",
    telepules: "Pápa",
    berMin: 450000, berMax: 550000,
    muszak: "Egy műszak", szallas: 0, azonnali: 0,
    leiras: "Egyedi bútorok és fa nyílászárók gyártása géppark mellett. Nem sorozatgyártás, változatos munka.",
    elvarasok: "Asztalos végzettség · Gépi megmunkálás ismerete · Igényes kivitelezés",
  },
  {
    cegnev: "Szerviz Pont Bt.",
    pozicio: "Autószerelő",
    szakma: "Autószerelő",
    megye: "Pest",
    telepules: "Gödöllő",
    berMin: 480000, berMax: 620000,
    muszak: "Egy műszak", szallas: 0, azonnali: 1,
    leiras: "Márkafüggetlen szerviz, futómű- és motorjavítás. Diagnosztikai eszközök és emelők adottak.",
    elvarasok: "Autószerelő szakma · Diagnosztika alapszinten · B kategória",
  },
  {
    cegnev: "Metál Profil Zrt.",
    pozicio: "Lakatos",
    szakma: "Lakatos",
    megye: "Borsod-Abaúj-Zemplén",
    telepules: "Miskolc",
    berMin: 400000, berMax: 500000,
    muszak: "Két műszak", szallas: 1, azonnali: 1,
    leiras: "Acélszerkezetek összeállítása rajz alapján, üzemi körülmények között. Munkásszállót biztosítunk.",
    elvarasok: "Lakatos szakma · Rajzolvasás · Hegesztési alapismeret előny",
  },
  {
    cegnev: "Város-Fenntartó Kft.",
    pozicio: "Karbantartó",
    szakma: "Karbantartó",
    megye: "Budapest",
    telepules: "Budapest",
    berMin: 430000, berMax: 520000,
    muszak: "Egy műszak", szallas: 0, azonnali: 0,
    leiras: "Épületgépészeti és általános karbantartás irodaházakban. Ügyeleti beosztás nincs.",
    elvarasok: "Műszaki végzettség · Villanyszerelői vagy vízszerelői alapok · Önállóság",
  },
  {
    cegnev: "AquaTherm Szerelő Kft.",
    pozicio: "Vízvezeték-szerelő",
    szakma: "Vízvezeték-szerelő",
    megye: "Budapest",
    telepules: "Budapest",
    berMin: 550000, berMax: 700000,
    muszak: "Egy műszak", szallas: 0, azonnali: 1,
    leiras: "Épületgépészeti kivitelezés új építésű társasházakban. Anyagot és szerszámot a cég ad.",
    elvarasok: "Vízvezeték-szerelő szakma · Réz- és műanyagcső szerelés · B kategória",
  },
  {
    cegnev: "Balaton Vendéglátó Kft.",
    pozicio: "Szakács",
    szakma: "Szakács",
    megye: "Somogy",
    telepules: "Siófok",
    berMin: 450000, berMax: 600000,
    muszak: "Rugalmas", szallas: 1, azonnali: 1,
    leiras: "Egész éves üzemelés, à la carte konyha. Szezonban szállást és étkezést biztosítunk.",
    elvarasok: "Szakács végzettség · Legalább 2 év konyhai tapasztalat · Terhelhetőség",
  },
  {
    cegnev: "Fehér Konyha Kft.",
    pozicio: "Konyhai kisegítő",
    szakma: "Konyhai kisegítő",
    megye: "Csongrád-Csanád",
    telepules: "Szeged",
    berMin: 300000, berMax: 340000,
    muszak: "Két műszak", szallas: 0, azonnali: 1,
    leiras: "Közétkeztetési konyha, előkészítés és mosogatás. Végzettség nem szükséges, betanítunk.",
    elvarasok: "Egészségügyi kiskönyv · Pontos érkezés · Csapatmunka",
  },
  {
    cegnev: "Autoline Beszállító Zrt.",
    pozicio: "Összeszerelő",
    szakma: "Összeszerelő",
    megye: "Bács-Kiskun",
    telepules: "Kecskemét",
    berMin: 360000, berMax: 420000,
    muszak: "Három műszak", szallas: 1, azonnali: 1,
    leiras: "Autóipari részegységek szerelése, betanított munkakör. Céges busz több településről indul.",
    elvarasok: "Műszakvállalás · Monotónia tűrése · Nem szükséges végzettség",
  },
  {
    cegnev: "Tiszta Terek Kft.",
    pozicio: "Takarító",
    szakma: "Takarító",
    megye: "Pest",
    telepules: "Budaörs",
    berMin: 280000, berMax: 330000,
    muszak: "Rugalmas", szallas: 0, azonnali: 1,
    leiras: "Irodaház napi takarítása, délutáni műszakban. Részmunkaidő is megbeszélhető.",
    elvarasok: "Megbízhatóság · Önálló munkavégzés",
  },
  {
    cegnev: "Nyugat-Logisztika Kft.",
    pozicio: "Targoncavezető (magasemelő)",
    szakma: "Targoncavezető",
    megye: "Győr-Moson-Sopron",
    telepules: "Mosonmagyaróvár",
    berMin: 440000, berMax: 520000,
    muszak: "Két műszak", szallas: 1, azonnali: 0,
    leiras: "Magasraktári anyagmozgatás tolóoszlopos targoncával. Szállás a telephely mellett.",
    elvarasok: "Targoncavezetői engedély (3324) · Magasemelő tapasztalat · Műszakvállalás",
  },
  {
    cegnev: "Színes Homlokzat Kft.",
    pozicio: "Festő, mázoló",
    szakma: "Festő, mázoló",
    megye: "Zala",
    telepules: "Zalaegerszeg",
    berMin: 380000, berMax: 460000,
    muszak: "Egy műszak", szallas: 1, azonnali: 1,
    leiras: "Homlokzati és beltéri festés, hőszigetelés. Állványozás nem feladat, külön csapat végzi.",
    elvarasok: "Festő szakma vagy gyakorlat · Magasban végzett munka vállalása",
  },
  {
    cegnev: "Tető és Váz Kft.",
    pozicio: "Ács",
    szakma: "Ács",
    megye: "Heves",
    telepules: "Eger",
    berMin: 460000, berMax: 580000,
    muszak: "Egy műszak", szallas: 1, azonnali: 0,
    leiras: "Tetőszerkezetek készítése és felújítása. Régiós munkák, hazajárással vagy szállással.",
    elvarasok: "Ács szakma · Legalább 3 év tapasztalat · Magasban végzett munka",
  },
  {
    cegnev: "Regio Fuvar Kft.",
    pozicio: "Belföldi gépkocsivezető",
    szakma: "Gépkocsivezető (C)",
    megye: "Jász-Nagykun-Szolnok",
    telepules: "Szolnok",
    berMin: 480000, berMax: 560000,
    muszak: "Egy műszak", szallas: 0, azonnali: 1,
    leiras: "Belföldi disztribúció, minden este otthon. Nyerges nem, csak szólógépjármű.",
    elvarasok: "C kategória · GKI kártya · Digitális kártya · Áruátadási fegyelem",
  },
];

const POZICIO_SQL = `
  INSERT INTO poziciok
    (id, munkaltato_id, cegnev, pozicio, szakma, megye, telepules, ber_min, ber_max,
     muszak, szallas, azonnali, leiras, elvarasok, publikus, created_at)
  VALUES (?,NULL,?,?,?,?,?,?,?,?,?,?,?,?,1,?)
`;

/**
 * A pozíciók feladási ideje szétterítve az elmúlt két hétre.
 *
 * Ha mind ugyanabban a másodpercben keletkezik, a lista holtnak látszik: a
 * „ma került fel" örökre nulla, és a „legfrissebb" rendezésnek sincs értelme.
 * Az első néhány mai, hogy legyen friss tétel is.
 */
const ORA = 60 * 60 * 1000;
function feladasIdeje(i) {
  if (i < 2) return most - (3 + i * 4) * ORA;
  return most - (i - 1) * 22 * ORA;
}

let ujPoziciok = 0;
for (const [pozSorszam, z] of POZICIOK.entries()) {
  const van = await vanMar(
    "SELECT 1 FROM poziciok WHERE cegnev = ? AND pozicio = ?",
    [z.cegnev, z.pozicio]
  );
  if (van) continue;
  await db.execute({
    sql: POZICIO_SQL,
    args: [
      randomUUID(), z.cegnev, z.pozicio, z.szakma, z.megye, z.telepules,
      z.berMin, z.berMax, z.muszak, z.szallas, z.azonnali, z.leiras, z.elvarasok,
      feladasIdeje(pozSorszam),
    ],
  });
  ujPoziciok++;
}

/**
 * A próbacéghez rendelünk néhány pozíciót, és jelentkezéseket teszünk rájuk.
 *
 * Enélkül a munkáltatói oldalon nincs mit rangsorolni — márpedig a rangsor a
 * termék lényege, azt kell tudni megmutatni.
 */
const cegSor = await db.execute({
  sql: "SELECT id FROM users WHERE email = ?",
  args: ["ceg@teszt.hu"],
});
const cegId = cegSor.rows[0]?.id;

let atvett = 0;
let ujJelentkezesek = 0;

if (cegId) {
  // Három mintapozíció a próbacéghez kerül — ezekre lehet jelentkezni,
  // és ezek rangsorát látja a munkáltatói oldalon.
  const CEGES = ["Targoncavezető", "Hegesztő (AWI/MIG)", "Raktáros"];
  for (const nev of CEGES) {
    const r = await db.execute({
      sql: "UPDATE poziciok SET munkaltato_id = ? WHERE pozicio = ? AND munkaltato_id IS NULL",
      args: [cegId, nev],
    });
    atvett += r.rowsAffected ?? 0;
  }

  const cegesPoziciok = await db.execute({
    sql: "SELECT id FROM poziciok WHERE munkaltato_id = ?",
    args: [cegId],
  });
  const jeloltek = await db.execute({
    sql: "SELECT id FROM users WHERE role = 'jelolt' ORDER BY email",
  });

  // Minden céges pozícióra jelentkezik néhány jelölt — köztük olyanok is,
  // akik nem illenek rá. Ez szándékos: a rangsor akkor mond valamit, ha van
  // mit sorba rakni, és a gyengébb illeszkedés indoklása is látszik.
  for (const [i, poz] of cegesPoziciok.rows.entries()) {
    const kivalasztott = jeloltek.rows.filter((_, j) => (j + i) % 2 === 0);
    for (const j of kivalasztott) {
      const van = await vanMar(
        "SELECT 1 FROM jelentkezesek WHERE pozicio_id = ? AND jelolt_id = ?",
        [poz.id, j.id]
      );
      if (van) continue;
      await db.execute({
        sql: "INSERT INTO jelentkezesek (id, pozicio_id, jelolt_id, uzenet, allapot, created_at) VALUES (?,?,?,?,?,?)",
        // Szétterítve az elmúlt tíz napra: ha mind egyszerre érkezne, a
        // „legutóbbi jelentkezés" és a dátumoszlop értelmét vesztené.
        args: [randomUUID(), poz.id, j.id, null, "uj", most - ujJelentkezesek * 17 * ORA],
      });
      ujJelentkezesek++;
    }
  }
}

console.log(`Kész. ${ujFelhasznalok} új felhasználó, ${ujPoziciok} új pozíció.`);
console.log(`A próbacéghez ${atvett} pozíció került, ${ujJelentkezesek} új jelentkezéssel.`);
console.log("Belépés: jelolt1@teszt.hu / ceg@teszt.hu / admin@teszt.hu — jelszó: tesztjelszo123");
