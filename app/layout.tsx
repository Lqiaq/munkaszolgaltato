import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Munkaerőpiac — szakmunkás állások",
  description:
    "Böngéssz a szakmunkás állások között, szűrj a feltételeidre, és jelentkezz egy kattintással. Önéletrajz nélkül.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  // Világos felület akkor is, ha a rendszer sötét módban van — különben a
  // böngésző sötétre színezné az űrlapelemeket és a görgetősávot.
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className={`${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
