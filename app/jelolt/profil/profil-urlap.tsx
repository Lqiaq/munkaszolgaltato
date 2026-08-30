"use client";

import { useActionState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea, Checkbox } from "@/components/ui/field";
import { Card } from "@/components/ui/surfaces";
import { profilMentes } from "./actions";
import { SzakmaValaszto } from "./szakma-valaszto";
import { MEGYEK, SZAKMAK } from "@/lib/torzsadat";
import type { JeloltProfil } from "@/lib/schema";

export function ProfilUrlap({ profil }: { profil: JeloltProfil }) {
  const [allapot, akcio, folyamatban] = useActionState(profilMentes, undefined);
  const kezdoErdeklodes =
    profil.erdeklodesiSzakmak?.split(",").map((s) => s.trim()).filter(Boolean) ??
    [];

  return (
    <form action={akcio} className="flex flex-col gap-6">
      {/* 1. Rólad — tények */}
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
        </div>
      </Card>

      {/* 2. Mit keresel — a jelölti oldali szűrő */}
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

      {/* 3. Feltételek — mindkét irányban ez szűr */}
      <Card>
        <div className="flex flex-col gap-1">
          <h2 className="text-h3 font-semibold">Mik a feltételeid?</h2>
          <p className="text-body-sm text-text-secondary">
            Ez kétfelé dolgozik: eszerint ajánlunk neked munkát, és eszerint
            találnak rád a munkáltatók. Amit nem vállalsz, azzal nem is
            zaklatunk.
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
            hint="Ennél kevesebbért nem ajánlunk neked munkát, és a munkáltatók sem találnak rád."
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

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" loading={folyamatban}>
          Mentés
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
        {allapot?.hiba && (
          <p role="alert" className="text-body-sm text-status-error">
            {allapot.hiba}
          </p>
        )}
      </div>
    </form>
  );
}
