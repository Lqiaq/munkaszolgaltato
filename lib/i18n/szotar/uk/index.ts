import type { Szotar } from "../hu";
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

/** Ukrán szótár. A típus garantálja, hogy egy kulcs se maradjon ki. */
export const uk: Szotar = {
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
