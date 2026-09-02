import type { Config } from "drizzle-kit";

/**
 * Az Ü0-ban a sémát a `lib/schema.sql` hozza létre (`npm run db:migrate`),
 * nem a drizzle-kit. Ez a fájl azért marad itt, hogy amikor az Ü1-ben
 * a profil mezőstruktúrája véglegesedik, legyen mire migrációt építeni.
 */
export default {
  schema: "./lib/schema.ts",
  out: "./drizzle",
  dialect: "turso",
  dbCredentials: {
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN,
  },
} satisfies Config;
