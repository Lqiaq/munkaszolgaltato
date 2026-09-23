"use client";

import { useActionState, useEffect, useState } from "react";
import {
  CheckCircle2,
  Sparkles,
  MoveRight,
  MoveLeft,
  Briefcase,
  UserRound,
  Languages,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea, Checkbox } from "@/components/ui/field";
import { Card } from "@/components/ui/surfaces";
import { profilMentes } from "./actions";
import { SzakmaValaszto } from "./szakma-valaszto";
import { NyelvValaszto } from "./nyelv-valaszto";
import { MEGYEK, SZAKMAK, VEGZETTSEGEK } from "@/lib/torzsadat";
import { nyelvekBeolvas } from "@/lib/nyelvtudas";
import { FenykepMezo } from "./fenykep-mezo";
import { szakmaCimke, vegzettsegCimke } from "@/lib/i18n/cimkek";
import type { JeloltProfil, User } from "@/lib/schema";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/**
 * A profilűrlap két lépésben.
 *
 * 1. **Szakmai adatok** — mit dolgozol, mi érdekel, mik a feltételeid.
 * 2. **Személyes adatok** — név, e-mail, telefon.
 *
 * Miért ebben a sorrendben: a szakmai rész a termék lényege, és azzal lehet a
 * legkönnyebben kezdeni. A személyes adat a végén jön, amikor a kitöltő már
 * lát maga előtt valamit — így kevesebben hagyják abba az elején.
 *
 * **Mindkét lépés ugyanabban a `<form>`-ban van**, a nem aktív rész csak el
 * van rejtve. Így a rejtett mezők értéke sem vész el, és egyetlen mentés viszi
 * el az egészet — nincs félig mentett állapot.
 */

type Lepes = 1 | 2;

export function ProfilUrlap({
  profil,
  felhasznalo,
  szovegek,
  torzsadat,
  telefonSugo,
}: {
  profil: JeloltProfil;
  felhasznalo: User;
  szovegek: Szotar["jelolt"]["profil"];
  torzsadat: Szotar["torzsadat"];
  telefonSugo: string;
}) {
  const u = szovegek.urlap;
  const [allapot, akcio, folyamatban] = useActionState(profilMentes, undefined);
  const [lepes, setLepes] = useState<Lepes>(1);

  const kezdoErdeklodes =
    profil.erdeklodesiSzakmak?.split(",").map((s) => s.trim()).filter(Boolean) ??
    [];
  const kezdoNyelvek = nyelvekBeolvas(profil.nyelvek);

  // Ha a személyes adatoknál van a hiba, oda visszük a kitöltőt — különben egy
  // rejtett mezőre panaszkodnánk, amit nem is lát.
  useEffect(() => {
    if (allapot?.hibasMezo) setLepes(2);
  }, [allapot]);

  function lepesre(uj: Lepes) {
    setLepes(uj);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <form action={akcio} className="flex flex-col gap-6">
      <LepesSav aktiv={lepes} onValt={lepesre} szovegek={u} />

      {/* ---------- 1. lépés: szakmai adatok ---------- */}
      <div hidden={lepes !== 1} className="flex flex-col gap-6">
        <Card>
          <h2 className="text-h3 font-semibold">{u.szakmaiCim}</h2>
          <p className="mt-1 text-body-sm text-text-secondary">
            {u.szakmaiLeiras}
          </p>
          <div className="mt-5 flex flex-col gap-5">
            <Field id="szakma" label={u.szakmaCimke}>
              <Select id="szakma" name="szakma" defaultValue={profil.szakma ?? ""}>
                <option value="">{u.szakmaValasztas}</option>
                {SZAKMAK.map((sz) => (
                  <option key={sz} value={sz}>
                    {szakmaCimke(torzsadat, sz)}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              id="tapasztalatEv"
              label={u.tapasztalatCimke}
              hint={u.tapasztalatSugo}
            >
              <Input
                id="tapasztalatEv"
                name="tapasztalatEv"
                type="number"
                min={0}
                max={60}
                inputMode="numeric"
                defaultValue={profil.tapasztalatEv ?? ""}
              />
            </Field>

            <Field
              id="jogositvanyok"
              label={u.jogositvanyCimke}
              hint={u.jogositvanySugo}
            >
              <Input
                id="jogositvanyok"
                name="jogositvanyok"
                defaultValue={profil.jogositvanyok ?? ""}
              />
            </Field>

            <Field id="vegzettseg" label={u.vegzettsegCimke}>
              <Select
                id="vegzettseg"
                name="vegzettseg"
                defaultValue={profil.vegzettseg ?? ""}
              >
                <option value="">{u.vegzettsegNemAdomMeg}</option>
                {VEGZETTSEGEK.map((v) => (
                  <option key={v} value={v}>
                    {vegzettsegCimke(torzsadat, v)}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <Languages
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <div>
              <h2 className="text-h3 font-semibold">{u.nyelvCim}</h2>
              <p className="mt-1 max-w-[62ch] text-body-sm text-text-secondary">
                {u.nyelvLeiras}
              </p>
            </div>
          </div>
          <div className="mt-5">
            <NyelvValaszto
              kezdo={kezdoNyelvek}
              szovegek={szovegek.nyelvValaszto}
              torzsadat={torzsadat}
            />
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-1">
            <h2 className="text-h3 font-semibold">{u.erdeklodesCim}</h2>
            <p className="text-body-sm text-text-secondary">
              {u.erdeklodesLeiras}
            </p>
          </div>
          <div className="mt-5">
            <SzakmaValaszto
              kezdo={kezdoErdeklodes}
              szovegek={szovegek.szakmaValaszto}
              torzsadat={torzsadat}
            />
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-1">
            <h2 className="text-h3 font-semibold">{u.feltetelekCim}</h2>
            <p className="text-body-sm text-text-secondary">
              {u.feltetelekLeiras}
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="megye" label={u.megyeCimke}>
                <Select id="megye" name="megye" defaultValue={profil.megye ?? ""}>
                  <option value="">{u.megyeValasztas}</option>
                  {MEGYEK.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field id="telepules" label={u.telepulesCimke}>
                <Input
                  id="telepules"
                  name="telepules"
                  defaultValue={profil.telepules ?? ""}
                />
              </Field>
            </div>

            <Field
              id="berigenyMin"
              label={u.berigenyCimke}
              hint={u.berigenySugo}
            >
              <Input
                id="berigenyMin"
                name="berigenyMin"
                type="number"
                min={0}
                step={10000}
                inputMode="numeric"
                defaultValue={profil.berigenyMin ?? ""}
              />
            </Field>

            <Field
              id="bejarasKm"
              label={u.bejarasCimke}
            >
              <Input
                id="bejarasKm"
                name="bejarasKm"
                type="number"
                min={0}
                max={300}
                inputMode="numeric"
                defaultValue={profil.bejarasKm ?? ""}
              />
            </Field>

            <Field
              id="mikortol"
              label={u.mikortolCimke}
              hint={u.mikortolSugo}
            >
              <Input
                id="mikortol"
                name="mikortol"
                type="date"
                defaultValue={profil.mikortol ?? ""}
              />
            </Field>

            <div className="flex flex-col gap-3">
              <Checkbox
                id="vallalSzallast"
                name="vallalSzallast"
                label={u.szallasCimke}
                hint={u.szallasSugo}
                defaultChecked={profil.vallalSzallast ?? false}
              />
              <Checkbox
                id="vallalMuszakot"
                name="vallalMuszakot"
                label={u.muszakCimke}
                defaultChecked={profil.vallalMuszakot ?? false}
              />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <Sparkles
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <div>
              <h2 className="text-h3 font-semibold">{u.bemutatkozasCim}</h2>
              <p className="mt-1 text-body-sm text-text-secondary">
                {u.bemutatkozasLeiras}
              </p>
            </div>
          </div>
          <div className="mt-5">
            <Field id="bemutatkozas" label={u.bemutatkozasMezo}>
              <Textarea
                id="bemutatkozas"
                name="bemutatkozas"
                placeholder={u.bemutatkozasPelda}
                defaultValue={profil.bemutatkozas ?? ""}
              />
            </Field>
          </div>
        </Card>

        <div>
          <Button type="button" size="lg" onClick={() => lepesre(2)}>
            {u.tovabbGomb}
            <MoveRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>

      {/* ---------- 2. lépés: személyes adatok ---------- */}
      <div hidden={lepes !== 2} className="flex flex-col gap-6">
        <Card>
          <div className="flex items-start gap-3">
            <UserRound
              className="mt-0.5 size-5 shrink-0 text-accent-primary"
              aria-hidden
            />
            <div>
              <h2 className="text-h3 font-semibold">{u.szemelyesCim}</h2>
              <p className="mt-1 max-w-[62ch] text-body-sm text-text-secondary">
                <strong className="text-text-primary">
                  {u.szemelyesLeirasEros}
                </strong>{" "}
                {u.szemelyesLeiras}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-5">
            <FenykepMezo kezdo={profil.fenykep} szovegek={szovegek.fenykep} />

            <Field
              id="nev"
              label={u.nevCimke}
              required
              error={allapot?.hibasMezo === "nev" ? allapot.hiba : undefined}
            >
              <Input
                id="nev"
                name="nev"
                autoComplete="name"
                defaultValue={felhasznalo.nev}
                error={allapot?.hibasMezo === "nev"}
              />
            </Field>

            <Field
              id="email"
              label={u.emailCimke}
              required
              hint={u.emailSugo}
              error={allapot?.hibasMezo === "email" ? allapot.hiba : undefined}
            >
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={felhasznalo.email}
                error={allapot?.hibasMezo === "email"}
              />
            </Field>

            <Field
              id="szuletesiDatum"
              label={u.szuletesiDatumCimke}
              hint={u.szuletesiDatumSugo}
              error={
                allapot?.hibasMezo === "szuletesiDatum" ? allapot.hiba : undefined
              }
            >
              <Input
                id="szuletesiDatum"
                name="szuletesiDatum"
                type="date"
                autoComplete="bday"
                defaultValue={profil.szuletesiDatum ?? ""}
                error={allapot?.hibasMezo === "szuletesiDatum"}
              />
            </Field>

            <Field
              id="telefon"
              label={u.telefonCimke}
              hint={`${u.telefonSugoElotag} ${telefonSugo}`}
              error={allapot?.hibasMezo === "telefon" ? allapot.hiba : undefined}
            >
              <Input
                id="telefon"
                name="telefon"
                type="tel"
                autoComplete="tel"
                placeholder={u.telefonPlaceholder}
                maxLength={30}
                defaultValue={felhasznalo.telefon ?? ""}
                error={allapot?.hibasMezo === "telefon"}
              />
            </Field>
          </div>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="button"
            size="lg"
            variant="secondary"
            onClick={() => lepesre(1)}
          >
            <MoveLeft className="size-4" aria-hidden />
            {u.visszaGomb}
          </Button>
          <Button type="submit" size="lg" loading={folyamatban}>
            {u.mentesGomb}
          </Button>
          {allapot?.ok && (
            <p
              role="status"
              className="inline-flex items-center gap-2 text-body-sm text-status-success"
            >
              <CheckCircle2 className="size-4" aria-hidden />
              {u.elmentve}
            </p>
          )}
          {allapot?.hiba && !allapot.hibasMezo && (
            <p role="alert" className="text-body-sm text-status-error">
              {allapot.hiba}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

/**
 * Lépéssáv — mutatja, hol tart a kitöltő, és át is lehet vele ugrani.
 *
 * Nem `role="tablist"`: a két rész egyetlen űrlap két szakasza, nem független
 * panelek. Valódi gombok, `aria-current`-tel jelezve az aktívat.
 */
function LepesSav({
  aktiv,
  onValt,
  szovegek,
}: {
  aktiv: Lepes;
  onValt: (lepes: Lepes) => void;
  szovegek: Szotar["jelolt"]["profil"]["urlap"];
}) {
  const lepesek = [
    { szam: 1 as const, cimke: szovegek.lepesSzakmai, ikon: Briefcase },
    { szam: 2 as const, cimke: szovegek.lepesSzemelyes, ikon: UserRound },
  ];

  return (
    <nav aria-label={szovegek.lepesekNavCimke}>
      <ol className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        {lepesek.map(({ szam, cimke, ikon: Ikon }) => {
          const ez = aktiv === szam;
          return (
            <li key={szam} className="flex-1">
              <button
                type="button"
                onClick={() => onValt(szam)}
                aria-current={ez ? "step" : undefined}
                className={`flex min-h-12 w-full items-center gap-3 rounded-md border px-4
                            text-left transition-colors duration-150 ease-out
                            ${
                              ez
                                ? "border-accent-primary bg-accent-soft"
                                : "border-border-default bg-surface-secondary hover:border-border-strong"
                            }`}
              >
                <span
                  className={`inline-flex size-7 shrink-0 items-center justify-center
                              rounded-pill text-caption font-semibold tabular-nums
                              ${
                                ez
                                  ? "bg-accent-primary text-white"
                                  : "bg-surface-primary text-text-secondary"
                              }`}
                >
                  {szam}
                </span>
                <Ikon
                  className={`size-4 shrink-0 ${
                    ez ? "text-accent-primary" : "text-text-tertiary"
                  }`}
                  aria-hidden
                />
                <span
                  className={`text-body-sm font-medium ${
                    ez ? "text-accent-primary" : "text-text-secondary"
                  }`}
                >
                  {cimke}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
