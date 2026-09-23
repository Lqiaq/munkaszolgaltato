import { tobb } from "../../sablon";

/**
 * Az állásbörze: `/munkalehetosegek` lista, szűrők, lapozó, hirdetés-részletek, jelentkezés gomb, kereső mező.
 * (EN fordítás — hu/allasok.ts alapján.)
 */
export const allasok = {
  meta: {
    cim: "Job openings",
    leiras:
      "Filter by trade, county, pay, and shift, and apply with one click. No resume needed.",
  },

  oldalfej: {
    cimke: "Jobs",
    cim: "Job openings",
    leiras:
      "Filter by trade, county, pay, and shift. Once you find what you're looking for, apply with one click — no resume needed.",
  },

  kereses: {
    cimke: "Search by job title, company, or town",
    placeholder: "Try: forklift, welder, Debrecen…",
  },

  /** A jelzőszámok a lista fölött (`jelzoszamok()` a page.tsx-ben). */
  jelzoszamok: {
    nyitottAllas: tobb({ one: "open job", other: "open jobs" }),
    maKerultFel: tobb({ one: "posted today", other: "posted today" }),
    atlagosBer: "average pay",
    /** „{osszeg} e Ft" — az átlagos bér, ezer forintra kerekítve. */
    ezerFt: "HUF {osszeg}k",
  },

  /** A modell magyarázata a lista fölötti kártyán. */
  modell: {
    cim: "Applying takes one click.",
    leiras:
      "You don't have to write and attach a resume. Fill in your profile once, and from then on you can apply to any job with a single click. And employers",
    kiemelt: "see applications ranked",
    leirasVege:
      ", with reasons why — so yours doesn't get lost in the pile. And while your profile is visible, employers can find you on their own too.",
  },

  /** Bérmegjelenítés — a listakártyán és a részletes oldalon is ezt használja. */
  ber: {
    cimke: "Pay",
    megegyezesSzerint: "Negotiable",
    egyertek: "HUF {osszeg}",
    tartomany: "HUF {also} – {felso}",
    havonta: "HUF / month",
  },

  lista: {
    talalatCim: tobb({ one: "{n} result", other: "{n} results" }),
    szurveSzoveg: "filtered from {n} openings",
    oldalSzoveg: "Page {oldal} of {oldalak}",

    helyszinCimke: "Location",
    beosztasCimke: "Shift",
    azonnaliKezdes: "Start right away",
    szallas: "Housing",
    jelentkezesGomb: "Apply",

    ures: {
      cim: "No results right now",
      leiras:
        "Try widening your search: add more trades, drop the county filter, or consider work with housing included. Or if you'd rather wait for the right one — save your conditions, and we'll let you know as soon as one comes up.",
      szurokTorlese: "Clear filters",
      ertesitsetek: "Let me know when one comes up",
    },

    cta: {
      cim: "Didn't find what you were looking for?",
      leiras:
        "Build a profile: applying becomes one click, and employers can find you too. New listings go up every day.",
      gomb: "Build my profile",
    },

    mintaMegjegyzes:
      "The listings above are samples we made to show how the system works — not real job postings.",
  },

  szurok: {
    gomb: "Filters",
    talalatSzam: tobb({ one: "{n} result", other: "{n} results" }),
    fejlec: "Filter",
    torles: "Clear",

    szakmaCim: "What kind of work are you looking for?",
    szakmakAriaLabel: "Trades",
    szakmaTobbSugo:
      "You can pick more than one trade — we'll show jobs matching any of them.",

    holCim: "Where would you work?",
    megyeCimke: "County",
    megyeMindegy: "Any",
    csakSzallasos: "Only jobs with housing",
    szallasSugo:
      "If you're willing to take a workers' dorm, you can find work on the other side of the country too.",

    berCim: "How much would you work for?",
    berCsuszka: {
      cimke: "I want at least this much",
      mindegy: "Any",
      ertekSablon: "HUF {osszeg} / month",
      ariaMindegy: "Any, no minimum",
      ariaErtekSablon: "At least HUF {osszeg} per month",
      minimalber: "Minimum wage",
      plafonSablon: "HUF {osszeg}k",
      sugoMindegy: "Drag right if you're only interested in higher-paying jobs.",
      sugoErtek: "Only jobs that pay this much or more will remain.",
    },

    munkarendCim: "What kind of shift?",
    munkarendAriaLabel: "Shift",

    kezdesCim: "Starting when?",
    csakAzonnali: "Only jobs you can start right away",

    talalatMegnezese: tobb({
      one: "See {n} result",
      other: "See {n} results",
    }),
    szuresFolyamatban: "Filtering",

    aktiv: {
      megyeSablon: "{megye} county",
      berTolSablon: "From HUF {osszeg}",
      vanSzallas: "Housing included",
      azonnalKezdheto: "Start right away",
      kulcsszoSablon: `"{szoveg}"`,
      eltavolitas: "remove filter",
    },

    rendezes: {
      cimke: "Sort",
      legfrissebb: "Newest",
      legmagasabbBer: "Highest pay",
      legalacsonyabbBer: "Lowest pay",
    },
  },

  lapozo: {
    ariaLabel: "Pagination through results",
    elozo: "Previous",
    kovetkezo: "Next",
    oldalAriaLabel: "Page {oldal}",
    mobilSzoveg: "Page {oldal} of {oldalak}",
  },

  reszletek: {
    meta: {
      nemTalalhato: "Not found",
    },
    vissza: "Back to job openings",
    azonnaliKezdes: "Start right away",
    szallasBiztositott: "Housing provided",
    munkarendEgyeztetesSzerint: "By arrangement",

    helyszinCimke: "Location",
    munkarendCimke: "Shift",

    munkarolCim: "About the job",
    elvarasokCim: "What's expected",

    cta: {
      cim: "Interested in this job?",
      beleptSzoveg:
        "One click, and your application goes straight to the employer. No resume to attach — we work from your profile.",
      nincsBeleptSzoveg:
        "You need an account to apply. It takes a few minutes to set up, and from then on you can apply to any job with one click — no resume needed.",
      jelentkezem: "Apply now",
      ingyenes: "Free, and you can delete your account any time.",
    },

    mintaMegjegyzes:
      "This is a sample listing we made to show how the system works — not a real job posting.",
  },

  jelentkezesGomb: {
    mar: {
      cim: "You've applied to this job.",
      leiras:
        "Employers see applications ranked. If you're a good fit, they'll reach out to you.",
    },
    gomb: "Apply now",
    hibak: {
      nemJelolt: "You need to be logged in as a job seeker to do this.",
      hianyzikPozicio: "Missing which job you're applying for.",
      nemElerheto: "This job is no longer available.",
    },
  },
};
