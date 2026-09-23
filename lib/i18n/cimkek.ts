import type { Szotar } from "./szotar/hu";

/**
 * Törzsadat-értékek megjelenítése az aktuális nyelven.
 *
 * Az adatbázisban a magyar érték a kulcs (lásd `szotar/hu/torzsadat.ts`).
 * Ezek a függvények a kulcsból címkét adnak; ismeretlen kulcsra magát a
 * kulcsot, hogy egy régi vagy szabad szövegként beírt érték se tűnjön el.
 *
 * A `torzsadat` részfát kapják, nem az egész szótárat — így kliensoldali
 * komponens is használhatja, ha csak ezt a részt kapta meg propként.
 */
type Torzsadat = Szotar["torzsadat"];
type Kulcs = string | null | undefined;

function cimkeVagyKulcs(cimkek: Record<string, string>, kulcs: Kulcs): string {
  return kulcs ? (cimkek[kulcs] ?? kulcs) : "";
}

export function szakmaCimke(td: Torzsadat, kulcs: Kulcs) {
  return cimkeVagyKulcs(td.szakmak, kulcs);
}

export function muszakCimke(td: Torzsadat, kulcs: Kulcs) {
  return cimkeVagyKulcs(td.muszakok, kulcs);
}

export function vegzettsegCimke(td: Torzsadat, kulcs: Kulcs) {
  return cimkeVagyKulcs(td.vegzettsegek, kulcs);
}

export function nyelvCimke(td: Torzsadat, kulcs: Kulcs) {
  return cimkeVagyKulcs(td.nyelvek, kulcs);
}

export function nyelvszintCimke(td: Torzsadat, kod: string) {
  return (td.nyelvszintek as Record<string, { cimke: string }>)[kod]?.cimke ?? kod;
}
