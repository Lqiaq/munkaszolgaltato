/**
 * Az adatkezelési tájékoztató szövegei (`/adatkezeles`). (EN fordítás — hu/jogi.ts alapján.)
 */
export const jogi = {
  meta: {
    cim: "Privacy",
    leiras: "What data we process, for how long, and what rights you have.",
  },

  fej: {
    cimke: "Transparency",
    cim: "Privacy",
    leiras: "Here we explain what data we process, why, for how long, and what rights you have.",
  },

  /** A „még készül" figyelmeztető kártya. A szöveg közben kiemeléseket (`<strong>`) tartalmaz. */
  keszul: {
    cim: "This page is still being written",
    jelveny: "Not final",
    leirasElotte:
      "ReadyMatch is still in development. The final privacy notice doesn't exist yet and will go up",
    leirasKiemelt1: "before public launch",
    leirasKozepe: ". Until then,",
    leirasKiemelt2: "don't enter any real personal data",
    leirasVege: "into the system — the current profiles are test data.",
    leirasMasodik:
      "What follows describes how the system is intended to work. The final document will be the legally binding one.",
  },

  adatkorok: {
    cim: "What data we process",
    csoportok: [
      {
        cim: "What you provide",
        elemek: [
          "Your name, email address, phone number",
          "Your trade, experience, qualifications, licenses",
          "County and town (we don't ask for an exact address)",
          "Expected pay, commute you're willing to make, willingness to take housing or extra shifts",
          "Your bio, if you write one",
        ],
      },
      {
        cim: "What the system generates",
        elemek: [
          "Profile completeness score",
          "Match scores for searches",
          "Log entries of when and what you changed",
        ],
      },
      {
        cim: "What we do NOT ask for",
        elemek: [
          "Exact home address",
          "National ID number, health insurance number, tax ID",
          "Health status",
          "Certificate of good conduct",
          "Photo ID",
        ],
      },
    ],
  },

  /** A „Ki látja" szakasz. A szöveg közben kiemeléseket (`<strong>`) tartalmaz. */
  kilatja: {
    cim: "Who sees it",
    sor1Kiemelt: "The employer",
    sor1Kozepe:
      "sees your trade, experience, and conditions — they",
    sor1Kiemelt2: "don't",
    sor1Vege: " get free access to your name, photo, or contact details, until you confirm it.",
    sor2Kiemelt: "No one but you",
    sor2Vege: "can change your profile.",
    sor3Elotte: "Your profile",
    sor3Kiemelt: "can be pulled out of search results at any time",
    sor3Vege: " — you can still apply just the same, from that point on.",
  },

  /** Az „Adattovábbítás" szakasz. Az első bekezdés közben kiemelést (`<strong>`) tartalmaz. */
  adattovabbitas: {
    cim: "Data sharing",
    bekezdes1Elotte:
      "We're planning to use artificial intelligence for building profiles and matching. We",
    bekezdes1Kiemelt: "don't send",
    bekezdes1Utana:
      " your name, email address, phone number, or exact home address to it — only the work-related content that the matching is based on.",
    bekezdes2:
      "Where possible, we choose processing within the EU. We don't use free AI services, because with those, submitted data could be used to train their models.",
  },

  meddig: {
    cim: "How long we keep it",
    leiras:
      "Your profile stays as long as you want it to. If you haven't logged in for a long time, we'll ask whether it's still current — and if you don't respond, we'll delete it. The exact time period will be set out in the final notice.",
  },

  jogok: {
    cim: "What rights you have",
    tetelek: [
      { cim: "Access", leiras: "You can view what data we hold about you at any time." },
      { cim: "Correction and export", leiras: "You can correct your data and download it." },
      { cim: "Deletion", leiras: "You can delete your account, and your data with it, in one click." },
    ],
    zaro: "Have a question? Write to support — we'll try to answer clearly.",
  },
};
