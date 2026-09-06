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
import { TELEFON_SUGO } from "@/lib/telefon";
import { FenykepMezo } from "./fenykep-mezo";
import type { JeloltProfil, User } from "@/lib/schema";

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
}: {
  profil: JeloltProfil;
  felhasznalo: User;
}) {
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
      <LepesSav aktiv={lepes} onValt={lepesre} />

      {/* ---------- 1. lépés: szakmai adatok ---------- */}
      <div hidden={lepes !== 1} className="flex flex-col gap-6">
        <Card>
          <h2 className="text-h3 font-semibold">Mit dolgozol most?</h2>
          <p className="mt-1 text-body-sm text-text-secondary">
            Ez a jelenlegi szakmád. Nem baj, ha másfelé szeretnél menni — azt a
            következő részben adod meg.
          </p>
          <div className="mt-5 flex flex-col gap-5">
            <Field id="szakma" label="Szakma">
              <Select id="szakma" name="szakma" defaultValue={profil.szakma ?? ""}>
                <option value="">Válassz szakmát…</option>
                {SZAKMAK.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              id="tapasztalatEv"
              label="Hány éve csinálod?"
              hint="Elég a nagyjábóli szám."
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
              label="Jogosítványok, gépkezelői engedélyek"
              hint="Például: B kategória, targoncavezetői engedély, hegesztő vizsga."
            >
              <Input
                id="jogositvanyok"
                name="jogositvanyok"
                defaultValue={profil.jogositvanyok ?? ""}
              />
            </Field>

            <Field id="vegzettseg" label="Legmagasabb végzettség">
              <Select
                id="vegzettseg"
                name="vegzettseg"
                defaultValue={profil.vegzettseg ?? ""}
              >
                <option value="">Nem adom meg</option>
                {VEGZETTSEGEK.map((v) => (
                  <option key={v} value={v}>
                    {v}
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
              <h2 className="text-h3 font-semibold">Milyen nyelveket beszélsz?</h2>
              <p className="mt-1 max-w-[62ch] text-body-sm text-text-secondary">
                Válaszd ki a nyelvet, aztán jelöld be, milyen szinten beszéled.
                Külföldi munkánál sokszor ez az első kérdés.
              </p>
            </div>
          </div>
          <div className="mt-5">
            <NyelvValaszto kezdo={kezdoNyelvek} />
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-1">
            <h2 className="text-h3 font-semibold">Milyen munka érdekel?</h2>
            <p className="text-body-sm text-text-secondary">
              Ezek alapján ajánlunk neked munkákat. Többet is választhatsz, és
              nem kell, hogy egyezzen a mostani szakmáddal.
            </p>
          </div>
          <div className="mt-5">
            <SzakmaValaszto kezdo={kezdoErdeklodes} />
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-1">
            <h2 className="text-h3 font-semibold">Mik a feltételeid?</h2>
            <p className="text-body-sm text-text-secondary">
              Ebből lesz a sorrend a munkáltatónál, és ebből ajánlunk neked
              munkát. Jelentkezni ettől függetlenül bárhova tudsz.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="megye" label="Megye">
                <Select id="megye" name="megye" defaultValue={profil.megye ?? ""}>
                  <option value="">Válassz megyét…</option>
                  {MEGYEK.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field id="telepules" label="Település">
                <Input
                  id="telepules"
                  name="telepules"
                  defaultValue={profil.telepules ?? ""}
                />
              </Field>
            </div>

            <Field
              id="berigenyMin"
              label="Mennyi a legkevesebb, amiért elmennél? (Ft / hó, nettó)"
              hint="Ennél kevesebbért nem ajánlunk neked munkát. Jelentkezni azért ide is tudsz, ha akarsz."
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
              label="Hány kilométert vállalsz oda-vissza naponta?"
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
              label="Mikortól tudnál kezdeni?"
              hint="Hagyd üresen, ha azonnal."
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
                label="Érdekel a szállásos munka"
                hint="Ha van munkásszálló, távolabbi helyeket is ajánlunk."
                defaultChecked={profil.vallalSzallast ?? false}
              />
              <Checkbox
                id="vallalMuszakot"
                name="vallalMuszakot"
                label="Vállalok több műszakot"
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
              <h2 className="text-h3 font-semibold">Mit érdemes tudni rólad?</h2>
              <p className="mt-1 text-body-sm text-text-secondary">
                Írd le a saját szavaiddal. Nem kell szépen fogalmazni — hamarosan
                segítünk kérdésekkel, hogy ez könnyebb legyen.
              </p>
            </div>
          </div>
          <div className="mt-5">
            <Field id="bemutatkozas" label="Rövid bemutatkozás">
              <Textarea
                id="bemutatkozas"
                name="bemutatkozas"
                placeholder="Például: 8 éve dolgozom raktárban, targoncáznom is van engedélyem…"
                defaultValue={profil.bemutatkozas ?? ""}
              />
            </Field>
          </div>
        </Card>

        <div>
          <Button type="button" size="lg" onClick={() => lepesre(2)}>
            Tovább a személyes adatokhoz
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
              <h2 className="text-h3 font-semibold">Személyes adatok</h2>
              <p className="mt-1 max-w-[62ch] text-body-sm text-text-secondary">
                <strong className="text-text-primary">
                  Ezt a munkáltatók nem látják.
                </strong>{" "}
                Amikor jelentkezel valahova, a munkáltató a szakmádat és a
                feltételeidet kapja meg. A neved, a képed és az elérhetőséged
                csak akkor, ha megerősíted.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-5">
            <FenykepMezo kezdo={profil.fenykep} />

            <Field
              id="nev"
              label="Név"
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
              label="E-mail-cím"
              required
              hint="Ezzel lépsz be, és ide küldjük az értesítéseket."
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
              label="Születési dátum"
              hint="A munkaviszonyhoz kell, és van munka, ami korhoz kötött. A rangsorolásba nem számít bele."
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
              label="Telefonszám"
              hint={`A legtöbb munkáltató telefonon keresne. ${TELEFON_SUGO}`}
              error={allapot?.hibasMezo === "telefon" ? allapot.hiba : undefined}
            >
              <Input
                id="telefon"
                name="telefon"
                type="tel"
                autoComplete="tel"
                placeholder="+36 30 123 4567"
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
            Vissza
          </Button>
          <Button type="submit" size="lg" loading={folyamatban}>
            Profil mentése
          </Button>
          {allapot?.ok && (
            <p
              role="status"
              className="inline-flex items-center gap-2 text-body-sm text-status-success"
            >
              <CheckCircle2 className="size-4" aria-hidden />
              Elmentve.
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
}: {
  aktiv: Lepes;
  onValt: (lepes: Lepes) => void;
}) {
  const lepesek = [
    { szam: 1 as const, cimke: "Szakmai adatok", ikon: Briefcase },
    { szam: 2 as const, cimke: "Személyes adatok", ikon: UserRound },
  ];

  return (
    <nav aria-label="A profil kitöltésének lépései">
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
