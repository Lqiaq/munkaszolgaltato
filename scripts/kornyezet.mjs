/**
 * A `.env.local` beolvasása a segédszkriptekhez.
 *
 * A Next.js magától betölti ezt a fájlt, a kézzel indított szkriptek viszont
 * nem — nekik kell ez a néhány sor. Külön csomagot nem érdemes behozni érte.
 */
import { existsSync, readFileSync } from "node:fs";

export function kornyezetBetolt(fajl = ".env.local") {
  if (!existsSync(fajl)) return;
  for (const sor of readFileSync(fajl, "utf8").split("\n")) {
    const tiszta = sor.trim();
    if (!tiszta || tiszta.startsWith("#")) continue;
    const valaszto = tiszta.indexOf("=");
    if (valaszto === -1) continue;
    const kulcs = tiszta.slice(0, valaszto).trim();
    let ertek = tiszta.slice(valaszto + 1).trim();
    // Az idézőjelek nem részei az értéknek
    if (
      (ertek.startsWith('"') && ertek.endsWith('"')) ||
      (ertek.startsWith("'") && ertek.endsWith("'"))
    ) {
      ertek = ertek.slice(1, -1);
    }
    if (!(kulcs in process.env)) process.env[kulcs] = ertek;
  }
}

export function adatbazisKliensAdatai() {
  kornyezetBetolt();
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) {
    console.error(
      "Hiányzik a TURSO_DATABASE_URL.\n" +
        "Hozz létre egy .env.local fájlt a projekt gyökerében:\n\n" +
        "  TURSO_DATABASE_URL=libsql://...\n" +
        "  TURSO_AUTH_TOKEN=...\n"
    );
    process.exit(1);
  }
  return { url, authToken: process.env.TURSO_AUTH_TOKEN };
}
