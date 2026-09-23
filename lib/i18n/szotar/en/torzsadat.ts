/**
 * Törzsadat-címkék. (EN fordítás — a kulcsok magyarok maradnak, lásd hu/torzsadat.ts.)
 */
export const torzsadat = {
  szakmak: {
    "Targoncavezető": "Forklift driver",
    "Raktáros": "Warehouse worker",
    "Hegesztő": "Welder",
    "Lakatos": "Locksmith",
    "CNC-gépkezelő": "CNC machine operator",
    "Villanyszerelő": "Electrician",
    "Vízvezeték-szerelő": "Plumber",
    "Kőműves": "Bricklayer",
    "Ács": "Carpenter",
    "Festő, mázoló": "Painter, decorator",
    "Asztalos": "Joiner",
    "Autószerelő": "Auto mechanic",
    "Gépkocsivezető (C)": "Truck driver (C)",
    "Gépkocsivezető (E)": "Truck driver (E)",
    "Betanított munkás": "Semi-skilled worker",
    "Összeszerelő": "Assembly worker",
    "Karbantartó": "Maintenance worker",
    "Takarító": "Cleaner",
    "Konyhai kisegítő": "Kitchen helper",
    "Szakács": "Cook",
  } as Record<string, string>,

  muszakok: {
    "Egy műszak": "One shift",
    "Két műszak": "Two shifts",
    "Három műszak": "Three shifts",
    "Rugalmas": "Flexible",
  } as Record<string, string>,

  vegzettsegek: {
    "Általános iskola": "Elementary school",
    "Szakiskola, szakmunkásképző": "Vocational school",
    "Szakközépiskola, érettségi": "Vocational secondary school, diploma",
    "Technikum, szakképesítés": "Technical school, qualification",
    "Főiskola, egyetem": "College, university",
  } as Record<string, string>,

  nyelvek: {
    "Német": "German",
    "Angol": "English",
    "Holland": "Dutch",
    "Szlovák": "Slovak",
    "Román": "Romanian",
    "Szerb": "Serbian",
    "Horvát": "Croatian",
    "Ukrán": "Ukrainian",
    "Cseh": "Czech",
    "Lengyel": "Polish",
    "Szlovén": "Slovenian",
    "Orosz": "Russian",
    "Olasz": "Italian",
    "Francia": "French",
    "Spanyol": "Spanish",
    "Svéd": "Swedish",
    "Norvég": "Norwegian",
    "Dán": "Danish",
  } as Record<string, string>,

  nyelvszintek: {
    alap: { cimke: "Basic", leiras: "A few words, simple sentences" },
    kozep: { cimke: "Intermediate", leiras: "I can get by at work" },
    felso: { cimke: "Advanced", leiras: "I can talk about anything" },
  },
};
