import { tobb } from "../../sablon";

/**
 * Спільні тексти — шапка, меню, футер, загальні кнопки та повідомлення.
 * (Переклад угорського kozos.ts — структура та ключі ідентичні.)
 */
export const kozos = {
  marka: "ReadyMatch",
  szlogen: "Зареєструйся один раз — і нехай тебе знайдуть.",

  meta: {
    alapCim: "ReadyMatch — робота, яка сама тебе знаходить",
    alapLeiras:
      "Вкажи, скільки хочеш заробляти і чим хотів би займатися. Роботодавці знайдуть тебе за твоїми умовами й особистістю. Безкоштовно, без резюме.",
  },

  nyelvvalaszto: {
    cimke: "Мова",
    valtas: "Змінити мову",
  },

  fejlec: {
    fooldal: "Головна",
    hogyanMukodik: "Як це працює",
    munkak: "Вакансії",
    munkakRovid: "Робота",
    ugyfelszolgalat: "Підтримка",
    belepes: "Вхід",
    regisztracio: "Реєстрація",
    sajatOldalam: "Мій кабінет",
    sajatOldal: "Кабінет",
    kilepes: "Вихід",
  },

  nav: {
    fo: "Головна навігація",
    jelolt: {
      szerep: "Шукач роботи",
      attekintes: "Огляд",
      attekintesRovid: "Головна",
      profil: "Мій профіль",
      profilRovid: "Профіль",
      ertesitesek: "Сповіщення",
      ertesitesekRovid: "Сповіщення",
      munkak: "Вакансії",
      jelentkezeseim: "Мої відгуки",
      jelentkezeseimRovid: "Відгуки",
    },
    munkaltato: {
      szerep: "Роботодавець",
      attekintes: "Огляд",
      attekintesRovid: "Головна",
      kereses: "Пошук кандидатів",
      keresesRovid: "Пошук",
      poziciok: "Мої вакансії",
      poziciokRovid: "Вакансії",
      ertesitesek: "Сповіщення",
      ertesitesekRovid: "Сповіщення",
    },
  },

  lablec: {
    cimke: "Підвал сайту",
    leiras:
      "Вкажи, скільки хочеш заробляти і чим хотів би займатися — роботодавці знайдуть тебе. Для кваліфікованих працівників і угорських роботодавців.",
    adatkezeles: "Обробка даних",
    fejlesztesAlatt: "ReadyMatch ще в розробці — демоверсія працює з вигаданими даними.",
  },

  gombok: {
    vissza: "Назад",
    visszaFooldalra: "На головну",
    mentes: "Зберегти",
    megse: "Скасувати",
    tovabb: "Далі",
    kereses: "Пошук",
    hamarosan: "Незабаром",
  },

  telefon: {
    hiba: "Це не схоже на дійсний номер телефону. Наприклад: +36 30 123 4567",
    sugo: "Наприклад: +36 30 123 4567 або 06 30 123 4567.",
  },

  idopont: {
    ma: "сьогодні",
    tegnap: "вчора",
    napja: tobb({
      one: "{n} день тому",
      few: "{n} дні тому",
      many: "{n} днів тому",
      other: "{n} дня тому",
    }),
  },

  /** Elválasztó két cselekvés között („vagy"). */
  vagy: "або",

  /** Az illeszkedés-pontszám felirata (rangsor, áttekintő). */
  illeszkedes: "Відповідність",

  /** A közös keresőmező (`components/ui/kereso-mezo.tsx`) állandó szövegei. */
  kereso: {
    torles: "Очистити пошук",
    folyamatban: "Триває пошук",
    gomb: "Пошук",
  },

  /** Az értesítés-nézet (`components/ertesitesek-nezet.tsx`) — jelöltnek és munkáltatónak közös. */
  ertesitesek: {
    cim: "Сповіщення",
    uresCim: "Немає нових сповіщень",
    uresLeiras:
      "Щойно щось станеться, ти побачиш це тут — а якщо дозволиш, повідомимо і на телефон.",
    mirolCim: "Про що будемо повідомляти",
    hogyanCim: "Як ти це отримаєш",
    telefon: "Сповіщення на телефон — безкоштовно, без встановлення застосунку",
    email: "Email, якщо хочеш",
  },

  /**
   * Az illeszkedés indoklásai (`lib/ajanlas.ts` → `IndokKod`). A kulcsok a
   * pontozó kódjai — ha ott új kód jön, ide is kell szöveg (a típus
   * kikényszeríti). A munkáltató szemszögéből, harmadik személyben.
   */
  indokok: {
    szakmaJelenlegi: "Зараз працює як {szakma}",
    szakmaErdekli: "Цікавить посада «{szakma}»",
    szakmaMas: "Інша професія, ніж вказана",
    tapasztalat: tobb({
      one: "{n} рік досвіду",
      few: "{n} роки досвіду",
      many: "{n} років досвіду",
      other: "{n} року досвіду",
    }),
    berFelette: "Зарплата помітно вища за вказаний поріг",
    berEleri: "Зарплата відповідає бажаній",
    berKevesebb: "Зарплата нижча за бажану ({ber})",
    helyMegye: "Живе в медьє {megye}",
    helySzallassal: "Живе далі, але погоджується на проживання",
    helyTavol: "Живе в медьє {megye} і не погоджується на проживання",
    muszakVallal: "Погоджується на кілька змін",
    muszakNemVallal: "Не погоджується на кілька змін",
    azonnal: "Може почати одразу",
    nincsProfil: "Профіль не заповнений",
  },

  nemTalalhato: {
    cim: "Такої сторінки не існує",
    leiras: "Можливо, в адресі є помилка, або сторінку вже прибрали.",
  },
};
