/**
 * Teszt-adat betöltése az Ü0 bemutatóhoz.
 *
 * Kitalált profilok — NEM valódi személyek adatai. Ez szándékos: az éles
 * adatkezeléshez előbb el kell készülnie az adatkezelési tájékoztatónak.
 *
 * Futtatás:  node scripts/seed.mjs
 */
import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { readFileSync, mkdirSync } from "node:fs";

mkdirSync("./data", { recursive: true });
const db = new Database("./data/munkaeropiac.db");

// Ugyanazt a sémát futtatjuk, amit az alkalmazás — így a seed önállóan is
// működik, üres adatbázison is.
db.exec(readFileSync("./lib/schema.sql", "utf8"));
const most = Date.now();
const jelszo = bcrypt.hashSync("tesztjelszo123", 10);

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

const beszurUser = db.prepare(
  "INSERT INTO users (id, email, password_hash, role, nev, telefon, created_at) VALUES (?,?,?,?,?,?,?)"
);
const beszurProfil = db.prepare(`
  INSERT INTO jelolt_profilok
    (user_id, szakma, tapasztalat_ev, megye, telepules, berigeny_min, bejaras_km,
     vallal_szallast, vallal_muszakot, mikortol, jogositvanyok, bemutatkozas, lathato, updated_at)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,1,?)
`);
const beszurCeg = db.prepare(
  "INSERT INTO munkaltato_profilok (user_id, cegnev, adoszam, megye, telepules, updated_at) VALUES (?,?,?,?,?,?)"
);

let db_uj = 0;
JELOLTEK.forEach((j, i) => {
  const email = `jelolt${i + 1}@teszt.hu`;
  if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(email)) return;
  const id = randomUUID();
  beszurUser.run(id, email, jelszo, "jelolt", `Teszt Jelölt ${i + 1}`, null, most);
  beszurProfil.run(id, j[0], j[1], j[2], j[3], j[4], j[5], j[6], j[7], null, j[8], j[9], most);
  db_uj++;
});

if (!db.prepare("SELECT 1 FROM users WHERE email = ?").get("ceg@teszt.hu")) {
  const id = randomUUID();
  beszurUser.run(id, "ceg@teszt.hu", jelszo, "munkaltato", "Teszt Ügyintéző", null, most);
  beszurCeg.run(id, "Teszt Ipari Kft.", null, "Komárom-Esztergom", "Tatabánya", most);
  db_uj++;
}

if (!db.prepare("SELECT 1 FROM users WHERE email = ?").get("admin@teszt.hu")) {
  const id = randomUUID();
  beszurUser.run(id, "admin@teszt.hu", jelszo, "admin", "Teszt Admin", null, most);
  db_uj++;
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

const beszurPozicio = db.prepare(`
  INSERT INTO poziciok
    (id, munkaltato_id, cegnev, pozicio, szakma, megye, telepules, ber_min, ber_max,
     muszak, szallas, azonnali, leiras, elvarasok, publikus, created_at)
  VALUES (?,NULL,?,?,?,?,?,?,?,?,?,?,?,?,1,?)
`);

let poz_uj = 0;
POZICIOK.forEach((z) => {
  if (db.prepare("SELECT 1 FROM poziciok WHERE cegnev = ? AND pozicio = ?").get(z.cegnev, z.pozicio)) return;
  beszurPozicio.run(
    randomUUID(), z.cegnev, z.pozicio, z.szakma, z.megye, z.telepules,
    z.berMin, z.berMax, z.muszak, z.szallas, z.azonnali, z.leiras, z.elvarasok, most
  );
  poz_uj++;
});

console.log(`Kész. ${db_uj} új felhasználó, ${poz_uj} új pozíció.`);
console.log("Belépés: jelolt1@teszt.hu / ceg@teszt.hu / admin@teszt.hu — jelszó: tesztjelszo123");
