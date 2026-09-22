/**
 * Jelszóerősség-ellenőrzés.
 *
 * ## Miért nem elég a „legalább 8 karakter"
 *
 * Korábban ennyi volt a szabály, és az `aaaaaaaa` átment rajta. A hossz
 * önmagában nem erősség: nyolc azonos betű ugyanolyan gyorsan kitalálható,
 * mint egy.
 *
 * ## Mit nézünk
 *
 * A szabályok a NIST SP 800-63B irányelveit követik, egy engedménnyel:
 *
 * 1. **Hossz** — legalább 10, legfeljebb 128 karakter.
 * 2. **Változatosság** — legalább 5 különböző karakter.
 * 3. **Nincs ismétlődés** — ugyanaz a karakter legfeljebb háromszor egymás után.
 * 4. **Nincs sorozat** — `12345`, `abcde`, `qwertz`, visszafelé is.
 * 5. **Nem közismert jelszó** — `jelszo123`, `password1` és társaik.
 * 6. **Nem tartalmazza a nevet vagy az e-mail-címet.**
 * 7. **Két karakterfajta** — kis- és nagybetű, szám, jel közül legalább kettő.
 *
 * A 7. pont az engedmény: a NIST nem ajánl összetételi szabályt, mert az
 * embereket `Jelszo1!` típusú mintákra szoktatja. **16 karakter felett ezért
 * nem kérjük** — egy hosszú jelmondat (`kiskutya ugat a kertben`) egyetlen
 * karakterfajtával is erős.
 *
 * ## Miért kódokat ad vissza
 *
 * Ugyanez a függvény fut a böngészőben (erősségjelző) és a szerveren
 * (kikényszerítés), és a felület háromnyelvű. A szöveget a szótár adja.
 *
 * ⚠️ A böngészőbeli ellenőrzés csak kényelem. A **szerver** az, ami
 * elutasít — a kliensoldali kód megkerülhető.
 */

export type JelszoHiba =
  | "rovid"
  | "hosszu"
  | "egyforma"
  | "ismetlodes"
  | "sorozat"
  | "kozismert"
  | "szemelyes"
  | "egyfele";

export type JelszoErtekeles = {
  ok: boolean;
  hibak: JelszoHiba[];
  /** 0–4. A felület erősségjelzőjéhez; a döntést az `ok` hozza. */
  erosseg: 0 | 1 | 2 | 3 | 4;
};

export const JELSZO_MIN = 10;
export const JELSZO_MAX = 128;
const JELMONDAT_HOSSZ = 16;
const MIN_KULONBOZO = 5;
const MAX_ISMETLES = 3;
const SOROZAT_HOSSZ = 5;

/**
 * Billentyűzetsorok — a magyar QWERTZ-t is, mert itt a `qwertz` és az
 * `yxcvb` a gyakori, nem a `qwerty` és a `zxcvb`.
 */
const BILLENTYUSOROK = [
  "1234567890",
  "qwertzuiop",
  "qwertyuiop",
  "asdfghjkl",
  "yxcvbnm",
  "zxcvbnm",
  "abcdefghijklmnopqrstuvwxyz",
];

/**
 * Közismert jelszavak — a nemzetközi toplisták eleje és a magyar gyakoriak.
 *
 * Nem teljes lista, és nem is kell annak lennie: a sorozat- és
 * ismétlésszabály a nagy részüket amúgy is kiszűri. Ez a maradék, ami
 * formailag rendben lenne, mégis az első, amit egy támadó kipróbál.
 */
const KOZISMERT = new Set([
  "password", "jelszo", "jelszavam", "admin", "letmein", "welcome",
  "iloveyou", "monkey", "dragon", "master", "sunshine", "princess",
  "football", "baseball", "shadow", "superman", "trustno", "michael",
  "szeretlek", "kiskutya", "cicamica", "macska", "kutyus", "szerelem",
  "magyarorszag", "budapest", "debrecen", "szeged", "ferencvaros",
  "readymatch", "munkaeropiac", "munka", "allas",
  "teszt", "tesztelek", "belepes", "valami", "semmi", "nemtudom",
  "qwertz", "qwerty", "asdfgh", "yxcvbn",
]);

function sorozatE(s: string): boolean {
  const kis = s.toLowerCase();
  for (const sor of BILLENTYUSOROK) {
    const visszafele = [...sor].reverse().join("");
    for (let i = 0; i + SOROZAT_HOSSZ <= sor.length; i++) {
      if (kis.includes(sor.slice(i, i + SOROZAT_HOSSZ))) return true;
      if (kis.includes(visszafele.slice(i, i + SOROZAT_HOSSZ))) return true;
    }
  }
  return false;
}

function ismetlodikE(s: string): boolean {
  let futam = 1;
  for (let i = 1; i < s.length; i++) {
    futam = s[i] === s[i - 1] ? futam + 1 : 1;
    if (futam > MAX_ISMETLES) return true;
  }
  return false;
}

/**
 * Közismert-e — a végéről levágott számokkal és jelekkel is.
 *
 * A `jelszo2024!` ugyanaz a jelszó, mint a `jelszo`: a támadó szótára
 * pontosan így bővít.
 */
function kozismertE(s: string): boolean {
  const kis = egyszerusit(s);
  const mag = kis.replace(/[\d\W_]+$/, "").replace(/^[\d\W_]+/, "");
  return KOZISMERT.has(kis) || (mag.length >= 4 && KOZISMERT.has(mag));
}

/** Kisbetű, ékezet nélkül — a `Kovács` név így a `kovacs` jelszót is megfogja. */
function egyszerusit(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function szemelyesE(s: string, szemelyes: string[]): boolean {
  const kis = egyszerusit(s);
  return szemelyes
    .flatMap((x) => egyszerusit(x).split(/[\s@._-]+/))
    .filter((resz) => resz.length >= 4)
    .some((resz) => kis.includes(resz));
}

function karakterfajtak(s: string): number {
  return [/[a-záéíóöőúüű]/, /[A-ZÁÉÍÓÖŐÚÜŰ]/, /\d/, /[^\p{L}\d]/u].filter(
    (m) => m.test(s)
  ).length;
}

/**
 * @param szemelyes  A felhasználó neve és e-mail-címe — ezek ne legyenek a
 *                   jelszóban. Regisztrációkor ismert, jelszócserénél nem
 *                   mindig; ilyenkor üres lista.
 */
export function jelszoErtekel(
  jelszo: string,
  szemelyes: string[] = []
): JelszoErtekeles {
  const hibak: JelszoHiba[] = [];
  const hossz = [...jelszo].length;

  if (hossz < JELSZO_MIN) hibak.push("rovid");
  if (hossz > JELSZO_MAX) hibak.push("hosszu");
  if (new Set(jelszo).size < MIN_KULONBOZO) hibak.push("egyforma");
  if (ismetlodikE(jelszo)) hibak.push("ismetlodes");
  if (sorozatE(jelszo)) hibak.push("sorozat");
  if (kozismertE(jelszo)) hibak.push("kozismert");
  if (szemelyesE(jelszo, szemelyes)) hibak.push("szemelyes");

  const fajtak = karakterfajtak(jelszo);
  if (hossz < JELMONDAT_HOSSZ && fajtak < 2) hibak.push("egyfele");

  // Az erősségjelző a hibáktól függetlenül is mozog, hogy gépelés közben
  // látszódjon a haladás — de „ok" csak hibátlan jelszóra jár.
  let erosseg = 0;
  if (hossz >= JELSZO_MIN) erosseg++;
  if (hossz >= 14) erosseg++;
  if (fajtak >= 3) erosseg++;
  if (hossz >= JELMONDAT_HOSSZ || fajtak >= 4) erosseg++;
  if (hibak.length > 0) erosseg = Math.min(erosseg, 1);

  return {
    ok: hibak.length === 0,
    hibak,
    erosseg: erosseg as JelszoErtekeles["erosseg"],
  };
}
