/**
 * A `/regisztracio` oldal.
 *
 * A regisztráció **hibaüzenetei** nem itt vannak, hanem a `hitelesites`
 * névtérben — ugyanaz a szerveroldali művelet adja őket, mint a belépésé.
 *
 * ⚠️ Fordított keresés (DESIGN.md 8.): az alcím a szerep szerint mondja meg,
 * mi jön a regisztráció után — a jelöltnek az, hogy megtalálják, a
 * munkáltatónak az, hogy megtalálja a jelöltet.
 */
export const regisztracio = {
  meta: {
    cim: "Regisztráció",
    leiras:
      "Ingyenes regisztráció pár perc alatt. Add meg, mit szeretnél — és a munkáltatók megtalálnak.",
  },

  felirat: "Új fiók",
  cim: "Fiók készítése",
  alcim: {
    jelolt:
      "Pár perc. Utána megadod, mennyit szeretnél keresni és mivel foglalkoznál — és a munkáltatók megtalálnak.",
    munkaltato:
      "Pár perc. Utána beállítod, kit keresel — és még fizetés előtt látod, hányan felelnek meg.",
  },

  szerepCim: "Mit szeretnél?",
  szerepek: {
    jelolt: "Munkát találni",
    munkaltato: "Embert keresni",
  },

  mezok: {
    cegnev: "Cég neve",
    cegnevPelda: "Példa Ipari Kft.",
    nev: "Neved",
    nevPelda: "Kovács István",
    email: "E-mail-cím",
    emailPelda: "kovacs.istvan@example.hu",
    telefon: "Telefonszám",
    telefonNemKotelezo: "Nem kötelező.",
    telefonPelda: "+36 30 123 4567",
    jelszo: "Jelszó",
  },

  adatkezeles: "Az adataidat az {link} szerint kezeljük.",
  adatkezelesLink: "adatkezelési tájékoztató",

  gomb: "Fiók készítése",
  vagy: "vagy",
  vanFiok: "Van már fiókod? Lépj be",
};
