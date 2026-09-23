import { tobb } from "../../sablon";

/**
 * Біржа вакансій: список `/munkalehetosegek`, фільтри, пагінація, деталі
 * оголошення, кнопка відгуку, поле пошуку. Переклад allasok.ts.
 */
export const allasok = {
  meta: {
    cim: "Вакансії",
    leiras:
      "Фільтруй за професією, медьє, зарплатою й графіком, і подавай відгук одним натисканням. Резюме не потрібне.",
  },

  oldalfej: {
    cimke: "Вакансії",
    cim: "Вакансії",
    leiras:
      "Фільтруй за професією, медьє, зарплатою й графіком. Якщо знайшов те, що шукав, подаєш відгук одним натисканням — без резюме.",
  },

  kereses: {
    cimke: "Пошук за посадою, компанією, населеним пунктом",
    placeholder: "Наприклад: водій навантажувача, зварник, Дебрецен…",
  },

  /** A jelzőszámok a lista fölött (`jelzoszamok()` a page.tsx-ben). */
  jelzoszamok: {
    nyitottAllas: tobb({
      one: "відкрита вакансія",
      few: "відкриті вакансії",
      many: "відкритих вакансій",
      other: "відкритої вакансії",
    }),
    maKerultFel: tobb({
      one: "з'явилася сьогодні",
      few: "з'явилися сьогодні",
      many: "з'явилися сьогодні",
      other: "з'явилися сьогодні",
    }),
    atlagosBer: "середня зарплата",
    /** „{osszeg} e Ft" — az átlagos bér, ezer forintra kerekítve. */
    ezerFt: "{osszeg} тис. Ft",
  },

  /** A modell magyarázata a lista fölötti kártyán. */
  modell: {
    cim: "Відгук — одним натисканням.",
    leiras:
      "Не треба писати й прикріплювати резюме. Заповнюєш профіль один раз, і далі можеш подати відгук на будь-яку вакансію одним натисканням. А роботодавець бачить відгуки",
    kiemelt: "у рейтингу",
    leirasVege:
      "з поясненням — тож твій відгук не загубиться серед інших. І поки твій профіль видимий, роботодавці й самі можуть тебе знайти.",
  },

  /** Bérmegjelenítés — a listakártyán és a részletes oldalon is ezt használja. */
  ber: {
    cimke: "Зарплата",
    megegyezesSzerint: "За домовленістю",
    egyertek: "{osszeg} Ft",
    tartomany: "{also} – {felso} Ft",
    havonta: "Ft / міс.",
  },

  lista: {
    talalatCim: tobb({
      one: "{n} результат",
      few: "{n} результати",
      many: "{n} результатів",
      other: "{n} результату",
    }),
    szurveSzoveg: "Відфільтровано з {n} вакансій",
    oldalSzoveg: "Сторінка {oldal} з {oldalak}",

    helyszinCimke: "Місце",
    beosztasCimke: "Графік",
    azonnaliKezdes: "Початок одразу",
    szallas: "Житло",
    jelentkezesGomb: "Подати відгук",

    ures: {
      cim: "Зараз нічого не знайдено",
      leiras:
        "Спробуй розширити пошук: додай ще одну професію, прибери медьє або розглянь роботу з житлом. Якщо хочеш дочекатися ідеального варіанту — збережи свої умови, і ми повідомимо, щойно щось з'явиться.",
      szurokTorlese: "Скинути фільтри",
      ertesitsetek: "Повідомте, коли з'явиться",
    },

    cta: {
      cim: "Не знайшов, що шукав?",
      leiras:
        "Створи профіль: подавати відгук буде одним натисканням, і роботодавці теж зможуть тебе знайти. Оголошення оновлюються щодня.",
      gomb: "Створити профіль",
    },

    mintaMegjegyzes:
      "Наведені вище позиції — приклади, створені для демонстрації системи, а не справжні оголошення.",
  },

  szurok: {
    gomb: "Фільтри",
    talalatSzam: tobb({
      one: "{n} результат",
      few: "{n} результати",
      many: "{n} результатів",
      other: "{n} результату",
    }),
    fejlec: "Фільтрація",
    torles: "Скинути",

    szakmaCim: "Яку роботу шукаєш?",
    szakmakAriaLabel: "Професії",
    szakmaTobbSugo: "Можеш обрати кілька професій — покажемо роботу, що підходить під будь-яку з них.",

    holCim: "Де хотів би працювати?",
    megyeCimke: "Медьє",
    megyeMindegy: "Будь-яке",
    csakSzallasos: "Лише де є житло",
    szallasSugo: "Якщо готовий на робітничий гуртожиток, знайдеш роботу навіть в іншій частині країни.",

    berCim: "За скільки погодився б?",
    berCsuszka: {
      cimke: "Хочу заробляти щонайменше",
      mindegy: "Будь-скільки",
      ertekSablon: "{osszeg} Ft / міс.",
      ariaMindegy: "Будь-скільки, без нижньої межі",
      ariaErtekSablon: "Щонайменше {osszeg} форинтів на місяць",
      minimalber: "Мінімальна зарплата",
      plafonSablon: "{osszeg} тис. Ft",
      sugoMindegy: "Посунь праворуч, якщо цікавить лише робота з вищою оплатою.",
      sugoErtek: "Залишаться лише вакансії, де платять стільки або більше.",
    },

    munkarendCim: "У якому графіку?",
    munkarendAriaLabel: "Графік роботи",

    kezdesCim: "З якого часу?",
    csakAzonnali: "Лише робота з початком одразу",

    talalatMegnezese: tobb({
      one: "Переглянути {n} результат",
      few: "Переглянути {n} результати",
      many: "Переглянути {n} результатів",
      other: "Переглянути {n} результату",
    }),
    szuresFolyamatban: "Триває фільтрація",

    aktiv: {
      megyeSablon: "медьє {megye}",
      berTolSablon: "від {osszeg} Ft",
      vanSzallas: "Є житло",
      azonnalKezdheto: "Можна почати одразу",
      kulcsszoSablon: "«{szoveg}»",
      eltavolitas: "видалити фільтр",
    },

    rendezes: {
      cimke: "Сортування",
      legfrissebb: "Найновіші",
      legmagasabbBer: "Найвища зарплата",
      legalacsonyabbBer: "Найнижча зарплата",
    },
  },

  lapozo: {
    ariaLabel: "Гортання результатів",
    elozo: "Попередня",
    kovetkezo: "Наступна",
    oldalAriaLabel: "Сторінка {oldal}",
    mobilSzoveg: "Сторінка {oldal} з {oldalak}",
  },

  reszletek: {
    meta: {
      nemTalalhato: "Не знайдено",
    },
    vissza: "Назад до вакансій",
    azonnaliKezdes: "Початок одразу",
    szallasBiztositott: "Житло надається",
    munkarendEgyeztetesSzerint: "За домовленістю",

    helyszinCimke: "Місце",
    munkarendCimke: "Графік",

    munkarolCim: "Про роботу",
    elvarasokCim: "Чого очікують",

    cta: {
      cim: "Цікавить ця робота?",
      beleptSzoveg:
        "Одне натискання — і твій відгук потрапить до роботодавця. Резюме прикріпляти не треба — ми працюємо з твоїм профілем.",
      nincsBeleptSzoveg:
        "Щоб подати відгук, потрібен акаунт. Створення займає кілька хвилин, і далі можеш подавати відгуки на будь-яку вакансію одним натисканням — без резюме.",
      jelentkezem: "Подати відгук",
      ingyenes: "Безкоштовно, і акаунт можеш видалити будь-коли.",
    },

    mintaMegjegyzes:
      "Це приклад вакансії, створений для демонстрації системи, а не справжнє оголошення.",
  },

  jelentkezesGomb: {
    mar: {
      cim: "Ти вже подав відгук на цю вакансію.",
      leiras: "Роботодавець бачить відгуки в рейтингу. Якщо зацікавишся ти йому, він зв'яжеться сам.",
    },
    gomb: "Подати відгук",
    hibak: {
      nemJelolt: "Для цього потрібно увійти як шукач роботи.",
      hianyzikPozicio: "Не вказано, на яку вакансію подаєш відгук.",
      nemElerheto: "Ця вакансія вже недоступна.",
    },
  },
};
