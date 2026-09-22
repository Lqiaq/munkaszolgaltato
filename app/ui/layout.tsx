import { notFound } from "next/navigation";

/**
 * A primitív-bemutató élesben nem létezik.
 *
 * Fejlesztői eszköz a vizuális ellenőrzéshez — a látogatónak semmi keresnivalója
 * rajta, és feleslegesen megmutatná a felület belső szerkezetét. Azért egy külön
 * layout zárja le, és nem maga az oldal, mert az oldal kliensoldali komponens.
 */
export default function UiLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
