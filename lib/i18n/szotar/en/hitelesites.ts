import { tobb } from "../../sablon";

/**
 * Belépés, jelszókérés, új jelszó, a beléptető keret — és a hitelesítéshez
 * tartozó hibaüzenetek. (EN fordítás — hu/hitelesites.ts alapján.)
 */
export const hitelesites = {
  /**
   * Jelszóerősség. A kulcsok a `lib/jelszo-erosseg.ts` hibakódjai — ha ott új
   * kód jön, ide is kell szöveg (a típus ezt kikényszeríti).
   */
  jelszoErosseg: {
    hibak: {
      rovid: "Your password needs to be at least 10 characters.",
      hosszu: "Your password can be at most 128 characters.",
      egyforma: "Your password needs at least 5 different characters.",
      ismetlodes: "Don't repeat the same character more than three times in a row.",
      sorozat: "Avoid sequences like 12345 or qwerty.",
      kozismert: "This is a commonly used password — pick one that's harder to guess.",
      szemelyes: "Your password shouldn't contain your name or email address.",
      egyfele: "Mix in a number, a capital letter, or a symbol — or write a longer sentence instead.",
    },
    cimke: "Password strength",
    szintek: ["Very weak", "Weak", "Okay", "Strong", "Very strong"],
    tipp: "At least 10 characters. A longer sentence also makes a good password — for example: the dog barks in the yard.",
    megjelenit: "Show password",
    elrejt: "Hide password",
  },

  korlat: {
    varj: tobb({
      one: "Too many attempts. Try again in {n} minute.",
      other: "Too many attempts. Try again in {n} minutes.",
    }),
    /** A jelszó-emlékeztető korlátjának saját szövege (`app/jelszo/actions.ts`) — szó szerint más, mint a `varj`. */
    varjKeres: tobb({
      one: "Too many requests. Try again in {n} minute.",
      other: "Too many requests. Try again in {n} minutes.",
    }),
  },

  /** A `BelepteteKeret` (`components/ui/belepteto-keret.tsx`) szövegei. */
  keret: {
    marka: "ReadyMatch",
    mondat: "Skilled trades jobs. Apply with one click.",
  },

  /** A `/belepes` oldal. */
  belepes: {
    meta: {
      cim: "Log in",
      leiras: "Log in to your ReadyMatch account and apply to jobs with one click.",
    },
    cimke: "Log in to your account",
    cim: "Log in",
    leiras: "Log in to your profile and apply with one click.",
    tovabbFigyelmezteto:
      "You need to log in to do this. We'll bring you back to where you were.",
    emailCimke: "Email address",
    emailPlaceholder: "john.smith@example.com",
    jelszoCimke: "Password",
    gomb: "Log in",
    elfelejtettedJelszavad: "Forgot your password?",
    nincsFiokod: "Don't have an account yet? Sign up",
  },

  /** A `/elfelejtett-jelszo` oldal. */
  elfelejtettJelszo: {
    meta: {
      cim: "Forgot password",
      leiras: "Request a link to set a new password for your ReadyMatch account.",
    },
    vissza: "Back to login",
    cim: "Forgot your password?",
    leiras: "Enter your email address, and we'll send you a link to set a new one.",
    emailCimke: "Email address",
    gomb: "Request link",
    kesz: {
      cim: "Check your email.",
      leiras:
        "If there's an account with that email address, we've sent the link to it. Check your spam folder too.",
    },
    fejlesztoiMod: {
      cimke: "Developer mode",
      leiras: "Email sending isn't hooked up yet (phase 4). Until then, here's the link:",
    },
  },

  /** A `/uj-jelszo` oldal. */
  ujJelszo: {
    meta: {
      cim: "New password",
      leiras: "Set a new password for your ReadyMatch account.",
    },
    vissza: "Back to login",
    cim: "New password",
    leiras: "Enter a new password. At least 8 characters.",
    hianyzikLink: "The link is missing its identifier. You probably didn't open the full link.",
    kerjUjLinket: "Request a new link",
    jelszoCimke: "New password",
    jelszoMegintCimke: "New password again",
    gomb: "Save password",
    kesz: {
      cim: "All done.",
      leiras:
        "We've set your new password. For security, all your earlier logins have been ended — log in again.",
      gomb: "Log in",
    },
  },

  /**
   * A hitelesítéshez tartozó Zod-hibaüzenetek (`app/actions.ts`,
   * `app/jelszo/actions.ts`) — a belépés ÉS a regisztráció mezőié is.
   */
  validacio: {
    emailHibas: "That's not a valid email address.",
    jelszoKotelezo: "Enter your password.",
    hibasBelepes: "Wrong email address or password.",
    nevKotelezo: "Enter your name.",
    cegnevKotelezo: "Enter your company name.",
    mailVanMarFiok: "There's already an account with this email address. Log in instead.",
    tokenErvenytelen: "Invalid link. Request a new one.",
    jelszoNemEgyezik: "The two passwords don't match.",
    linkLejart: "This link has expired or already been used. Request a new one.",
  },
};
