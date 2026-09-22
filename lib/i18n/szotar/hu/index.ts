import { kozos } from "./kozos";
import { torzsadat } from "./torzsadat";
import { fooldal } from "./fooldal";
import { hogyanMukodik } from "./hogyanMukodik";
import { ugyfelszolgalat } from "./ugyfelszolgalat";
import { regisztracio } from "./regisztracio";
import { hitelesites } from "./hitelesites";
import { jogi } from "./jogi";
import { allasok } from "./allasok";
import { jeloltAttekintes } from "./jeloltAttekintes";
import { jelolt } from "./jelolt";
import { munkaltatoAttekintes } from "./munkaltatoAttekintes";
import { munkaltato } from "./munkaltato";

/**
 * A magyar szótár — **a forrás**.
 *
 * Az angol és az ukrán szótár típusa ebből származik (`Szotar`), tehát ha itt
 * új kulcs jelenik meg, a másik kettő addig nem fordul le, amíg ott is meg
 * nem jelenik. Így nem maradhat ki szöveg a fordításból.
 *
 * Névterek: egy névtér ≈ egy oldal vagy felületrész. Azért nem egy nagy
 * fájl, mert így több ember (vagy ügynök) dolgozhat rajta párhuzamosan, és
 * mert egy oldal szövegei egy helyen olvashatók.
 */
export const hu = {
  kozos,
  torzsadat,
  fooldal,
  hogyanMukodik,
  ugyfelszolgalat,
  regisztracio,
  hitelesites,
  jogi,
  allasok,
  jeloltAttekintes,
  jelolt,
  munkaltatoAttekintes,
  munkaltato,
};

export type Szotar = typeof hu;
