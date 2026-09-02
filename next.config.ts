import type { NextConfig } from "next";

/**
 * A `serverExternalPackages` korábban a `better-sqlite3`-at sorolta fel.
 * Az adatbázis azóta Turso (libSQL), ami tisztán JavaScript HTTP-kliens —
 * nincs natív modul, amit ki kellene hagyni a csomagolásból.
 */
const nextConfig: NextConfig = {};

export default nextConfig;
