import { tobb } from "../../sablon";

/**
 * Közös szövegek — fejléc, menü, lábléc, általános gombok és üzenetek.
 * (EN fordítás a hu/kozos.ts alapján.)
 */
export const kozos = {
  marka: "ReadyMatch",
  szlogen: "Sign up once — and let them find you.",

  meta: {
    alapCim: "ReadyMatch — skilled work that finds you",
    alapLeiras:
      "Tell us how much you want to earn and what kind of work you want. Employers find you based on your conditions and who you are. Free, no resume needed.",
  },

  nyelvvalaszto: {
    cimke: "Language",
    valtas: "Change language",
  },

  fejlec: {
    fooldal: "Home",
    hogyanMukodik: "How it works",
    munkak: "Job openings",
    munkakRovid: "Jobs",
    ugyfelszolgalat: "Support",
    belepes: "Log in",
    regisztracio: "Sign up",
    sajatOldalam: "My page",
    sajatOldal: "My page",
    kilepes: "Log out",
  },

  nav: {
    fo: "Main navigation",
    jelolt: {
      szerep: "Job seeker",
      attekintes: "Overview",
      attekintesRovid: "Home",
      profil: "My profile",
      profilRovid: "Profile",
      ertesitesek: "Notifications",
      ertesitesekRovid: "Alerts",
      munkak: "Jobs",
      jelentkezeseim: "My applications",
      jelentkezeseimRovid: "Applications",
    },
    munkaltato: {
      szerep: "Employer",
      attekintes: "Overview",
      attekintesRovid: "Home",
      kereses: "Search candidates",
      keresesRovid: "Search",
      poziciok: "My positions",
      poziciokRovid: "Positions",
      ertesitesek: "Notifications",
      ertesitesekRovid: "Alerts",
    },
  },

  lablec: {
    cimke: "Footer",
    leiras:
      "Tell us how much you want to earn and what kind of work you want — employers find you. Built for skilled trades workers and employers in Hungary.",
    adatkezeles: "Privacy",
    fejlesztesAlatt: "ReadyMatch is still in development — this demo runs on made-up data.",
  },

  gombok: {
    vissza: "Back",
    visszaFooldalra: "Back to home",
    mentes: "Save",
    megse: "Cancel",
    tovabb: "Next",
    kereses: "Search",
    hamarosan: "Coming soon",
  },

  telefon: {
    hiba: "That doesn't look like a valid phone number. Example: +36 30 123 4567",
    sugo: "Example: +36 30 123 4567 or 06 30 123 4567.",
  },

  idopont: {
    ma: "today",
    tegnap: "yesterday",
    napja: tobb({ one: "{n} day ago", other: "{n} days ago" }),
  },

  /** Elválasztó két cselekvés között („vagy"). */
  vagy: "or",

  /** Az illeszkedés-pontszám felirata (rangsor, áttekintő). */
  illeszkedes: "Match",

  /** A közös keresőmező (`components/ui/kereso-mezo.tsx`) állandó szövegei. */
  kereso: {
    torles: "Clear search",
    folyamatban: "Searching",
    gomb: "Search",
  },

  /** Az értesítés-nézet (`components/ertesitesek-nezet.tsx`) — jelöltnek és munkáltatónak közös. */
  ertesitesek: {
    cim: "Notifications",
    uresCim: "No new notifications",
    uresLeiras:
      "As soon as something happens, it'll show up here — and we'll alert your phone too, if you turn that on.",
    mirolCim: "What we'll tell you about",
    hogyanCim: "How you'll get them",
    telefon: "Alerts on your phone — free, no app to install",
    email: "Email, if you'd rather have that",
  },

  /**
   * Az illeszkedés indoklásai (`lib/ajanlas.ts` → `IndokKod`). A kulcsok a
   * pontozó kódjai — ha ott új kód jön, ide is kell szöveg (a típus
   * kikényszeríti). A munkáltató szemszögéből, harmadik személyben.
   */
  indokok: {
    szakmaJelenlegi: "Currently working as a {szakma}",
    szakmaErdekli: "Interested in {szakma} work",
    szakmaMas: "Different trade than what they listed",
    tapasztalat: tobb({ one: "{n} year of experience", other: "{n} years of experience" }),
    berFelette: "Pay is clearly above their minimum",
    berEleri: "Pay matches what they asked for",
    berKevesebb: "Pay is lower than what they asked for ({ber})",
    helyMegye: "Lives in {megye} county",
    helySzallassal: "Lives farther away, but will take housing",
    helyTavol: "Lives in {megye} county and won't take housing",
    muszakVallal: "Willing to work extra shifts",
    muszakNemVallal: "Not willing to work extra shifts",
    azonnal: "Could start right away",
    nincsProfil: "No profile filled in",
  },

  nemTalalhato: {
    cim: "This page doesn't exist",
    leiras:
      "You may have mistyped the address, or the page may have been taken down.",
  },
};
