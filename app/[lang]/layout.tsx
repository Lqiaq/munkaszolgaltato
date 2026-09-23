import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import "../globals.css";
import { NYELVEK, nyelvE } from "@/lib/i18n/beallitas";
import { szotar } from "@/lib/i18n";
import { MARKA, OLDAL_CIM, jsonLd, oldalMeta } from "@/lib/seo";

/**
 * A gyökérlayout — minden nyelvhez ugyanaz.
 *
 * A `[lang]` szegmens **maga a gyökér**: így a `<html lang>` a tényleges
 * nyelvet kapja, ami a felolvasóprogramoknak (kiejtés), a böngésző
 * fordítójának és a keresőnek is kell.
 *
 * A betű `cyrillic` készlete az ukrán szöveg miatt kell — enélkül a böngésző
 * tartalék betűre váltana, és az ukrán oldal másképp nézne ki.
 */

const geist = Geist({
  subsets: ["latin-ext", "cyrillic"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin-ext", "cyrillic"],
  variable: "--font-geist-mono",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!nyelvE(lang)) return {};
  const t = szotar(lang);
  return {
    metadataBase: new URL(OLDAL_CIM),
    applicationName: MARKA,
    title: { default: t.kozos.meta.alapCim, template: `%s | ${MARKA}` },
    description: t.kozos.meta.alapLeiras,
    ...oldalMeta(lang, "/", {
      cim: t.kozos.meta.alapCim,
      leiras: t.kozos.meta.alapLeiras,
    }),
  };
}

export const viewport: Viewport = {
  themeColor: "#10395f",
  // Világos felület akkor is, ha a rendszer sötét módban van — különben a
  // böngésző sötétre színezné az űrlapelemeket és a görgetősávot.
  colorScheme: "light",
};

export default async function GyokerLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!nyelvE(lang)) notFound();

  // A nonce kiolvasása dinamikussá teszi az összes oldalt. Ez szándékos: a
  // CSP-hez minden oldalnak kérésenként kell renderelődnie (lásd
  // `middleware.ts`). A JSON-LD blokk is ezt a nonce-ot kapja.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const t = szotar(lang);

  /**
   * Ki vagyunk — a keresőnek. A `WebSite` a márkanevet köti a címhez, az
   * `Organization` a találati lista jobb oldali tudáspaneljéhez ad alapot.
   */
  const szervezet = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${OLDAL_CIM}/#szervezet`,
        name: MARKA,
        url: OLDAL_CIM,
        description: t.kozos.meta.alapLeiras,
      },
      {
        "@type": "WebSite",
        "@id": `${OLDAL_CIM}/#weboldal`,
        name: MARKA,
        url: OLDAL_CIM,
        inLanguage: NYELVEK,
        publisher: { "@id": `${OLDAL_CIM}/#szervezet` },
      },
    ],
  };

  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          nonce={nonce}
          // A böngésző biztonsági okból elrejti a nonce értékét a DOM-ban (üres
          // szöveget ad vissza), ezért a React eltérést látna. Ismert, ártalmatlan.
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: jsonLd(szervezet) }}
        />
      </body>
    </html>
  );
}
