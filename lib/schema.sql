-- A séma egyetlen forrása. A Next app (lib/db.ts) és a seed script
-- (scripts/seed.mjs) is EZT futtatja, hogy ne csússzon szét a kettő.
-- Az Ü1-ben drizzle-kit migrációk váltják fel.

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL,
  nev TEXT NOT NULL,
  telefon TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions(user_id);

CREATE TABLE IF NOT EXISTS jelolt_profilok (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  szakma TEXT,
  tapasztalat_ev INTEGER,
  erdeklodesi_szakmak TEXT,
  vegzettseg TEXT,
  nyelvek TEXT,
  megye TEXT,
  telepules TEXT,
  berigeny_min INTEGER,
  bejaras_km INTEGER,
  vallal_szallast INTEGER,
  vallal_muszakot INTEGER,
  mikortol TEXT,
  jogositvanyok TEXT,
  bemutatkozas TEXT,
  szuletesi_datum TEXT,
  -- 320px-es JPEG data URL-ként; a böngésző méretezi le. Lásd lib/schema.ts.
  fenykep TEXT,
  lathato INTEGER NOT NULL DEFAULT 1,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS jelolt_szakma_idx ON jelolt_profilok(szakma);
CREATE INDEX IF NOT EXISTS jelolt_megye_idx ON jelolt_profilok(megye);
CREATE INDEX IF NOT EXISTS jelolt_ber_idx ON jelolt_profilok(berigeny_min);

CREATE TABLE IF NOT EXISTS munkaltato_profilok (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  cegnev TEXT NOT NULL,
  adoszam TEXT,
  megye TEXT,
  telepules TEXT,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS ajanlatok (
  id TEXT PRIMARY KEY,
  munkaltato_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  jelolt_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pozicio TEXT NOT NULL,
  ber INTEGER,
  uzenet TEXT,
  allapot TEXT NOT NULL DEFAULT 'kuldott',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS ajanlat_jelolt_idx ON ajanlatok(jelolt_id);
CREATE INDEX IF NOT EXISTS ajanlat_munkaltato_idx ON ajanlatok(munkaltato_id);

CREATE TABLE IF NOT EXISTS jelszo_tokenek (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  felhasznalt_e INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS poziciok (
  id TEXT PRIMARY KEY,
  munkaltato_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  cegnev TEXT NOT NULL,
  pozicio TEXT NOT NULL,
  szakma TEXT NOT NULL,
  megye TEXT NOT NULL,
  telepules TEXT,
  ber_min INTEGER,
  ber_max INTEGER,
  muszak TEXT,
  szallas INTEGER NOT NULL DEFAULT 0,
  azonnali INTEGER NOT NULL DEFAULT 0,
  leiras TEXT,
  elvarasok TEXT,
  publikus INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS pozicio_szakma_idx ON poziciok(szakma);
CREATE INDEX IF NOT EXISTS pozicio_megye_idx ON poziciok(megye);

CREATE TABLE IF NOT EXISTS mentett_keresesek (
  id TEXT PRIMARY KEY,
  munkaltato_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nev TEXT NOT NULL,
  szurok TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

-- Jelentkezés: a jelölt jelentkezik egy pozícióra.
--
-- Ez a termék fő útja. A rendszer újdonsága nem itt van, hanem azon, hogy a
-- munkáltató a beérkező jelentkezéseket RANGSOROLVA kapja meg, indoklással —
-- így nem kell háromszáz jelentkezést átnéznie.
--
-- Egy jelölt egy pozícióra egyszer jelentkezhet: ezt az egyedi index védi.
CREATE TABLE IF NOT EXISTS jelentkezesek (
  id TEXT PRIMARY KEY,
  pozicio_id TEXT NOT NULL REFERENCES poziciok(id) ON DELETE CASCADE,
  jelolt_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  uzenet TEXT,
  -- uj | megnezve | meghivva | elutasitva
  allapot TEXT NOT NULL DEFAULT 'uj',
  created_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS jelentkezes_egyedi_idx
  ON jelentkezesek(pozicio_id, jelolt_id);
CREATE INDEX IF NOT EXISTS jelentkezes_pozicio_idx ON jelentkezesek(pozicio_id);
CREATE INDEX IF NOT EXISTS jelentkezes_jelolt_idx ON jelentkezesek(jelolt_id);

-- Próbálkozás-korlátozás (rate limiting).
--
-- Minden sor egy próbálkozás: belépés, regisztráció, jelszókérés. A kulcs a
-- szabály nevének és az azonosítónak (e-mail- vagy IP-cím) a SHA-256 hash-e —
-- személyes adat nyíltan nem kerül ide. A sorok 24 óra után törlődnek.
CREATE TABLE IF NOT EXISTS probalkozasok (
  kulcs TEXT NOT NULL,
  idopont INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS probalkozas_kulcs_idx ON probalkozasok(kulcs, idopont);
