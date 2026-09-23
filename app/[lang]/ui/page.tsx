"use client";

import { useState } from "react";
import { Inbox, MoveRight } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select, Textarea, Checkbox } from "@/components/ui/field";
import { FilterChip } from "@/components/ui/filter-chip";
import {
  Badge,
  Card,
  EmptyState,
  ProgressMeter,
  SectionTitle,
} from "@/components/ui/surfaces";

/**
 * Primitív-bemutató.
 *
 * A DESIGN.md 5. szakaszában definiált minden komponens minden állapota itt
 * gyakorolható, mobil/tablet/asztali szélességen. Ez a felület nem része a
 * terméknek — fejlesztői eszköz, ami a vizuális ellenőrzést teszi lehetővé.
 */
export default function UiBemutato() {
  const [chipek, setChipek] = useState<Record<string, boolean>>({
    szallas: true,
    muszak: false,
  });
  const [merteke, setMerteke] = useState(45);

  return (
    <main className="mx-auto flex max-w-[1180px] flex-col gap-12 px-4 py-12 md:px-6">
      <SectionTitle
        cim="Primitívek"
        leiras="A DESIGN.md 5. szakaszának komponensei, minden állapotban. Fejlesztői felület — nem része a terméknek."
      />

      <Szekcio cim="Button">
        <Sor cim="Variánsok">
          <Button>Elsődleges</Button>
          <Button variant="secondary">Másodlagos</Button>
          <Button variant="ghost">Szellem</Button>
          <Button variant="danger">Törlés</Button>
        </Sor>
        <Sor cim="Méretek (sm 40 · md 48 · lg 56 px)">
          <Button size="sm">Kicsi</Button>
          <Button size="md">Közepes</Button>
          <Button size="lg">Nagy</Button>
        </Sor>
        <Sor cim="Állapotok">
          <Button disabled>Letiltva</Button>
          <Button loading>Betöltés</Button>
          <Button pill>
            Pill alak
            <MoveRight className="size-4" aria-hidden />
          </Button>
          <ButtonLink href="/ui" variant="secondary">
            Link-gomb
          </ButtonLink>
        </Sor>
        <Sor cim="Teljes szélesség (mobil elsődleges)">
          <div className="w-full max-w-sm">
            <Button size="lg" fullWidth>
              Profil kitöltése
            </Button>
          </div>
        </Sor>
      </Szekcio>

      <Szekcio cim="Field">
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <Field id="d1" label="Alap" hint="Segédszöveg a mező alatt.">
            <Input id="d1" placeholder="Írj ide…" />
          </Field>
          <Field id="d2" label="Kötelező" required>
            <Input id="d2" defaultValue="Kitöltve" />
          </Field>
          <Field id="d3" label="Hibás" error="Add meg az e-mail-címed.">
            <Input id="d3" error defaultValue="nem-email" />
          </Field>
          <Field id="d4" label="Letiltva">
            <Input id="d4" disabled defaultValue="Nem szerkeszthető" />
          </Field>
          <Field id="d5" label="Legördülő">
            <Select id="d5" defaultValue="">
              <option value="">Válassz…</option>
              <option value="a">Targoncavezető</option>
              <option value="b">Hegesztő</option>
            </Select>
          </Field>
          <Field id="d6" label="Hosszú szöveg">
            <Textarea id="d6" placeholder="Írd le a saját szavaiddal…" />
          </Field>
        </div>
        <div className="mt-5 flex max-w-md flex-col gap-3">
          <Checkbox
            id="d7"
            label="Vállalok szállásos munkát"
            hint="Nagy érintőfelület: a teljes sor kattintható."
            defaultChecked
          />
          <Checkbox id="d8" label="Vállalok több műszakot" />
        </div>
      </Szekcio>

      <Szekcio cim="FilterChip">
        <Sor cim="Be- és kikapcsolt állapot">
          {(["szallas", "muszak"] as const).map((k) => (
            <FilterChip
              key={k}
              cimke={k === "szallas" ? "Vállal szállást" : "Vállal műszakot"}
              aktiv={chipek[k]}
              onToggle={() => setChipek((v) => ({ ...v, [k]: !v[k] }))}
            />
          ))}
        </Sor>
      </Szekcio>

      <Szekcio cim="Badge">
        <Sor cim="Variánsok">
          <Badge>Semleges</Badge>
          <Badge variant="accent">8 év tapasztalat</Badge>
          <Badge variant="success">Elfogadva</Badge>
          <Badge variant="warning">Hiányos profil</Badge>
          <Badge variant="error">Elutasítva</Badge>
        </Sor>
      </Szekcio>

      <Szekcio cim="ProgressMeter — a signature elem">
        <div className="max-w-md">
          <ProgressMeter ertek={merteke} cimke="Profil teljessége" />
          <div className="mt-4 flex gap-2">
            {[0, 25, 45, 80, 100].map((v) => (
              <Button key={v} size="sm" variant="secondary" onClick={() => setMerteke(v)}>
                {v}%
              </Button>
            ))}
          </div>
        </div>
      </Szekcio>

      <Szekcio cim="Card">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="text-h3 font-semibold">Statikus kártya</h3>
            <p className="mt-2 text-body-sm text-text-secondary">
              Hajszálkeret és tonális eltolás — árnyék nélkül.
            </p>
          </Card>
          <Card interactive>
            <h3 className="text-h3 font-semibold">Interaktív kártya</h3>
            <p className="mt-2 text-body-sm text-text-secondary">
              Hoverre a keret erősödik. Vidd rá az egeret.
            </p>
          </Card>
        </div>
      </Szekcio>

      <Szekcio cim="EmptyState">
        <EmptyState
          icon={Inbox}
          cim="Még nem érkezett ajánlat"
          leiras="Minden lista-nézetnek kötelező üres állapota van, magyarázattal és lehetőleg kivezető úttal."
        >
          <Button variant="secondary">Profil kitöltése</Button>
        </EmptyState>
      </Szekcio>

      <Szekcio cim="Színtokenek">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["surface-secondary", "bg-surface-secondary"],
            ["surface-sunken", "bg-surface-sunken"],
            ["accent-primary", "bg-accent-primary"],
            ["accent-soft", "bg-accent-soft"],
            ["status-success", "bg-status-success"],
            ["status-warning", "bg-status-warning"],
            ["status-error", "bg-status-error"],
            ["border-default", "bg-border-default"],
          ].map(([nev, osztaly]) => (
            <div key={nev} className="flex flex-col gap-2">
              <div
                className={`h-16 rounded-md border border-border-default ${osztaly}`}
              />
              <code className="text-caption text-text-secondary">{nev}</code>
            </div>
          ))}
        </div>
      </Szekcio>
    </main>
  );
}

function Szekcio({ cim, children }: { cim: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5 border-t border-border-subtle pt-8">
      <h2 className="text-h2 font-semibold tracking-tight">{cim}</h2>
      {children}
    </section>
  );
}

function Sor({ cim, children }: { cim: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-overline font-semibold uppercase tracking-wider text-text-tertiary">
        {cim}
      </p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}
