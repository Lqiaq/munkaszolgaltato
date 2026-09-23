/**
 * Az `/ugyfelszolgalat` oldal és a GYIK.
 *
 * ⚠️ Csak azt írjuk, ami igaz (DESIGN.md 8.). Amíg nincs domain, nincs
 * e-mail-cím sem — a kártya ilyenkor „Hamarosan"-t mond. A cím a
 * `NEXT_PUBLIC_TAMOGATAS_EMAIL` környezeti változóból jön.
 */
export const ugyfelszolgalat = {
  meta: {
    cim: "Ügyfélszolgálat",
    leiras:
      "Kérdésed van a ReadyMatch-csel kapcsolatban? Itt vannak a leggyakoribb kérdések és válaszok.",
  },

  fej: {
    cimke: "Segítség",
    cim: "Ügyfélszolgálat",
    leiras:
      "Ha elakadtál vagy kérdésed van, itt segítünk. Igyekszünk emberi nyelven válaszolni, nem sablonszöveggel.",
  },

  allapot: {
    cim: "Most éppen épül",
    leiras:
      "A ReadyMatch fejlesztés alatt áll, és hamarosan indul. Az ügyfélszolgálat csatornái az indulással együtt nyílnak meg.",
    oszinten:
      "Köszönjük a türelmet. Inkább megmondjuk őszintén, mi nincs még kész, mint hogy olyat ígérjünk, amit nem tudunk tartani.",
  },

  csatornak: {
    cim: "Így érsz el minket",
    email: {
      cim: "E-mail",
      leiras:
        "Írd meg, mi a gond, és ha tudsz, azt is, hogy melyik oldalon akadtál el.",
      nincsCim: "A címünk az indulással együtt kerül ide.",
    },
    uzenet: {
      cim: "Üzenetküldő",
      leiras:
        "Beépített csevegő, ahol belépés után egyből tudsz írni, és látjuk, melyik profilról van szó.",
    },
    telefon: {
      cim: "Telefon",
      leiras: "Munkanapokon lesz elérhető. A számot itt tesszük közzé, amint indul.",
    },
  },

  gyik: {
    cim: "Gyakori kérdések",
    kerdesek: [
      {
        kerdes: "Kerül valamibe a regisztráció?",
        valasz:
          "Az álláskeresőknek nem, és nem is fog. A munkáltatók fizetnek azért, hogy megtalálják a hozzájuk illő embert.",
      },
      {
        kerdes: "Hogyan találnak meg a munkáltatók?",
        valasz:
          "A munkáltató beállítja, kit keres — szakma, bér, hely, műszak —, és azokat látja, akiknek a feltételei egyeznek. Minél pontosabb a profilod, annál előrébb vagy a találatai között.",
      },
      {
        kerdes: "Ki látja az adataimat?",
        valasz:
          "A munkáltató a szakmádat, a tapasztalatodat és a feltételeidet látja. A nevedet, a képedet és az elérhetőségedet nem látja szabadon.",
      },
      {
        kerdes: "Kell böngésznem vagy jelentkeznem?",
        valasz:
          "Nem kell — a profilod dolgozik helyetted. Ha mégis látsz valamit, ami tetszik, jelentkezhetsz is: bárhova, akkor is, ha nem passzol pontosan.",
      },
      {
        kerdes: "Elrejthetem a profilomat?",
        valasz:
          "Igen, egy kapcsolóval a profilodon. Rejtve nem jelensz meg a munkáltatók keresésében — jelentkezni ugyanúgy tudsz.",
      },
      {
        kerdes: "Törölhetem a profilomat?",
        valasz:
          "Igen, és a törléssel az adataid is megszűnnek. A törlés gombja hamarosan elkészül a profilodon — addig egy kapcsolóval elrejtheted, hogy senki ne lássa.",
      },
      {
        kerdes: "Mennyibe kerül a munkáltatóknak?",
        valasz:
          "A regisztráció ingyenes, és fizetés előtt látod, hány jelölt felel meg a keresésednek. Az árakat az indulás előtt tesszük közzé.",
      },
    ],
  },
};
