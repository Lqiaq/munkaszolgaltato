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
    /** A jelszó-emlékeztető korlátjának saját szövege (`app/jelszo/actions.ts`) — szó szerint más, mint a `varj`. */
    varjKeres: tobb({
      one: "Túl sok kérés. Próbáld újra {n} perc múlva.",
      other: "Túl sok kérés. Próbáld újra {n} perc múlva.",
    }),
  },

  /** A `BelepteteKeret` (`components/ui/belepteto-keret.tsx`) szövegei. */
  keret: {
    marka: "ReadyMatch",
    mondat: "Szakmunkás állások. Jelentkezés egy kattintással.",
  },

  /** A `/belepes` oldal. */
  belepes: {
    meta: {
      cim: "Belépés",
      leiras: "Lépj be a ReadyMatch fiókodba, és jelentkezz állásokra egy kattintással.",
    },
    cimke: "Belépés fiókba",
    cim: "Jelentkezz be",
    leiras: "Lépj be a profilodhoz, és jelentkezz egy kattintással.",
    tovabbFigyelmezteto:
      "Ehhez a művelethez be kell lépned. Utána visszaviszünk oda, ahol jártál.",
    emailCimke: "E-mail-cím",
    emailPlaceholder: "kovacs.istvan@example.hu",
    jelszoCimke: "Jelszó",
    gomb: "Belépés",
    elfelejtettedJelszavad: "Elfelejtetted a jelszavad?",
    nincsFiokod: "Nincs még fiókod? Regisztrálj",
  },

  /** A `/elfelejtett-jelszo` oldal. */
  elfelejtettJelszo: {
    meta: {
      cim: "Elfelejtett jelszó",
      leiras: "Kérj linket, amivel új jelszót állíthatsz be a ReadyMatch-fiókodhoz.",
    },
    vissza: "Vissza a belépéshez",
    cim: "Elfelejtetted a jelszavad?",
    leiras: "Add meg az e-mail-címed, és küldünk egy linket, amivel újat állíthatsz be.",
    emailCimke: "E-mail-cím",
    gomb: "Link kérése",
    kesz: {
      cim: "Megnéztük.",
      leiras:
        "Ha van ilyen e-mail-címmel fiók, elküldtük rá a linket. Nézd meg a levélszemét mappát is.",
    },
    fejlesztoiMod: {
      cimke: "Fejlesztői mód",
      leiras: "E-mail-küldés még nincs bekötve (Ü4). Addig itt a link:",
    },
  },

  /** A `/uj-jelszo` oldal. */
  ujJelszo: {
    meta: {
      cim: "Új jelszó",
      leiras: "Állíts be új jelszót a ReadyMatch-fiókodhoz.",
    },
    vissza: "Vissza a belépéshez",
    cim: "Új jelszó",
    leiras: "Adj meg egy új jelszót. Legalább 8 karakter legyen.",
    hianyzikLink: "Hiányzik a link azonosítója. Valószínűleg nem teljes linket nyitottál meg.",
    kerjUjLinket: "Kérj új linket",
    jelszoCimke: "Új jelszó",
    jelszoMegintCimke: "Új jelszó még egyszer",
    gomb: "Jelszó mentése",
    kesz: {
      cim: "Kész, megvan.",
      leiras:
        "Beállítottuk az új jelszavad. Biztonsági okból minden korábbi belépésed megszűnt — lépj be újra.",
      gomb: "Belépés",
    },
  },

  /**
   * A hitelesítéshez tartozó Zod-hibaüzenetek (`app/actions.ts`,
   * `app/jelszo/actions.ts`) — a belépés ÉS a regisztráció mezőié is.
   */
  validacio: {
    emailHibas: "Ez nem érvényes e-mail-cím.",
    jelszoKotelezo: "Add meg a jelszavad.",
    hibasBelepes: "Hibás e-mail-cím vagy jelszó.",
    nevKotelezo: "Add meg a neved.",
    cegnevKotelezo: "Add meg a cég nevét.",
    mailVanMarFiok: "Ezzel az e-mail-címmel már van fiók. Lépj be helyette.",
    tokenErvenytelen: "Érvénytelen link. Kérj újat.",
    jelszoNemEgyezik: "A két jelszó nem egyezik.",
    linkLejart: "Ez a link már lejárt vagy fel lett használva. Kérj újat.",
  },
};
