import { tobb } from "../../sablon";

/**
 * Belépés, jelszókérés, új jelszó, a beléptető keret — és a hitelesítéshez
 * tartozó hibaüzenetek (`app/actions.ts`, `app/jelszo/actions.ts`).
 *
 * A regisztrációs **oldal** szövegei a `regisztracio` névtérben vannak; a
 * regisztráció **hibaüzenetei** viszont itt, mert ugyanaz a szerveroldali
 * művelet adja őket, mint a belépésé.
 */
export const hitelesites = {
  /**
   * Jelszóerősség. A kulcsok a `lib/jelszo-erosseg.ts` hibakódjai — ha ott új
   * kód jön, ide is kell szöveg (a típus ezt kikényszeríti).
   */
  jelszoErosseg: {
    hibak: {
      rovid: "A jelszó legyen legalább 10 karakter.",
      hosszu: "A jelszó legfeljebb 128 karakter lehet.",
      egyforma: "A jelszóban legyen legalább 5 különböző karakter.",
      ismetlodes: "Ne ismételd ugyanazt a karaktert háromnál többször egymás után.",
      sorozat: "Kerüld a sorozatokat, mint a 12345 vagy a qwertz.",
      kozismert: "Ez egy közismert jelszó — válassz olyat, amit nehéz kitalálni.",
      szemelyes: "A jelszó ne tartalmazza a neved vagy az e-mail-címed.",
      egyfele: "Keverj bele számot, nagybetűt vagy jelet — vagy írj egy hosszabb mondatot.",
    },
    cimke: "A jelszó erőssége",
    szintek: ["Nagyon gyenge", "Gyenge", "Elfogadható", "Erős", "Nagyon erős"],
    tipp: "Legalább 10 karakter. Egy hosszabb mondat is jó jelszó — például: kiskutya ugat a kertben.",
    megjelenit: "Jelszó megjelenítése",
    elrejt: "Jelszó elrejtése",
  },

  korlat: {
    varj: tobb({
      one: "Túl sok próbálkozás. Próbáld újra {n} perc múlva.",
      other: "Túl sok próbálkozás. Próbáld újra {n} perc múlva.",
    }),
  },
};
