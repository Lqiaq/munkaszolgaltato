"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { HardHat, Building2 } from "lucide-react";
import { regisztracio } from "@/app/actions";
import Link from "@/components/hivatkozas";
import { JelszoMezo } from "@/components/jelszo-mezo";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { Elvalaszto } from "@/components/ui/belepteto-keret";
import type { Szotar } from "@/lib/i18n/szotar/hu";

type Szerep = "jelolt" | "munkaltato";

export type RegisztracioSzovegek = {
  oldal: Szotar["regisztracio"];
  jelszo: Szotar["hitelesites"]["jelszoErosseg"];
  telefonSugo: string;
};

/**
 * A regisztrációs űrlap — kliensoldali, mert a szerepválasztó és az élő
 * jelszóerősség-jelző állapotot tart. A szövegeket a szerveroldali oldal adja.
 */
export function RegisztracioUrlap({ szovegek }: { szovegek: RegisztracioSzovegek }) {
  const t = szovegek.oldal;
  const kereses = useSearchParams();
  const kezdo = kereses.get("szerep") === "munkaltato" ? "munkaltato" : "jelolt";
  const tovabb = kereses.get("tovabb") ?? "";
  const [szerep, setSzerep] = useState<Szerep>(kezdo);
  const [allapot, akcio, folyamatban] = useActionState(regisztracio, undefined);

  const [adatElotte, adatUtana] = t.adatkezeles.split("{link}");

  return (
    <>
      <p className="mt-6 text-caption font-semibold uppercase tracking-[0.1em] text-accent-deep">
        {t.felirat}
      </p>
      <h1 className="mt-2 text-h1 font-semibold tracking-tight">{t.cim}</h1>
      {/* Az alcím a szerep szerint mondja meg, mi jön utána — a jelöltnek az,
          hogy megtalálják, a munkáltatónak az, hogy megtalálja az embert. */}
      <p className="mt-2 text-body-sm text-text-secondary">{t.alcim[szerep]}</p>

      {/* Szerepválasztó — nagy, egyértelmű, mobilon is kényelmes */}
      <fieldset className="mt-8">
        <legend className="text-caption font-medium text-text-primary">{t.szerepCim}</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(
            [
              { ertek: "jelolt", icon: HardHat },
              { ertek: "munkaltato", icon: Building2 },
            ] as const
          ).map(({ ertek, icon: Icon }) => (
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
              {t.szerepek[ertek]}
            </button>
          ))}
        </div>
      </fieldset>

      <form action={akcio} className="mt-6 flex flex-col gap-5">
        <input type="hidden" name="szerep" value={szerep} />
        {tovabb && <input type="hidden" name="tovabb" value={tovabb} />}

        {szerep === "munkaltato" && (
          <Field id="cegnev" label={t.mezok.cegnev} required>
            <Input
              id="cegnev"
              name="cegnev"
              autoComplete="organization"
              placeholder={t.mezok.cegnevPelda}
              required
            />
          </Field>
        )}

        <Field id="nev" label={t.mezok.nev} required>
          <Input
            id="nev"
            name="nev"
            autoComplete="name"
            placeholder={t.mezok.nevPelda}
            required
          />
        </Field>

        <Field id="email" label={t.mezok.email} required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={t.mezok.emailPelda}
            required
          />
        </Field>

        <Field
          id="telefon"
          label={t.mezok.telefon}
          hint={`${t.mezok.telefonNemKotelezo} ${szovegek.telefonSugo}`}
        >
          <Input
            id="telefon"
            name="telefon"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            placeholder={t.mezok.telefonPelda}
          />
        </Field>

        <JelszoMezo cimke={t.mezok.jelszo} szovegek={szovegek.jelszo} hibas={!!allapot?.hiba} />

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
          {t.gomb}
        </Button>

        <p className="text-caption text-text-tertiary">
          {adatElotte}
          <Link
            href="/adatkezeles"
            className="font-medium text-accent-primary underline underline-offset-2"
          >
            {t.adatkezelesLink}
          </Link>
          {adatUtana}
        </p>
      </form>

      <div className="mt-8 flex flex-col gap-5">
        <Elvalaszto cimke={t.vagy} />
        <ButtonLink
          href={tovabb ? `/belepes?tovabb=${encodeURIComponent(tovabb)}` : "/belepes"}
          variant="secondary"
          size="lg"
          fullWidth
        >
          {t.vanFiok}
        </ButtonLink>
      </div>
    </>
  );
}
