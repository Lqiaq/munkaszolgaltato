import { KeresoMezo } from "@/components/ui/kereso-mezo";

/**
 * A munkáltatói keresés szabad szöveges mezője.
 *
 * A logika a közös {@link KeresoMezo}-ban van — ugyanaz kell a publikus
 * munkalehetőség-oldalon is, csak más útvonalra és más szöveggel.
 */
export function Kereso() {
  return (
    <KeresoMezo
      utvonal="/munkaltato/kereses"
      cimke="Keresés szakmára, településre, jogosítványra"
      placeholder="Keress rá: targoncás, hegesztő, Tatabánya…"
    />
  );
}
