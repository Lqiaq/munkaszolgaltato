import { tobb } from "../../sablon";

/**
 * A jelölti áttekintő (`/jelolt`). (EN fordítás — hu/jeloltAttekintes.ts alapján.)
 */
export const jeloltAttekintes = {
  meta: { cim: "Overview" },

  hero: {
    felirat: "Job seeker",
    udvozles: "Hi, {nev}!",
    lathato: "Your profile is visible — employers can find you.",
    rejtett: "Your profile is hidden right now — no one can find you.",
    hianyos: "Fill in your profile, and employers can start finding you.",
    gombKitoltes: "Fill in profile",
    gombFolytatas: "Continue profile",
    gombProfil: "My profile",
    gombLathatova: "Make visible",
  },

  /** A jobb oldali kártya: amit a munkáltató a keresésben lát. */
  allapot: {
    cim: "This is what they'll find you by",
    lathatosag: "Visibility",
    lathatoIgen: "Visible",
    lathatoNem: "Hidden",
    szakma: "Trade",
    berigeny: "Expected pay",
    berigenyErtek: "at least {ber}",
    hely: "Location",
    nincsMegadva: "not provided",
    modosit: "Edit",
  },

  teljesseg: {
    cimke: "Profile completeness",
    majdnem: "Just a field or two left, and your profile's done.",
    tolts: "The more complete your profile, the more often you'll show up to employers.",
    magyarazat:
      "Employers search based on their conditions, and your profile data sets your ranking: trade, experience, expected pay, home location. If you don't provide something, they can't find you by it.",
  },

  megkeresesek: {
    cim: "Contact requests",
    uresCim: "No employer has reached out yet",
    uresLeiras:
      "That's fine for now — your profile is still out there in searches. If someone shows interest, you'll see it here and in your notifications.",
    ertesitesek: "Set up notifications",
  },

  ajanlasok: {
    cim: "These jobs fit you too",
    leiras:
      "No need to wait: if something catches your eye, you can apply. Your profile keeps working in the background.",
    osszes: "All jobs",
    talalat: tobb({ one: "{n} result", other: "{n} results" }),
    illeszkedes: "Match",
    helyszin: "Location",
    ber: "Pay",
    muszak: "Shift",
    szallas: "Housing",
    uresCim: "No recommendations yet",
    uresLeiras:
      "Fill in your profile, and jobs that fit you will show up here. In the meantime, you can browse everything on offer.",
    bongeszes: "Browse jobs",
  },

  jelentkezesek: {
    cim: "Your applications",
    osszegzes: tobb({
      one: "You've applied to {n} job. Track its status on the My Applications page.",
      other: "You've applied to {n} jobs. Track their status on the My Applications page.",
    }),
    gomb: "My applications",
  },
};
