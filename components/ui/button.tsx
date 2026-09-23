import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "@/components/hivatkozas";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

/**
 * Button — DESIGN.md 5. szakasz.
 * Minden méret legalább 48px magas (sm kivétel: csak asztali eszköztárban).
 */

const alap =
  "inline-flex items-center justify-center gap-2 font-medium rounded-md " +
  "transition-[background-color,border-color,transform] duration-150 ease-out " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 " +
  "disabled:text-text-tertiary select-none";

const variansok: Record<Variant, string> = {
  primary:
    "bg-accent-primary text-white hover:bg-accent-hover " +
    "disabled:bg-surface-secondary",
  secondary:
    "bg-surface-secondary text-text-primary border border-border-default " +
    "hover:border-border-strong",
  ghost: "text-text-primary hover:bg-surface-secondary",
  danger: "bg-status-error text-white hover:opacity-90",
};

const meretek: Record<Size, string> = {
  sm: "h-10 px-4 text-body-sm",
  md: "h-12 px-5 text-body",
  lg: "h-14 px-6 text-body-lg",
};

type Kozos = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  pill?: boolean;
  children: ReactNode;
};

/** A két komponens közös osztálylistája — így a gomb és a gomblink nem csúszhat el. */
function gombOsztalyok({
  variant,
  size,
  fullWidth,
  pill,
  className,
}: {
  variant: Variant;
  size: Size;
  fullWidth?: boolean;
  pill?: boolean;
  className: string;
}): string {
  return `${alap} ${variansok[variant]} ${meretek[size]} ${
    fullWidth ? "w-full" : ""
  } ${pill ? "rounded-pill" : ""} ${className}`;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  pill,
  loading,
  className = "",
  children,
  ...rest
}: Kozos &
  ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      {...rest}
      aria-busy={loading || undefined}
      disabled={rest.disabled || loading}
      className={gombOsztalyok({ variant, size, fullWidth, pill, className })}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

/** Ugyanaz a megjelenés, de navigációhoz — valódi <a>, nem kattintható div. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  fullWidth,
  pill,
  href,
  className = "",
  children,
}: Kozos & { href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={gombOsztalyok({ variant, size, fullWidth, pill, className })}
    >
      {children}
    </Link>
  );
}
