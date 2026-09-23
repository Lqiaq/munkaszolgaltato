/**
 * A munkáltatói áttekintő (`/munkaltato`). (EN fordítás — hu/munkaltatoAttekintes.ts alapján.)
 */
export const munkaltatoAttekintes = {
  meta: { cim: "Overview" },

  hero: {
    felirat: "Overview",
    cegTartalek: "Employer account",
    bevezeto:
      "You don't post a job and wait. You set up who you're looking for, and you get the best fits — ranked, with reasons why.",
    aktiv: "Active account",
    gomb: "Start searching candidates",
  },

  /** A hero mérősora. Két sor felirat: szám alatt „mi" és „hol". */
  mero: {
    elerhetoCimke: "available candidates",
    elerhetoAl: "in the database",
    poziciokCimke: "open",
    poziciokAl: "positions",
    jelentkezesCimke: "received",
    jelentkezesAl: "applications",
    legutobbiCimke: "most recent",
    legutobbiAl: "application",
  },

  lepesek: {
    cim: "How you'll find your person",
    elso: {
      cim: "Set up who you're looking for",
      leiras: "Trade, pay, location, shift, experience, language skills.",
      cselekves: "Search candidates",
    },
    masodik: {
      cim: "See how many candidates match",
      leiras:
        "Out of {n} available candidates — with their profile and the reasons they match, before you pay anything.",
      cselekves: "See results",
    },
    harmadik: {
      cim: "Get the best fits",
      leiras:
        "You can unlock contact details for the candidates you pick, depending on your plan, and reach out to them.",
      cselekves: "Plans",
    },
  },

  jelentkezok: {
    cim: "Top applicants for your listings",
    osszes: "All applicants",
    nincsSzakma: "No trade provided",
    illeszkedes: "Match",
  },

  megoszlas: {
    cim: "Match distribution",
    osszegzes: "{n} applications, across {m} positions",
    felett70: "Match above 70%",
    kozott: "40–69%",
    alatt40: "Below 40%",
    lablec:
      "The system ranks and explains, but doesn't reject anyone — you see the ones below 40% too.",
  },

  mellekut: {
    cim: "Have your own job listing too?",
    leiras:
      "Posting a listing is a side path: people who apply on their own also get ranked for you, with reasons why.",
    gomb: "My positions and applicants",
  },
};
