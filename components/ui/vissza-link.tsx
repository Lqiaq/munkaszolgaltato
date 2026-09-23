import Link from "@/components/hivatkozas";
import { ArrowLeft } from "lucide-react";

/**
 * VisszaLink — DESIGN.md 5. szakasz.
 *
 * Minden zsákutca-oldalnak (belépés, regisztráció) kell kivezető útja. A
 * fejléc szóvédjegye nem elég: nem néz ki gombnak, és mobilon nem egyértelmű,
 * hogy kattintható.
 */
export function VisszaLink({
  href = "/",
  cimke,
}: {
  href?: string;
  /** Pl. „Vissza a főoldalra" — a szótárból. */
  cimke: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 items-center gap-2 self-start rounded-md
                 pr-3 text-body-sm font-medium text-text-secondary
                 transition-colors duration-150 ease-out
                 hover:bg-surface-secondary hover:text-text-primary"
    >
      <ArrowLeft className="size-4" aria-hidden />
      {cimke}
    </Link>
  );
}
