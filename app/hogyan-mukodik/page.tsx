import type { Metadata } from "next";
import {
  UserRoundPlus, Filter, ListOrdered, ShieldCheck, EyeOff, Trash2, MoveRight, HelpCircle,
} from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";

export const metadata: Metadata = {
  title: "Hogyan működik — Munkaerőpiac",
  description:
    "Böngéssz, szűrj, jelentkezz. A különbség a munkáltatói oldalon van: a jelentkezéseket rangsorolva kapja meg.",
};

const LEPESEK = [
  {
    icon: UserRoundPlus,
    cim: "Elkészíted a profilod",
    ido: "kb. 15 perc, egyszer",
    reszletek: [
      "Megadod, mit dolgozol és hány éve.",
      "Megadod, hol laksz, mennyit vagy hajlandó utazni, és vállalsz-e szállást vagy műszakot.",
      "Megadod, mennyiért vállalnád.",
      "Ennyi. Önéletrajzot nem kell írnod, és többé nem kell elővenned.",
    ],
  },
  {
    icon: Filter,
    cim: "Böngészel és jelentkezel",
    ido: "ahányszor akarod",
    reszletek: [
      "Szűrsz szakmára, megyére, bérre, műszakra, szállásra — ahogy bármelyik állásportálon.",
      "Jelentkezni egy kattintás: a profilod megy el, nem kell újra kitöltened semmit.",
      "Bárhova jelentkezhetsz, akkor is, ha a profilod nem passzol pontosan. A döntés a munkáltatóé, nem a rendszeré.",
      "A neved és az elérhetőséged ilyenkor még nem megy át.",
    ],
  },
  {
    icon: ListOrdered,
    cim: "A munkáltató sorba rendezve látja",
    ido: "itt a különbség",
    reszletek: [
      "Egy hirdetésre sokszor több száz jelentkezés érkezik. A legtöbb helyen ezeket sorban nézik át — és a végére elfogy a türelem.",
      "Itt a jelentkezések rangsorolva érkeznek: elöl az, akinek a szakmája, tapasztalata, bére és lakóhelye a legjobban illik.",
      "Minden sor mellett ott áll, miért került oda. A rendszer indokol, de nem utasít el senkit — mindenkit lát.",
      "Ezért éri meg kitöltened a profilod: nem attól függ, hogy jelentkezhetsz-e, hanem attól, hogy hol vagy a sorban.",
    ],
  },
];

const GARANCIAK = [
  {
    icon: ShieldCheck,
    cim: "Az elérhetőséged nem megy el azonnal",
    leiras:
      "Amikor jelentkezel, a munkáltató a szakmádat és a feltételeidet kapja meg. A nevedet, a képedet és a telefonszámodat csak akkor, ha megerősíted.",
  },
  {
    icon: EyeOff,
    cim: "Nem kell szerepelned a keresésekben",
    leiras:
      "A munkáltatók jelöltek között is kereshetnek. Ha ezt nem szeretnéd, egy kapcsolóval kilépsz belőle — jelentkezni onnantól is tudsz, ugyanúgy.",
  },
  {
    icon: Trash2,
    cim: "Bármikor törölheted",
    leiras:
      "Egy kattintás, és az adataid megszűnnek a rendszerben. Nem kell indokolnod, és nem kell e-mailt írnod érte.",
  },
];

export default function HogyanMukodikOldal() {
  return (
    <>
      <PublicHeader />
      <OldalFej
        cimke="A modell"
        cim="Hogyan működik"
        leiras="Böngészel, szűrsz, jelentkezel — mint bármelyik állásportálon. A különbség a másik oldalon van: a munkáltató a jelentkezéseket rangsorolva kapja meg, indoklással."
      />

      <main className="lap-racs flex flex-col">

        <div className="sav sav-halvany">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
          <ol className="flex flex-col gap-4">
            {LEPESEK.map(({ icon: Icon, cim, ido, reszletek }, i) => (
              <li key={cim}>
                <Card className="flex flex-col gap-4 md:flex-row md:gap-8">
                  <div className="flex shrink-0 items-start gap-4 md:w-64">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill bg-accent-soft text-body-sm font-semibold text-accent-primary tabular-nums">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-h3 font-semibold">{cim}</h2>
                      <p className="inline-flex items-center gap-1.5 text-caption text-text-tertiary">
                        <Icon className="size-3.5" aria-hidden />
                        {ido}
                      </p>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {reszletek.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-body-sm text-text-secondary">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-pill bg-border-strong" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            ))}
          </ol>
          </section>
        </div>

        <div className="sav">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
          <h2 className="text-h2 font-semibold tracking-tight">Amit garantálunk</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {GARANCIAK.map(({ icon: Icon, cim, leiras }) => (
              <Card key={cim}>
                <Icon className="size-5 text-accent-primary" aria-hidden />
                <h3 className="mt-4 text-h3 font-semibold">{cim}</h3>
                <p className="mt-2 text-body-sm text-text-secondary">{leiras}</p>
              </Card>
            ))}
          </div>
          </section>
        </div>

        <div className="sav sav-halvany">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
          <h2 className="text-h2 font-semibold tracking-tight">Miért éri meg kitölteni a profilt</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <h3 className="text-h3 font-semibold">Nem kell önéletrajzot írnod</h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                Egyszer kitöltöd, és onnantól minden jelentkezés egy kattintás. Nem kell fájlt keresgélni, feltölteni, frissítgetni — a profilod megy el, mindig ugyanabban a formában.
              </p>
            </Card>
            <Card>
              <h3 className="text-h3 font-semibold">Nem kockáztatsz semmit</h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                A mostani munkáltatód nem látja a profilod, és nem tudja meg, hogy regisztráltál. Csak oda jelentkezel, ahova te akarsz.
              </p>
            </Card>
          </div>
          </section>
        </div>

        <div className="sav">
          <section className="mx-auto my-12 flex max-w-[1180px] flex-col items-start gap-5 rounded-lg border border-border-default bg-surface-sunken p-8 md:my-16 md:p-10">
          <h2 className="max-w-[28ch] text-h2 font-semibold tracking-tight">
            Egyszer kitöltöd — és onnantól egy kattintás a jelentkezés.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/regisztracio?szerep=jelolt" size="lg" pill>
              Profilt készítek
              <MoveRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/munkalehetosegek" size="lg" variant="secondary" pill>
              Előbb körülnézek
            </ButtonLink>
          </div>
          <p className="inline-flex items-center gap-2 text-caption text-text-tertiary">
            <HelpCircle className="size-4" aria-hidden />
            Kérdésed van? Írj az ügyfélszolgálatnak.
          </p>
          </section>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
