/**
 * Telefonszám ellenőrzése és egységesítése.
 *
 * ## Miért kell
 *
 * Korábban bármi átment, aminek volt hat karaktere — huszonöt számjegy is.
 * A telefonszám viszont a **legfontosabb mező az egész profilban**: a
 * kapcsolatfelvétel ezen áll vagy bukik, és egy elgépelt szám nem hibaüzenet,
 * hanem egy jelölt, akit soha nem hívnak vissza.
 *
 * ## Amit elfogadunk
 *
 * Magyar számot négyféleképpen írnak le, és mind a négy helyes:
 *
 * ```
 * +36 30 123 4567     0036 30 123 4567
 * 06 30 123 4567      30/123-4567
 * ```
 *
 * A tárolt alak mindig egy: `+36 30 123 4567`. Így a munkáltató mindenkinél
 * ugyanazt látja, és nem kell találgatnia, hogy a „06" mit takar.
 *
 * Külföldi számot is elfogadunk `+` előtaggal (E.164), mert a célközönség egy
 * része osztrák vagy német számot használ — azt viszont nem formázzuk, mert
 * országonként más a tagolás.
 *
 * ## A hosszak
 *
 * A magyar belföldi szám előhívó nélkül **8 vagy 9 számjegy**, és nem
 * mindegy, melyik: a mobil (20/30/31/50/70) mindig 9, a budapesti (1) és a
 * vidéki körzetszámos mindig 8. Enélkül a „+36 30 123 456789" is átmenne.
 */

/** Ami a tagolásból jöhet, és nem része a számnak. */
const ELVALASZTOK = /[\s()/.–—-]/g;

/** Magyar előhívók, ahogy le szokták írni. */
const ELOHIVO = /^(?:\+36|0036|06|36)(\d+)$/;

/** Mobilszolgáltatói előhívók — ezek után mindig hét számjegy jön. */
const MOBIL = /^(?:20|30|31|50|70)/;

/** Belföldi szám előhívó nélkül: helyes-e a hossza a körzet szerint. */
function hosszStimmel(szamok: string): boolean {
  if (MOBIL.test(szamok)) return szamok.length === 9;
  // Budapest egyjegyű körzet + hét szám, vidék kétjegyű + hat — mindkettő 8.
  return szamok.length === 8;
}

/** Magyar számként próbálja értelmezni. Előhívóval és anélkül is. */
function magyarProbal(t: string): string | null {
  const elohivos = ELOHIVO.exec(t);
  if (elohivos && hosszStimmel(elohivos[1])) return magyarFormaz(elohivos[1]);
  // Előhívó nélkül leírva: „30 123 4567". Ez az ág fogja meg azt is, amikor a
  // szám maga kezdődik 36-tal (egri körzet), és az előhívós értelmezés bukott.
  if (/^\d+$/.test(t) && hosszStimmel(t)) return magyarFormaz(t);
  return null;
}

/**
 * Ellenőrzés és egységesítés.
 *
 * @returns a tárolható alak, üres bemenetre `""`, érvénytelenre `null`.
 */
export function telefonNormalizal(nyers: string): string | null {
  const t = nyers.replace(ELVALASZTOK, "");
  if (t === "") return "";

  const magyar = magyarProbal(t);
  if (magyar) return magyar;

  // Ha magyar előhívóval indul, de nem jött ki belőle érvényes szám, akkor
  // hibás. Külföldiként átengedni súlyos hiba lenne: a „+36 30 123 456789"
  // simán megfelelne az E.164 alaknak, és senki nem venné észre.
  if (/^(?:\+36|0036|06)/.test(t)) return null;

  // Külföldi szám, nemzetközi alakban. Nem formázzuk: országonként más a
  // tagolás, és rosszul tagolva nehezebb elolvasni, mint tagolatlanul.
  if (/^\+\d{8,15}$/.test(t)) return t;

  return null;
}

/**
 * Magyar szám tagolása.
 *
 * Kilenc számjegy = kétjegyű körzet + hét (mobil). Nyolc számjegy = Budapest
 * (`1` + hét) vagy vidéki körzet (kettő + hat) — az első számjegy dönti el.
 */
function magyarFormaz(szamok: string): string {
  if (szamok.length === 9) {
    return `+36 ${szamok.slice(0, 2)} ${szamok.slice(2, 5)} ${szamok.slice(5)}`;
  }
  if (szamok.startsWith("1")) {
    return `+36 1 ${szamok.slice(1, 4)} ${szamok.slice(4)}`;
  }
  return `+36 ${szamok.slice(0, 2)} ${szamok.slice(2, 5)} ${szamok.slice(5)}`;
}

/** Egységes hibaüzenet — mindkét űrlapon ugyanaz jelenjen meg. */
export const TELEFON_HIBA =
  "Ez nem tűnik érvényes telefonszámnak. Például: +36 30 123 4567";

/** Egységes súgószöveg a mező alá. */
export const TELEFON_SUGO = "Például: +36 30 123 4567 vagy 06 30 123 4567.";
