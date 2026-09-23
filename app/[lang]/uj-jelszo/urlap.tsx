"use client";

import Link from "@/components/hivatkozas";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ujJelszoBeallit } from "@/app/jelszo/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret } from "@/components/ui/belepteto-keret";
import { JelszoMezo } from "@/components/jelszo-mezo";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * Az új jelszó űrlapja — kliensoldali, mert a `token`-t és az űrlapállapotot
 * (`useActionState`) kezeli. A szövegeket a szerveroldali oldal (`page.tsx`) adja.
 */
export function UjJelszoUrlap({ szovegek }: { szovegek: Szotar["hitelesites"] }) {
  const t = szovegek.ujJelszo;
  const token = useSearchParams().get("token") ?? "";
  const [allapot, akcio, folyamatban] = useActionState(ujJelszoBeallit, undefined);
  const kesz = allapot && "kesz" in allapot;
  const hiba = allapot && "hiba" in allapot ? allapot.hiba : null;

  if (kesz) {
    return (
      <BelepteteKeret szelesseg="keskeny" szovegek={szovegek.keret}>
        <div className="flex flex-col">
          <div className="flex flex-col items-start gap-4">
            <CheckCircle2 className="size-8 text-status-success" aria-hidden />
            <h1 className="text-h1 font-semibold tracking-tight">{t.kesz.cim}</h1>
            <p className="text-body-sm text-text-secondary">
              {t.kesz.leiras}
            </p>
            <ButtonLink href="/belepes" size="lg">{t.kesz.gomb}</ButtonLink>
          </div>
        </div>
      </BelepteteKeret>
    );
  }

  return (
    <BelepteteKeret szelesseg="keskeny" szovegek={szovegek.keret}>
      <div className="flex flex-col">
        <VisszaLink href="/belepes" cimke={t.vissza} />

        <h1 className="mt-5 text-h1 font-semibold tracking-tight">{t.cim}</h1>
        <p className="mt-2 text-body-sm text-text-secondary">
          {t.leiras}
        </p>

        {!token ? (
          <div className="mt-8 flex flex-col gap-4">
            <p role="alert" className="rounded-md border border-status-error/30 bg-surface-secondary px-4 py-3 text-body-sm text-status-error">
              {t.hianyzikLink}
            </p>
            <Link href="/elfelejtett-jelszo" className="text-body-sm font-medium text-accent-primary underline underline-offset-4">
              {t.kerjUjLinket}
            </Link>
          </div>
        ) : (
          <form action={akcio} className="mt-8 flex flex-col gap-5">
            <input type="hidden" name="token" value={token} />

            <JelszoMezo
              cimke={t.jelszoCimke}
              szovegek={szovegek.jelszoErosseg}
              hibas={hiba !== null}
            />

            <Field id="jelszoMegint" label={t.jelszoMegintCimke} required>
              <Input
                id="jelszoMegint"
                name="jelszoMegint"
                type="password"
                autoComplete="new-password"
                minLength={10}
                required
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
