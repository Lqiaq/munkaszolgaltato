"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { HardHat, Building2 } from "lucide-react";
import { regisztracio } from "@/app/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { VisszaLink } from "@/components/ui/vissza-link";
import { BelepteteKeret, Elvalaszto } from "@/components/ui/belepteto-keret";
import { TELEFON_SUGO } from "@/lib/telefon";

type Szerep = "jelolt" | "munkaltato";

function Urlap() {
  const kereses = useSearchParams();
  const kezdo = kereses.get("szerep") === "munkaltato" ? "munkaltato" : "jelolt";
  const tovabb = kereses.get("tovabb") ?? "";
  const [szerep, setSzerep] = useState<Szerep>(kezdo);
  const [allapot, akcio, folyamatban] = useActionState(regisztracio, undefined);

  return (
    <BelepteteKeret szelesseg="szeles">
      <div className="flex flex-col">
      <VisszaLink />

      <p className="mt-6 text-caption font-semibold uppercase tracking-[0.1em] text-accent-deep">
        Új fiók
      </p>
      <h1 className="mt-2 text-h1 font-semibold tracking-tight">
        Fiók készítése
      </h1>
      <p className="mt-2 text-body-sm text-text-secondary">
        Pár perc, és onnantól egy kattintás a jelentkezés.
      </p>

      {/* Szerepválasztó — nagy, egyértelmű, mobilon is kényelmes */}
      <fieldset className="mt-8">
        <legend className="text-caption font-medium text-text-primary">
          Mit szeretnél?
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(
            [
              { ertek: "jelolt", cimke: "Munkát találni", icon: HardHat },
              { ertek: "munkaltato", cimke: "Embert keresni", icon: Building2 },
            ] as const
          ).map(({ ertek, cimke, icon: Icon }) => (
            <button
              key={ertek}
              type="button"
              aria-pressed={szerep === ertek}
              onClick={() => setSzerep(ertek)}
              className={`flex min-h-24 flex-col items-center justify-center gap-2
                          rounded-md border px-4 py-4 text-body-sm font-medium
                          transition-colors duration-150 ease-out ${
                            szerep === ertek
                              ? "border-accent-primary bg-accent-soft text-accent-primary"
                              : "border-border-default bg-surface-secondary text-text-secondary hover:border-border-strong"
                          }`}
            >
              <Icon className="size-5" aria-hidden />
              {cimke}
            </button>
          ))}
        </div>
      </fieldset>

      <form action={akcio} className="mt-6 flex flex-col gap-5">
        <input type="hidden" name="szerep" value={szerep} />
        {tovabb && <input type="hidden" name="tovabb" value={tovabb} />}

        {szerep === "munkaltato" && (
          <Field id="cegnev" label="Cég neve" required>
            <Input
              id="cegnev"
              name="cegnev"
              autoComplete="organization"
              placeholder="Példa Ipari Kft."
              required
            />
          </Field>
        )}

        <Field id="nev" label="Neved" required>
          <Input
            id="nev"
            name="nev"
            autoComplete="name"
            placeholder="Kovács István"
            required
          />
        </Field>

        <Field id="email" label="E-mail-cím" required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="kovacs.istvan@example.hu"
            required
          />
        </Field>

        <Field
          id="telefon"
          label="Telefonszám"
          hint={`Nem kötelező. ${TELEFON_SUGO}`}
        >
          <Input
            id="telefon"
            name="telefon"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            placeholder="+36 30 123 4567"
          />
        </Field>

        <Field id="jelszo" label="Jelszó" hint="Legalább 8 karakter." required>
          <Input
            id="jelszo"
            name="jelszo"
            type="password"
            autoComplete="new-password"
            minLength={8}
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
          Fiók készítése
        </Button>
      </form>

      <div className="mt-8 flex flex-col gap-5">
        <Elvalaszto />
        <ButtonLink
          href={
            tovabb ? `/belepes?tovabb=${encodeURIComponent(tovabb)}` : "/belepes"
          }
          variant="secondary"
          size="lg"
          fullWidth
        >
          Van már fiókod? Lépj be
        </ButtonLink>
      </div>
    </div>
    </BelepteteKeret>
  );
}

export default function RegisztracioOldal() {
  return (
    <Suspense>
      <Urlap />
    </Suspense>
  );
}
