import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";

/**
 * Field — DESIGN.md 5. szakasz.
 * A címke mindig valódi <label for>, a placeholder soha nem helyettesíti.
 * Hiba esetén aria-invalid + aria-describedby köti össze az üzenetet.
 */

const mezoAlap =
  "w-full h-12 px-4 rounded-md bg-surface-secondary text-text-primary " +
  "border border-border-default placeholder:text-text-tertiary " +
  "transition-colors duration-150 ease-out hover:border-border-strong " +
  "focus:border-accent-primary focus:outline-none " +
  "disabled:opacity-60 disabled:pointer-events-none";

const hibas = "border-status-error hover:border-status-error";

/** Hiba esetén a hibaüzenetre mutat, egyébként a tippre (a `Field` ezeket az id-ket adja). */
function leirasId(id: string | undefined, error: boolean | undefined): string | undefined {
  if (error) return `${id}-error`;
  if (id) return `${id}-hint`;
  return undefined;
}

export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-caption font-medium text-text-primary">
        {label}
        {required && (
          <span className="text-status-error" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-caption text-text-secondary">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-caption text-status-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  error,
  className = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) {
  return (
    <input
      {...rest}
      aria-invalid={error || undefined}
      aria-describedby={leirasId(rest.id, error)}
      className={`${mezoAlap} ${error ? hibas : ""} ${className}`}
    />
  );
}

export function Select({
  error,
  className = "",
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }) {
  return (
    <select
      {...rest}
      aria-invalid={error || undefined}
      className={`${mezoAlap} ${error ? hibas : ""} ${className}`}
    >
      {children}
    </select>
  );
}

export function Textarea({
  error,
  className = "",
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }) {
  return (
    <textarea
      {...rest}
      aria-invalid={error || undefined}
      className={`${mezoAlap} h-auto min-h-28 py-3 leading-relaxed ${
        error ? hibas : ""
      } ${className}`}
    />
  );
}

/** Nagy érintőfelületű jelölőnégyzet — a 48px szabály miatt a teljes sor kattintható. */
export function Checkbox({
  id,
  label,
  hint,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string }) {
  return (
    <label
      htmlFor={id}
      className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md
                 border border-border-default bg-surface-secondary px-4 py-3
                 transition-colors duration-150 ease-out hover:border-border-strong"
    >
      <input
        {...rest}
        id={id}
        type="checkbox"
        className="size-5 shrink-0 accent-[var(--color-accent-primary)]"
      />
      <span className="flex flex-col">
        <span className="text-body-sm text-text-primary">{label}</span>
        {hint && <span className="text-caption text-text-secondary">{hint}</span>}
      </span>
    </label>
  );
}
