import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Ü0 — alapváz.
 *
 * A jelölti profil mezői már a valódi szűrőkre épülnek, amiket az ügyfél a
 * 2026-08-25-i híváson nevesített (szállás, bejárás, bérigény, mikortól,
 * műszak). Az Ü1-ben ez bővül a teljes ESCO-alapú szakma- és
 * kompetencia-taxonómiával — de a szerkezet már most ezt feltételezi.
 *
 * Adatbázis: SQLite (gyors helyi fejlesztés). Az Ü1-ben Postgres + pgvector
 * lesz belőle; a séma ezért kerül minden SQLite-specifikus trükköt.
 */

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  /** jelolt | munkaltato | admin */
  role: text("role").notNull(),
  nev: text("nev").notNull(),
  telefon: text("telefon"),
  createdAt: integer("created_at").notNull(),
});

export const sessions = sqliteTable("sessions", {
  /** kriptográfiailag véletlen token, ez megy a sütibe */
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: integer("expires_at").notNull(),
});

/**
 * Jelölti profil. Az Ü1-ben ez lesz a termék szíve — most a váz és a
 * teljességszámításhoz szükséges mezők vannak meg.
 */
export const jeloltProfilok = sqliteTable("jelolt_profilok", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),

  /** Amit MOST csinál — a szakmája. Ü1-ben ESCO-azonosítóra cserélődik. */
  szakma: text("szakma"),
  tapasztalatEv: integer("tapasztalat_ev"),

  /**
   * Amit KERESNE — milyen munkakörök érdeklik. Vesszővel elválasztva.
   *
   * Ez külön mező a szakmától, mert a kettő gyakran nem ugyanaz: aki ma
   * betanított munkás, lehet, hogy targoncásnak tanulna. A jelölti oldali
   * ajánlások ebből dolgoznak.
   */
  erdeklodesiSzakmak: text("erdeklodesi_szakmak"),

  /** Hol lakik — a pontos cím szándékosan nincs itt (adattakarékosság) */
  megye: text("megye"),
  telepules: text("telepules"),

  /** Az ügyfél által nevesített szűrők */
  berigenyMin: integer("berigeny_min"),
  bejarasKm: integer("bejaras_km"),
  vallalSzallast: integer("vallal_szallast", { mode: "boolean" }),
  vallalMuszakot: integer("vallal_muszakot", { mode: "boolean" }),
  /** ISO dátum; null = azonnal */
  mikortol: text("mikortol"),

  /** Jogosítványok, gépkezelői engedélyek — Ü1-ben külön táblába kerül */
  jogositvanyok: text("jogositvanyok"),

  /** Az AI profilépítő (Ü2) ide írja a jelölt által jóváhagyott összefoglalót */
  bemutatkozas: text("bemutatkozas"),

  /** Kereshető-e a munkáltatók számára */
  lathato: integer("lathato", { mode: "boolean" }).notNull().default(true),
  updatedAt: integer("updated_at").notNull(),
});

export const munkaltatoProfilok = sqliteTable("munkaltato_profilok", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  cegnev: text("cegnev").notNull(),
  adoszam: text("adoszam"),
  megye: text("megye"),
  telepules: text("telepules"),
  updatedAt: integer("updated_at").notNull(),
});

/**
 * Ajánlat: a munkáltató keres, majd megkeresi a jelöltet.
 * Ü4-ben bővül üzenetszállal és értesítéssel.
 */
export const ajanlatok = sqliteTable("ajanlatok", {
  id: text("id").primaryKey(),
  munkaltatoId: text("munkaltato_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  jeloltId: text("jelolt_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  pozicio: text("pozicio").notNull(),
  ber: integer("ber"),
  uzenet: text("uzenet"),
  /** kuldott | elfogadva | elutasitva */
  allapot: text("allapot").notNull().default("kuldott"),
  createdAt: integer("created_at").notNull(),
});

/** Mentett keresés — Ü3-ban kap értesítést új találatról */
export const mentettKeresesek = sqliteTable("mentett_keresesek", {
  id: text("id").primaryKey(),
  munkaltatoId: text("munkaltato_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  nev: text("nev").notNull(),
  /** JSON-ba szerializált szűrőállapot */
  szurok: text("szurok").notNull(),
  createdAt: integer("created_at").notNull(),
});

/**
 * Jelszó-visszaállító token. Egyszer használatos, lejár.
 * A tokent nem tároljuk nyíltan — csak a hasheltet, hogy adatbázis-szivárgás
 * esetén se lehessen vele fiókot átvenni.
 */
export const jelszoTokenek = sqliteTable("jelszo_tokenek", {
  tokenHash: text("token_hash").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: integer("expires_at").notNull(),
  felhasznaltE: integer("felhasznalt_e", { mode: "boolean" })
    .notNull()
    .default(false),
});

/**
 * Pozíció.
 *
 * A termék fő logikája szerint a munkáltató KERES, nem hirdet. A pozíció
 * mégis kell: (1) ebből jönnek a keresési feltételek, (2) a publikus
 * munkalehetőség-oldal ebből él, ami a jelöltszerzés fő csalija.
 *
 * `publikus = true` esetén megjelenik a bejelentkezés nélkül elérhető listában.
 */
export const poziciok = sqliteTable("poziciok", {
  id: text("id").primaryKey(),
  /** null = minta-pozíció, nincs mögötte valódi cég */
  munkaltatoId: text("munkaltato_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  cegnev: text("cegnev").notNull(),
  pozicio: text("pozicio").notNull(),
  szakma: text("szakma").notNull(),
  megye: text("megye").notNull(),
  telepules: text("telepules"),
  berMin: integer("ber_min"),
  berMax: integer("ber_max"),
  muszak: text("muszak"),
  szallas: integer("szallas", { mode: "boolean" }).notNull().default(false),
  azonnali: integer("azonnali", { mode: "boolean" }).notNull().default(false),
  leiras: text("leiras"),
  elvarasok: text("elvarasok"),
  publikus: integer("publikus", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at").notNull(),
});

/**
 * Jelentkezés — a jelölt jelentkezik egy pozícióra.
 *
 * **Ez a termék fő útja.** A jelölt böngész, szűr, és jelentkezik, mint
 * bármelyik állásportálon. A rendszer újdonsága nem itt van, hanem azon, hogy
 * a munkáltató a beérkező jelentkezéseket **rangsorolva** kapja meg,
 * indoklással — így nem kell háromszáz jelentkezést átnéznie.
 *
 * Egy jelölt egy pozícióra egyszer jelentkezhet (egyedi index a sémában).
 */
export const jelentkezesek = sqliteTable("jelentkezesek", {
  id: text("id").primaryKey(),
  pozicioId: text("pozicio_id")
    .notNull()
    .references(() => poziciok.id, { onDelete: "cascade" }),
  jeloltId: text("jelolt_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  uzenet: text("uzenet"),
  /** uj | megnezve | meghivva | elutasitva */
  allapot: text("allapot").notNull().default("uj"),
  createdAt: integer("created_at").notNull(),
});

export type User = typeof users.$inferSelect;
export type Pozicio = typeof poziciok.$inferSelect;
export type JeloltProfil = typeof jeloltProfilok.$inferSelect;
export type MunkaltatoProfil = typeof munkaltatoProfilok.$inferSelect;
export type Ajanlat = typeof ajanlatok.$inferSelect;
export type Jelentkezes = typeof jelentkezesek.$inferSelect;
