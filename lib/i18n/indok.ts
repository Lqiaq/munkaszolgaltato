import type { Indok } from "../ajanlas";
import type { Szotar } from "./szotar/hu";
import type { Nyelv } from "./beallitas";
import { szakmaCimke } from "./cimkek";
import { forint, kitolt, tobbes } from "./sablon";

/**
 * Egy illeszkedés-indoklás mondatként, a látogató nyelvén.
 *
 * A pontozó (`lib/ajanlas.ts`) kódot és értékeket ad vissza; itt áll össze
 * belőle a mondat. A szakma a törzsadat-kulcsból kap címkét, a bér a nyelv
 * szerint formázódik, a megye tulajdonnév — nem fordul.
 *
 * Csak típust importál a pontozóból, tehát kliensoldali komponens is
 * használhatja.
 */
export function indokSzoveg(
  nyelv: Nyelv,
  t: Pick<Szotar, "kozos" | "torzsadat">,
  indok: Indok
): string {
  const sablonok = t.kozos.indokok;
  const e = indok.ertekek ?? {};

  if (indok.kod === "tapasztalat") {
    return tobbes(nyelv, e.ev ?? 0, sablonok.tapasztalat);
  }

  return kitolt(sablonok[indok.kod], {
    szakma: szakmaCimke(t.torzsadat, e.szakma),
    megye: e.megye ?? "",
    ber: e.ber !== undefined ? forint(nyelv, e.ber) : "",
  });
}
