import { tobb } from "../../sablon";

/**
 * A munkáltatói felület az áttekintőn kívül: pozíciók, rangsor, jelöltkeresés, jelölt adatlap, mentett keresések, értesítések, közös fejrész — és az admin oldal.
 * (EN fordítás — hu/munkaltato.ts alapján.)
 */
export const munkaltato = {
  poziciok: {
    meta: { cim: "Your job listings" },
    hol: "My positions",
    cim: "Your job listings",
    leiras:
      "We show applicants ranked, with reasons why. Open the position that has something worth reviewing.",
    merosor: {
      meghirdetett: { cimke: "posted", alcimke: "position" },
      beerkezett: { cimke: "received", alcimke: "applications" },
      var: { cimke: "positions waiting", alcimke: "for review" },
    },
    ures: {
      cim: "You don't have any listings posted yet",
      leiras:
        "Posting positions is still being built. In the meantime, you can check out the sample positions to see how applicant ranking works.",
      gomb: "View sample positions",
    },
    helyszinCimke: "Location",
    berCimke: "Pay",
    muszakDtCimke: "Shift",
    forintCimke: "HUF",
    szallasCimke: "Housing",
    jelentkezesCimke: "applications",
    labjegyzet:
      "The system ranks and explains, but doesn't reject anyone — you see every application. The decision is yours.",
  },

  rangsor: {
    meta: { cim: "Applicants" },
    visszaCimke: "Back to my positions",
    hol: "Applicants",
    statusz: {
      meghirdetve: "Posted",
      nemPublikus: "Not public",
    },
    ber: {
      egy: "HUF {min} / month",
      tartomany: "HUF {min} – {max} / month",
      megegyezes: "Negotiable",
    },
    merosor: {
      osszesen: { cimke: "applications", alcimke: "total" },
      jol: { cimke: "above 70%", alcimke: "match" },
      legutobbi: { cimke: "most recent", alcimke: "application" },
    },
    bevezeto:
      "The order is set by the candidates' own data: trade, experience, expected pay, home location, shift and housing willingness. Every row shows why it's ranked there.",
    ures: {
      cim: "No one has applied yet",
      leiras: "As soon as applications come in, they'll show up here — best fits first.",
    },
    szakmaHianyzik: "No trade provided",
    tapasztalat: tobb({ one: "{n} year of experience", other: "{n} years of experience" }),
    teny: {
      lakohely: "Home location",
      berigeny: "Expected pay",
      bejaras: "Commute",
      vegzettseg: "Education",
      nyelvtudas: "Languages",
      muszak: "Shift",
      szallas: "Housing",
    },
    berigenySablon: "From HUF {osszeg}",
    bejarasSablon: "{n} km",
    vallalMuszakot: "Willing to work extra shifts",
    vallalSzallast: "Willing to take housing",
    labjegyzet:
      "Candidates' names, photos, and contact details aren't shown. Contact features are coming in phase 4 — and even then, only once the candidate confirms.",
  },

  kereses: {
    meta: { cim: "Search candidates" },
    hol: "Search",
    cim: "Search candidates",
    leiras:
      "Beyond applications, you can search on your own too. You only see contact details once the candidate confirms.",
    talalat: tobb({ one: "{n} result", other: "{n} results" }),
    szurve: tobb({ one: "filtered from {n} candidate", other: "filtered from {n} candidates" }),
    ures: {
      cim: "No candidates match these conditions",
      kulcsszavas:
        'No results for "{kulcsszo}" with the current filters. Try a broader term, or remove a filter.',
      altalanos:
        "Try widening your filters — for example, raise your pay range, or allow more kilometers. The database is still growing, so there aren't many profiles yet.",
    },
    szakmaHianyzik: "No trade provided",
    tapasztalat: tobb({ one: "{n} year of experience", other: "{n} years of experience" }),
    helyszinCimke: "Location",
    berigenyCimke: "Expected pay",
    berigenySablon: "From HUF {osszeg}",
    bejarasCimke: "Willing commute",
    bejarasSablon: "{n} km",
    mikortolCimke: "Available from",
    vallalSzallast: "Willing to take housing",
    vallalMuszakot: "Willing to work extra shifts",
    megnezem: "View",
    labjegyzet:
      "Sending offers is coming in phase 4. Ranking and match reasons arrive in phase 6 — for now, results are in filter order.",

    kereso: {
      cimke: "Search by trade, town, or license",
      placeholder: "Try: forklift, welder, Tatabánya…",
    },

    szurok: {
      talalat: tobb({ one: "{n} result", other: "{n} results" }),
      szuroGomb: "Filters",
      cim: "Filters",
      torles: "Clear",
      mindegy: "Any",
      szakmaCimke: "Trade",
      megyeCimke: "County",
      berCimke: "How much can you pay? (HUF / month, take-home)",
      berSugo: "Only candidates willing to work for this much or less will show up.",
      tavolsagCimke: "How far away is the job? (km)",
      tavolsagSugo: "Only candidates willing to commute this far will show up.",
      tovabbiFeltetelek: "More conditions",
      vallalSzallast: "Willing to take housing",
      vallalMuszakot: "Willing to work extra shifts",
      azonnalKezdene: "Could start right away",
      keresesFolyamatban: "Searching…",
    },
  },

  jeloltAdatlap: {
    meta: { cim: "Candidate profile" },
    visszaCimke: "Back to results",
    szakmaHianyzik: "No trade provided",
    tapasztalat: tobb({ one: "{n} year of experience", other: "{n} years of experience" }),
    azonositoCimke: "Candidate ID:",
    feltetelei: "Conditions",
    nincsMegadva: "Not provided",
    azonnal: "Right away",
    adat: {
      berigeny: "Expected pay",
      holLakik: "Home location",
      vallaltBejaras: "Willing commute",
      mikortol: "Available from",
    },
    berigenySablon: "From HUF {osszeg}",
    bejarasSablon: "{n} km",
    vallalSzallasosMunkat: "Willing to take a job with housing",
    vallalTobbMuszakot: "Willing to work extra shifts",
    jogositvanyokCim: "Licenses, permits",
    bemutatkozasCim: "What they wrote about themselves",
    kapcsolatfelvetel: {
      cim: "Get in touch",
      leiras:
        "The candidate's name and contact details stay hidden. Reach out to them — if they're interested, you'll then see their details and can get in touch.",
      gomb: "Send contact request",
      labjegyzet: "Contact requests are coming in phase 4.",
    },
  },

  mentett: {
    meta: { cim: "Saved searches" },
    hol: "Saved",
    cim: "Saved searches",
    leiras: "Save a search, and we'll let you know as soon as a new candidate matches it.",
    ures: {
      cim: "You don't have any saved searches",
      leiras:
        "Set up your filters in search, and save them. Notifications are coming in phase 3.",
    },
    gomb: "Go to search",
  },

  ertesitesek: {
    meta: { cim: "Notifications" },
    leiras:
      "This is where we'll flag it when something happens: an application comes in, or a new candidate matches your search.",
    peldak: [
      "When an application comes in for one of your positions",
      "When a new candidate takes the top spot in your ranking",
      "When a new candidate signs up who matches one of your saved searches",
      "When your subscription is about to expire",
    ],
  },

  admin: {
    meta: { cim: "Admin" },
    cim: "Admin",
    leiras: "Basic metrics. Will expand with moderation and reports in phase 5.",
    mutatok: {
      jelolt: "Registered candidates",
      munkaltato: "Employers",
      ajanlat: "Offers sent",
    },
  },
};
