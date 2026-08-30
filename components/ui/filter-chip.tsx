"use client";

import { Check } from "lucide-react";

/**
 * FilterChip — a keresés magja (DESIGN.md 5. szakasz).
 * Valódi <button aria-pressed>, nem div. Legalább 48px érintőfelület.
 */
export function FilterChip({
  cimke,
  aktiv,
  onToggle,
}: {
  cimke: string;
  aktiv: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={aktiv}
      onClick={onToggle}
      className={`inline-flex min-h-12 items-center gap-2 rounded-pill border px-4
                  text-body-sm font-medium transition-colors duration-150 ease-out
                  ${
                    aktiv
                      ? "border-accent-primary bg-accent-soft text-accent-primary"
                      : "border-border-default bg-surface-secondary text-text-secondary hover:border-border-strong"
                  }`}
    >
      {aktiv && <Check className="size-4" aria-hidden />}
      {cimke}
    </button>
  );
}
