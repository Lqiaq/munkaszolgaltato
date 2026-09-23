import { KeresoMezo } from "@/components/ui/kereso-mezo";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * A munkáltatói keresés szabad szöveges mezője.
 *
 * A logika a közös {@link KeresoMezo}-ban van — ugyanaz kell a publikus
 * munkalehetőség-oldalon is, csak más útvonalra és más szöveggel.
 */
export function Kereso({
  szovegek,
  kozos,
}: {
  szovegek: Szotar["munkaltato"]["kereses"]["kereso"];
  kozos: Szotar["kozos"]["kereso"];
}) {
  return (
    <KeresoMezo
      utvonal="/munkaltato/kereses"
      cimke={szovegek.cimke}
      placeholder={szovegek.placeholder}
      szovegek={kozos}
    />
  );
}
