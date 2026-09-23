import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/**
 * Card / Badge / EmptyState / ProgressMeter / SectionTitle
 * DESIGN.md 5. és 7. szakasz: a mélységet tonális eltolás + hajszálkeret adja,
 * árnyék csak lebegő rétegen.
 */

export function Card({
  interactive,
  className = "",
  children,
}: {
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-lg border border-border-default bg-surface-primary p-6 ${
        interactive
          ? // Halványkék felvillanás: a kurzor alatt a kártya kékre vált, a
            // kerete akcentusszínűvé halványul. Ez állapotjelzés, nem dísz —
            // megmondja, melyik soron állsz, mielőtt rákattintanál.
            "transition-[background-color,border-color] duration-150 ease-out " +
            "hover:border-accent-primary/40 hover:bg-accent-wash"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

type BadgeVariant = "neutral" | "accent" | "success" | "warning" | "error";

const badgeSzinek: Record<BadgeVariant, string> = {
  neutral: "bg-surface-secondary text-text-secondary border-border-default",
  accent: "bg-accent-soft text-accent-primary border-accent-primary/25",
  success: "bg-surface-secondary text-status-success border-status-success/30",
  warning: "bg-surface-secondary text-status-warning border-status-warning/30",
  error: "bg-surface-secondary text-status-error border-status-error/30",
};

export function Badge({
  variant = "neutral",
  children,
}: {
  variant?: BadgeVariant;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-pill border px-3 py-1
                  text-caption font-medium ${badgeSzinek[variant]}`}
    >
      {children}
    </span>
  );
}

export function EmptyState({
  icon: Icon,
  cim,
  leiras,
  children,
}: {
  icon: LucideIcon;
  cim: string;
  leiras: string;
  children?: ReactNode;
}) {
  return (
    <div
      className="flex flex-col items-center gap-3 rounded-lg border border-dashed
                 border-border-default bg-surface-sunken px-6 py-12 text-center"
    >
      <Icon className="size-6 text-text-tertiary" aria-hidden />
      <h3 className="text-h3 font-semibold text-text-primary">{cim}</h3>
      <p className="max-w-[46ch] text-body-sm text-text-secondary">{leiras}</p>
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

/**
 * ProgressMeter — a DESIGN.md-ben nevesített signature elem.
 * A kitöltés transform: scaleX(), nem width — layout-tulajdonságot nem animálunk.
 */
export function ProgressMeter({
  ertek,
  cimke,
}: {
  ertek: number;
  /** Pl. „Profil teljessége" — a szótárból. */
  cimke: string;
}) {
  const szazalek = Math.max(0, Math.min(100, Math.round(ertek)));
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-caption font-medium text-text-secondary">
          {cimke}
        </span>
        <span className="text-body-sm font-semibold text-text-primary tabular-nums">
          {szazalek}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={szazalek}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={cimke}
        className="h-2 overflow-hidden rounded-pill bg-surface-secondary"
      >
        <div
          className="h-full origin-left rounded-pill bg-accent-primary
                     transition-transform duration-250 ease-in-out"
          style={{ transform: `scaleX(${szazalek / 100})` }}
        />
      </div>
    </div>
  );
}

export function SectionTitle({
  cim,
  leiras,
  children,
}: {
  cim: string;
  leiras?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-h1 font-semibold tracking-tight text-text-primary">
          {cim}
        </h1>
        {leiras && (
          <p className="max-w-[68ch] text-body-sm text-text-secondary">{leiras}</p>
        )}
      </div>
      {children}
    </div>
  );
}
