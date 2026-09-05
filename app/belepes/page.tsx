"use client";

import Link from "next/link";
import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { belepes } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret } from "@/components/ui/belepteto-keret";

function Urlap() {
  const [allapot, akcio, folyamatban] = useActionState(belepes, undefined);
  // Ha védett oldalról irányítottuk ide, ez mondja meg, hova menjen vissza.
  const tovabb = useSearchParams().get("tovabb") ?? "";

  return (
    <BelepteteKeret szelesseg="keskeny">
      <div className="flex flex-col">
      <VisszaLink />

      <h1 className="mt-5 text-h1 font-semibold tracking-tight">Jelentkezz be a Munkaerőpiacra</h1>
      <p className="mt-2 text-body-sm text-text-secondary">
        Nincs még fiókod?{" "}
        <Link
          href={
            tovabb
              ? `/regisztracio?tovabb=${encodeURIComponent(tovabb)}`
              : "/regisztracio"
          }
          className="font-medium text-accent-primary underline underline-offset-4"
        >
          Készíts egyet
        </Link>
        .
      </p>

      {/* Megmondjuk, miért került ide — enélkül úgy tűnne, elveszett */}
      {tovabb && (
        <p className="mt-6 flex items-start gap-3 rounded-md border border-accent-primary/25 bg-accent-soft px-4 py-3 text-body-sm text-text-secondary">
          <LockKeyhole
            className="mt-0.5 size-4 shrink-0 text-accent-primary"
            aria-hidden
          />
          Ehhez a művelethez be kell lépned. Utána visszaviszünk oda, ahol
          jártál.
        </p>
      )}

      <form action={akcio} className="mt-8 flex flex-col gap-5">
        {tovabb && <input type="hidden" name="tovabb" value={tovabb} />}

        <Field id="email" label="E-mail-cím" required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            error={!!allapot?.hiba}
          />
        </Field>

        <Field id="jelszo" label="Jelszó" required>
          <Input
            id="jelszo"
            name="jelszo"
            type="password"
            autoComplete="current-password"
            required
            error={!!allapot?.hiba}
          />
        </Field>

        {allapot?.hiba && (
          <p
            role="alert"
            className="rounded-md border border-status-error/30 bg-surface-secondary
                       px-4 py-3 text-body-sm text-status-error"
          >
            {allapot.hiba}
          </p>
        )}

        <Button type="submit" size="lg" fullWidth loading={folyamatban}>
          Belépés
        </Button>

        <Link
          href="/elfelejtett-jelszo"
          className="self-center py-2 text-body-sm text-text-secondary
                     underline-offset-4 hover:text-text-primary hover:underline"
        >
          Elfelejtetted a jelszavad?
        </Link>
      </form>
    </div>
    </BelepteteKeret>
  );
}

export default function BelepesOldal() {
  return (
    <Suspense>
      <Urlap />
    </Suspense>
  );
}
