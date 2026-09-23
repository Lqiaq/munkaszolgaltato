import { tobb } from "../../sablon";

/**
 * A jelölti felület az áttekintőn kívül: ajánlatok, jelentkezéseim, értesítések, profil és annak részei.
 * (EN fordítás — hu/jelolt.ts alapján.)
 */
export const jelolt = {
  ajanlatok: {
    meta: { cim: "Recommended for you" },
    cim: "Recommended for you",
    leiras:
      "These jobs fit your profile. You can apply to any of them — same as any other.",
    talalat: tobb({ one: "{n} result", other: "{n} results" }),
    nincsErdeklodes: {
      cim: "Tell us what kind of work interests you",
      leiras:
        "In your profile, pick the trades you'd consider. Once you do, we can start recommending jobs to you.",
      gomb: "Fill in profile",
    },
    nincsIlleszkedes: {
      cim: "Nothing fits you right now",
      leiras:
        "Nothing currently matches your conditions. If you widen them — more trades, a longer commute, jobs with housing — you'll have more options.",
      gomb: "Edit conditions",
    },
    helyszinSrOnly: "Location",
    berSrOnly: "Pay",
    penznemRovidites: "HUF",
    muszakSrOnly: "Shift",
    szallas: "Housing",
    illeszkedes: "Match",
    lablec:
      "These recommendations are based on the conditions in your profile. If you change them, this list changes too.",
    also:
      "Meanwhile, your profile is working: employers find you based on your conditions. If you like something here, you can still apply in the meantime.",
  },

  jelentkezeseim: {
    meta: { cim: "My applications" },
    cim: "My applications",
    leiras: "This is where the jobs you've applied to collect. You can see where each one stands.",
    allapotok: {
      uj: {
        cimke: "Sent",
        magyarazat: "The employer hasn't looked at it yet.",
      },
      megnezve: {
        cimke: "Viewed",
        magyarazat: "The employer has opened your application.",
      },
      meghivva: {
        cimke: "Invited",
        magyarazat: "The employer wants to get in touch with you.",
      },
      elutasitva: {
        cimke: "Not moving forward",
        magyarazat: "They went with someone else this time. It's not about you.",
      },
    },
    ures: {
      cim: "You haven't applied anywhere yet",
      leiras:
        "Look around at the job openings, filter by your conditions, and apply with one click. No resume needed.",
      gomb: "Browse jobs",
    },
    helyszinSrOnly: "Location",
    berSrOnly: "Pay",
    penznemRovidites: "HUF",
    jelentkezesIdejeSrOnly: "Date applied",
    lablec:
      "Employers see applications ranked, with reasons why — they don't read through resumes. The more complete your profile, the higher you rank.",
  },

  ertesitesek: {
    meta: { cim: "Notifications" },
    leiras:
      "This is where the important stuff shows up: when an employer finds you, what's happened with your applications, and anything else worth knowing.",
    peldak: [
      "When an employer finds you and wants to talk",
      "When an employer views your application",
      "When you get invited to talk",
      "When a new job matches your conditions",
      "When you haven't updated your profile in a while — we check in once a year",
    ],
  },

  profil: {
    meta: { cim: "My profile" },
    cim: "My profile",
    leiras:
      "This is what employers find you by — and what sets your ranking in their results. Your name, photo, and contact details aren't shown here.",

    lathatosag: {
      aktivCim: "You're visible — employers can find you",
      inaktivCim: "You're hidden — no one can find you right now",
      aktivLeiras:
        "Employers see your profile in their searches and can reach out to you. Your contact details still aren't shown freely even then.",
      inaktivLeiras:
        "You won't show up in employer searches, so they can't find you. You can still browse and apply regardless.",
      elrejtesSrOnly: "Hide profile",
      lathatovaSrOnly: "Make profile visible",
    },

    urlap: {
      lepesekNavCimke: "Profile setup steps",
      lepesSzakmai: "Work info",
      lepesSzemelyes: "Personal info",

      szakmaiCim: "What do you do now?",
      szakmaiLeiras:
        "This is your current trade. It's fine if you'd like to switch to something else — you'll cover that in the next section.",
      szakmaCimke: "Trade",
      szakmaValasztas: "Choose a trade…",
      tapasztalatCimke: "How many years have you been doing it?",
      tapasztalatSugo: "A rough number is fine.",
      jogositvanyCimke: "Licenses, machine operator permits",
      jogositvanySugo:
        "For example: category B license, forklift operator permit, welding certificate.",
      vegzettsegCimke: "Highest level of education",
      vegzettsegNemAdomMeg: "I'd rather not say",

      nyelvCim: "What languages do you speak?",
      nyelvLeiras:
        "Pick a language, then mark how well you speak it. For jobs abroad, this is often the first question.",

      erdeklodesCim: "What kind of work interests you?",
      erdeklodesLeiras:
        "Employers can find you for these trades too. You can pick more than one, and they don't have to match your current trade.",

      feltetelekCim: "What are your conditions?",
      feltetelekLeiras:
        "This is what employers filter by when they search — and it sets your ranking in their results.",
      megyeCimke: "County",
      megyeValasztas: "Choose a county…",
      telepulesCimke: "Town",
      berigenyCimke: "What's the least you'd work for? (HUF / month, take-home)",
      berigenySugo:
        "If an employer offers less than this, you won't show up in their search. If you leave it blank, you also won't show up in pay-filtered searches.",
      bejarasCimke: "How many kilometers round trip would you commute daily?",
      mikortolCimke: "When could you start?",
      mikortolSugo: "Leave blank if right away.",
      szallasCimke: "I'm interested in jobs with housing",
      szallasSugo: "If there's a workers' dorm, we'll also suggest jobs farther away.",
      muszakCimke: "I'll work extra shifts",

      bemutatkozasCim: "What's worth knowing about you?",
      bemutatkozasLeiras:
        "Write it in your own words. It doesn't need to sound polished — we'll add helper questions soon to make this easier.",
      bemutatkozasMezo: "Short bio",
      bemutatkozasPelda:
        "For example: I've worked in a warehouse for 8 years, and I'm also licensed to drive a forklift…",

      tovabbGomb: "Next: personal info",

      szemelyesCim: "Personal info",
      szemelyesLeirasEros: "Employers don't see this.",
      szemelyesLeiras:
        "Employers — whether they find you or you apply — see your trade and your conditions. They don't get free access to your name, photo, or contact details.",

      nevCimke: "Name",
      nevRovidHiba: "Enter your name.",
      nevTulHosszuHiba: "That name is too long.",

      emailCimke: "Email address",
      emailSugo: "You'll log in with this, and we'll send notifications here.",
      emailErvenytelenHiba: "That email address doesn't look valid.",
      emailFoglaltHiba: "There's already an account with this email address.",

      szuletesiDatumCimke: "Date of birth",
      szuletesiDatumSugo:
        "Needed for the employment relationship, and some jobs have age requirements. It doesn't affect your ranking.",
      szuletesiDatumErvenytelenHiba: "That date isn't valid.",
      szuletesiDatumEvHiba: "Check the birth year.",

      telefonCimke: "Phone number",
      telefonSugoElotag: "Most employers would call.",
      telefonPlaceholder: "+36 30 123 4567",

      visszaGomb: "Back",
      mentesGomb: "Save profile",
      elmentve: "Saved.",
      belepesUjraHiba: "Log in again.",
    },

    fenykep: {
      elonezetAlt: "Preview of your profile photo",
      feltoltesGomb: "Upload photo",
      masikGomb: "Choose another photo",
      folyamatban: "One moment…",
      eltavolitasGomb: "Remove",
      leiras:
        "Not required. A plain, clear photo of your face is enough — no suit needed. Employers don't see it in search results.",
      hibaNemKep: "That's not an image file. It needs to be JPG or PNG.",
      hibaTulNagy: "That image is too big. Try a smaller one.",
      hibaBeolvasas: "We couldn't read that image. Try a different one.",
    },

    szakmaValaszto: {
      uresAllapot: "Pick at least one so employers can find you.",
      darabszam: tobb({
        one: "You've picked {n} trade.",
        other: "You've picked {n} trades.",
      }),
    },

    nyelvValaszto: {
      eltavolitasSrOnly: "Remove {nyelv}",
      szintLegend: "{nyelv} — your skill level",
      hozzaadasCimke: "Add a language",
      valasztasPlaceholder: "Choose a language…",
      uresAllapot:
        "Not required. If you speak a language, list it here — for a lot of jobs abroad, this is what decides it.",
      darabszam: tobb({
        one: "You've added {n} language.",
        other: "You've added {n} languages.",
      }),
    },
  },
};
