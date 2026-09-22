"use client";

import Link from "@/components/hivatkozas";
import { useActionState } from "react";
import { MailCheck, TriangleAlert } from "lucide-react";
import { jelszoEmlekezteto } from "@/app/jelszo/actions";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret } from "@/components/ui/belepteto-keret";

export default function ElfelejtettJelszoOldal() {
  const [allapot, akcio, folyamatban] = useActionState(jelszoEmlekezteto, undefined);
  const kesz = allapot && "kesz" in allapot;

  return (
    <BelepteteKeret szelesseg="keskeny">
      <div className="flex flex-col">
      <VisszaLink href="/belepes" cimke="Vissza a belépéshez" />

      <h1 className="mt-5 text-h1 font-semibold tracking-tight">
        Elfelejtetted a jelszavad?
      </h1>
      <p className="mt-2 text-body-sm text-text-secondary">
        Add meg az e-mail-címed, és küldünk egy linket, amivel újat állíthatsz be.
      </p>

      {kesz ? (
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex items-start gap-3 rounded-md border border-status-success/30 bg-surface-secondary px-4 py-4">
            <MailCheck className="mt-0.5 size-5 shrink-0 text-status-success" aria-hidden />
            <div>
              <p className="text-body-sm font-medium text-text-primary">Megnéztük.</p>
              <p className="mt-1 text-body-sm text-text-secondary">
                Ha van ilyen e-mail-címmel fiók, elküldtük rá a linket. Nézd meg a
                levélszemét mappát is.
              </p>
            </div>
          </div>

          {"fejlesztoiLink" in allapot && allapot.fejlesztoiLink && (
            <div className="flex flex-col gap-2 rounded-md border border-status-warning/40 bg-surface-secondary px-4 py-4">
              <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-wider text-status-warning">
                <TriangleAlert className="size-4" aria-hidden />
                Fejlesztői mód
              </p>
              <p className="text-body-sm text-text-secondary">
                E-mail-küldés még nincs bekötve (Ü4). Addig itt a link:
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
          <Field id="email" label="E-mail-cím" required>
            <Input
              id="email" name="email" type="email" autoComplete="email"
              inputMode="email" required
              error={!!(allapot && "hiba" in allapot)}
            />
          </Field>

          {allapot && "hiba" in allapot && (
            <p role="alert" className="rounded-md border border-status-error/30 bg-surface-secondary px-4 py-3 text-body-sm text-status-error">
              {allapot.hiba}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={folyamatban}>
            Link kérése
          </Button>
        </form>
      )}
    </div>
    </BelepteteKeret>
  );
}
