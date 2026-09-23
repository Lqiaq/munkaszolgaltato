/**
 * A nyitóoldal (`/`) és a hero-mockup. (EN fordítás — hu/fooldal.ts alapján.)
 */
export const fooldal = {
  meta: {
    cim: "ReadyMatch — let the job find you",
    leiras:
      "Tell us how much you want to earn, what kind of work you want, and where. Employers find you based on your conditions. Free, no resume needed.",
  },

  hero: {
    felirat: "For skilled trades workers",
    cimEleje: "Stop looking for work.",
    cimKiemelt: "Let the work find you.",
    bevezeto:
      "Tell us once how much you want to earn, what kind of work you want, and where. Employers find you based on your conditions — you don't have to browse every day. No resume needed.",
    fogomb: "Sign up — it's free",
    masodgomb: "I'm looking to hire",
    apro: "Free. You can hide your profile any time with one switch.",
  },

  /**
   * A hero jobb oldalán a telefon. Egy megkeresést mutat: a munkáltató talált
   * rá a jelöltre, és a jelölt feltételei egyenként kipipálódnak.
   *
   * A fejléce hirdetési felület: a cégeknek szól, hogy itt ők is
   * szerepelhetnek — ezért ez az egyetlen kattintható része (ügyfélszolgálat).
   *
   * A példák kitaláltak — a cégnév tulajdonnév, nem fordul. A bér szám, a
   * nyelv szerint formázódik.
   */
  mockup: {
    hirdetes: {
      kerdes: "Want to be featured here?",
      link: "Get in touch with us",
    },
    talalt: "{ceg} wants to talk to you",
    feltetelekCim: "Your conditions",
    ber: "{ber} / month",
    erdekel: "I'm interested",
    mostNem: "Not now",
    lablec: "This employer found you based on your conditions.",
    peldak: [
      {
        ceg: "Fém-Tech Kft.",
        pozicio: "Welder",
        ber: 460000,
        feltetelek: ["At least HUF 450,000", "Within 30 km", "Two shifts"],
      },
      {
        ceg: "Logisztik Zrt.",
        pozicio: "Forklift driver",
        ber: 390000,
        feltetelek: ["At least HUF 380,000", "Housing included", "Start right away"],
      },
      {
        ceg: "Precíz Ipar Kft.",
        pozicio: "CNC machine operator",
        ber: 520000,
        feltetelek: ["At least HUF 500,000", "Near Győr", "Day shift"],
      },
    ],
  },

  szakmak: {
    cim: "Trades employers are hiring for right now",
  },

  jeloltLepesek: {
    felirat: "If you're looking for work",
    cim: "Three steps, and after that you don't have to search",
    lepesek: [
      {
        cim: "Tell us what you want",
        leiras:
          "How much you want to earn, what kind of work you want, where, and what shift. A few minutes, no resume needed.",
      },
      {
        cim: "Your profile works for you",
        leiras:
          "You don't have to browse every day. Employers search based on their own conditions — and the ones who fit best get shown to them first.",
      },
      {
        cim: "They find you",
        leiras:
          "If an employer is interested, we'll let you know. You decide whether to answer.",
      },
    ],
  },

  munkaltato: {
    felirat: "If you're looking to hire",
    cim: "Don't post a job. Search for one.",
    bevezeto:
      "No need to post a job ad and sort through a hundred applications. Set up who you're looking for, and get the ones who fit best — ranked, with reasons why.",
    pontok: [
      {
        cim: "Precise filtering",
        leiras: "Trade, pay, location, shift, experience, language skills.",
      },
      {
        cim: "See how many candidates you'll get, in advance",
        leiras: "Before you pay for anything.",
      },
      {
        cim: "Ranked, with reasons",
        leiras: "Every candidate shows why they fit the job.",
      },
    ],
    gomb: "Sign up as an employer",
  },

  miertMas: {
    cim: "Why this isn't just another job board",
    kartyak: [
      {
        cim: "You don't have to search",
        leiras:
          "Fill it in once, and from then on your profile does the work. No browsing every day, no sending out resumes.",
      },
      {
        cim: "Your conditions matter",
        leiras:
          "Employers see people whose conditions match theirs — pay, location, shift. You don't have to explain yourself.",
      },
      {
        cim: "You decide who sees you",
        leiras:
          "You can hide your profile any time with one switch. If you're not looking, no one finds you.",
      },
    ],
    szemelyiseg: {
      cim: "It's not just about paperwork",
      leiras:
        "A few short questions about how you work — so it's not just your qualifications that matter, but whether you fit the team.",
    },
  },

  zaro: {
    cim: "A few minutes now — and after that, the work finds you.",
    gomb: "Sign up",
  },
};
