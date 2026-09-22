"use client";

import Link from "@/components/hivatkozas";
import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ujJelszoBeallit } from "@/app/jelszo/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret } from "@/components/ui/belepteto-keret";

function Urlap() {
  const token = useSearchParams().get("token") ?? "";
  const [allapot, akcio, folyamatban] = useActionState(ujJelszoBeallit, undefined);
  const kesz = allapot && "kesz" in allapot;

  if (kesz) {
    return (
      <BelepteteKeret szelesseg="keskeny">
      <div className="flex flex-col">
        <div className="flex flex-col items-start gap-4">
          <CheckCircle2 className="size-8 text-status-success" aria-hidden />
          <h1 className="text-h1 font-semibold tracking-tight">Kész, megvan.</h1>
          <p className="text-body-sm text-text-secondary">
            Beállítottuk az új jelszavad. Biztonsági okból minden korábbi
            belépésed megszűnt — lépj be újra.
          </p>
          <ButtonLink href="/belepes" size="lg">Belépés</ButtonLink>
        </div>
      </div>
    </BelepteteKeret>
    );
  }

  return (
    <BelepteteKeret szelesseg="keskeny">
      <div className="flex flex-col">
      <VisszaLink href="/belepes" cimke="Vissza a belépéshez" />

      <h1 className="mt-5 text-h1 font-semibold tracking-tight">Új jelszó</h1>
      <p className="mt-2 text-body-sm text-text-secondary">
        Adj meg egy új jelszót. Legalább 8 karakter legyen.
      </p>

      {!token ? (
        <div className="mt-8 flex flex-col gap-4">
          <p role="alert" className="rounded-md border border-status-error/30 bg-surface-secondary px-4 py-3 text-body-sm text-status-error">
            Hiányzik a link azonosítója. Valószínűleg nem teljes linket nyitottál meg.
          </p>
          <Link href="/elfelejtett-jelszo" className="text-body-sm font-medium text-accent-primary underline underline-offset-4">
            Kérj új linket
          </Link>
        </div>
      ) : (
        <form action={akcio} className="mt-8 flex flex-col gap-5">
          <input type="hidden" name="token" value={token} />

          <Field id="jelszo" label="Új jelszó" required>
            <Input id="jelszo" name="jelszo" type="password" autoComplete="new-password" minLength={8} required />
          </Field>

          <Field id="jelszoMegint" label="Új jelszó még egyszer" required>
            <Input id="jelszoMegint" name="jelszoMegint" type="password" autoComplete="new-password" minLength={8} required
              error={!!(allapot && "hiba" in allapot)} />
          </Field>

          {allapot && "hiba" in allapot && (
            <p role="alert" className="rounded-md border border-status-error/30 bg-surface-secondary px-4 py-3 text-body-sm text-status-error">
              {allapot.hiba}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={folyamatban}>
            Jelszó mentése
          </Button>
        </form>
      )}
    </div>
    </BelepteteKeret>
  );
}

export default function UjJelszoOldal() {
  return (
    <Suspense>
      <Urlap />
    </Suspense>
  );
}
