/**
 * Довідникові підписи (переклад угорського torzsadat.ts).
 *
 * Ключі залишаються угорською (це значення з бази даних, `"Hegesztő"` тощо)
 * — перекладено лише праву частину, підпис, який бачить користувач.
 * Медьє (megye) тут не перекладаються — це власні назви.
 */
export const torzsadat = {
  szakmak: {
    "Targoncavezető": "Водій навантажувача",
    "Raktáros": "Складський робітник",
    "Hegesztő": "Зварник",
    "Lakatos": "Слюсар",
    "CNC-gépkezelő": "Оператор ЧПУ",
    "Villanyszerelő": "Електрик",
    "Vízvezeték-szerelő": "Сантехнік",
    "Kőműves": "Муляр",
    "Ács": "Тесляр",
    "Festő, mázoló": "Маляр",
    "Asztalos": "Столяр",
    "Autószerelő": "Автослюсар",
    "Gépkocsivezető (C)": "Водій (кат. C)",
    "Gépkocsivezető (E)": "Водій (кат. E)",
    "Betanított munkás": "Різноробочий",
    "Összeszerelő": "Складальник",
    "Karbantartó": "Робітник з обслуговування",
    "Takarító": "Прибиральник",
    "Konyhai kisegítő": "Кухонний робітник",
    "Szakács": "Кухар",
  } as Record<string, string>,

  muszakok: {
    "Egy műszak": "Одна зміна",
    "Két műszak": "Дві зміни",
    "Három műszak": "Три зміни",
    "Rugalmas": "Гнучкий графік",
  } as Record<string, string>,

  vegzettsegek: {
    "Általános iskola": "Загальна середня освіта",
    "Szakiskola, szakmunkásképző": "Професійне училище",
    "Szakközépiskola, érettségi": "Технікум з атестатом",
    "Technikum, szakképesítés": "Технікум, фах",
    "Főiskola, egyetem": "Коледж, університет",
  } as Record<string, string>,

  nyelvek: {
    "Német": "Німецька",
    "Angol": "Англійська",
    "Holland": "Нідерландська",
    "Szlovák": "Словацька",
    "Román": "Румунська",
    "Szerb": "Сербська",
    "Horvát": "Хорватська",
    "Ukrán": "Українська",
    "Cseh": "Чеська",
    "Lengyel": "Польська",
    "Szlovén": "Словенська",
    "Orosz": "Російська",
    "Olasz": "Італійська",
    "Francia": "Французька",
    "Spanyol": "Іспанська",
    "Svéd": "Шведська",
    "Norvég": "Норвезька",
    "Dán": "Данська",
  } as Record<string, string>,

  nyelvszintek: {
    alap: { cimke: "Початковий рівень", leiras: "Кілька слів, прості речення" },
    kozep: { cimke: "Середній рівень", leiras: "Впораюся на роботі" },
    felso: { cimke: "Вільний рівень", leiras: "Можу говорити про будь-що" },
  },
};
