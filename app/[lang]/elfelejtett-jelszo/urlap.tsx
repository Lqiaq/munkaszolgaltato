"use client";

import Link from "@/components/hivatkozas";
import { useActionState } from "react";
import { MailCheck, TriangleAlert } from "lucide-react";
import { jelszoEmlekezteto } from "@/app/jelszo/actions";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret } from "@/components/ui/belepteto-keret";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * Az elfelejtett jelszó űrlapja — kliensoldali, mert az űrlapállapotot
 * (`useActionState`) kezeli. A szövegeket a szerveroldali oldal (`page.tsx`) adja.
 */
export function ElfelejtettJelszoUrlap({ szovegek }: { szovegek: Szotar["hitelesites"] }) {
  const t = szovegek.elfelejtettJelszo;
  const [allapot, akcio, folyamatban] = useActionState(jelszoEmlekezteto, undefined);
  const kesz = allapot && "kesz" in allapot;
  const hiba = allapot && "hiba" in allapot ? allapot.hiba : null;

  return (
    <BelepteteKeret szelesseg="keskeny" szovegek={szovegek.keret}>
      <div className="flex flex-col">
        <VisszaLink href="/belepes" cimke={t.vissza} />

        <h1 className="mt-5 text-h1 font-semibold tracking-tight">
          {t.cim}
        </h1>
        <p className="mt-2 text-body-sm text-text-secondary">
          {t.leiras}
        </p>

        {kesz ? (
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-start gap-3 rounded-md border border-status-success/30 bg-surface-secondary px-4 py-4">
              <MailCheck className="mt-0.5 size-5 shrink-0 text-status-success" aria-hidden />
              <div>
                <p className="text-body-sm font-medium text-text-primary">{t.kesz.cim}</p>
                <p className="mt-1 text-body-sm text-text-secondary">
                  {t.kesz.leiras}
                </p>
              </div>
            </div>

            {"fejlesztoiLink" in allapot && allapot.fejlesztoiLink && (
              <div className="flex flex-col gap-2 rounded-md border border-status-warning/40 bg-surface-secondary px-4 py-4">
                <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-wider text-status-warning">
                  <TriangleAlert className="size-4" aria-hidden />
                  {t.fejlesztoiMod.cimke}
                </p>
                <p className="text-body-sm text-text-secondary">
                  {t.fejlesztoiMod.leiras}
                </p>
                <Link
                  href={allapot.fejlesztoiLink}
                  className="break-all text-body-sm font-medium text-accent-primary underline underline-offset-4"
                >
                  {allapot.fejlesztoiLink}
                </Link>
              </div>
            )}
          </div>
        ) : (
          <form action={akcio} className="mt-8 flex flex-col gap-5">
            <Field id="email" label={t.emailCimke} required>
              <Input
                id="email" name="email" type="email" autoComplete="email"
                inputMode="email" required
                error={hiba !== null}
              />
            </Field>

            {hiba !== null && (
              <p role="alert" className="rounded-md border border-status-error/30 bg-surface-secondary px-4 py-3 text-body-sm text-status-error">
                {hiba}
              </p>
            )}

            <Button type="submit" size="lg" fullWidth loading={folyamatban}>
              {t.gomb}
            </Button>
          </form>
        )}
      </div>
    </BelepteteKeret>
  );
}
