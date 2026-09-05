import type { Metadata } from "next";
import {
  UserRoundPlus, Filter, Send, ShieldCheck, EyeOff, Trash2, MoveRight, HelpCircle,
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
    ido: "kb. 20 perc, egyszer",
    reszletek: [
      "Megadod, mit dolgozol és hány éve.",
      "Megadod, hol laksz, mennyit vagy hajlandó utazni, és vállalsz-e szállást vagy műszakot.",
      "Megadod, mennyiért vállalnád — ez fontos, mert csak olyan ajánlatot kapsz, ami eléri ezt.",
      "Ha elakadsz a megfogalmazásban, kérdésekkel segítünk.",
    ],
  },
  {
    icon: Filter,
    cim: "Mindkét irányban szűrünk",
    ido: "a te közreműködésed nélkül",
    reszletek: [
      "A te feltételeid alapján kiválogatjuk a hozzád illő munkákat, és megmutatjuk, miért ajánljuk őket.",
      "A munkáltató is beállítja a sajátjait: milyen embert keres, hova, mennyit tud fizetni.",
      "Az ő oldalán ez sok száz jelöltből szűkít le néhányra — így nem kell önéletrajzokat nézegetnie.",
      "A neved és az elérhetőséged ilyenkor még nem látszik.",
    ],
  },
  {
    icon: Send,
    cim: "Találkoztok félúton",
    ido: "amikor van miből",
    reszletek: [
      "A hozzád illő munkák megjelennek az Ajánlatok között — indoklással, hogy miért gondoljuk, hogy jó neked.",
      "A jelentkezésed nem vész el a kupacban: a munkáltató rangsorolva látja, indoklással.",
      "Szólunk a telefonodra, ha érkezett valami.",
      "Eldöntöd: érdekel vagy nem. Csak akkor kapja meg az elérhetőséged, ha te igent mondasz.",
    ],
  },
];

const GARANCIAK = [
  { icon: ShieldCheck, cim: "Az elérhetőséged rejtve marad", leiras: "A munkáltató a szakmádat és a feltételeidet látja. A nevedet és a telefonszámodat csak akkor, ha elfogadsz egy ajánlatot." },
  { icon: EyeOff, cim: "Bármikor láthatatlanná teheted magad", leiras: "Ha épp nem szeretnél ajánlatokat, egy kapcsolóval kikapcsolod. A profilod megmarad, csak nem talál rád senki." },
  { icon: Trash2, cim: "Bármikor törölheted", leiras: "Egy kattintás, és az adataid megszűnnek a rendszerben. Nem kell indokolnod, és nem kell e-mailt írnod érte." },
];

export default function HogyanMukodikOldal() {
  return (
    <>
      <PublicHeader />
      <OldalFej
        cimke="A modell"
        cim="Hogyan működik"
        leiras="A legtöbb állásportálon neked kell böngészned, pályáznod és várnod. Itt egyszer beállítod a feltételeidet, és onnantól kétfelől jönnek a lehetőségek."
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
          <h2 className="text-h2 font-semibold tracking-tight">Miért éri meg akkor is, ha most van munkád</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <h3 className="text-h3 font-semibold">Nem kell keresgélned</h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                Ha dolgozol, nincs időd naponta állást nézni. Beállítod egyszer, mi érdekel, és szólunk, ha jön ilyen — lehet, hogy pont a szomszéd utcában, jobb bérért.
              </p>
            </Card>
            <Card>
              <h3 className="text-h3 font-semibold">Nem kockáztatsz semmit</h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                A mostani munkáltatód nem látja a profilod, és nem tudja meg, hogy regisztráltál. Az ajánlatokat elutasíthatod, és attól még maradsz, ahol vagy.
              </p>
            </Card>
          </div>
          </section>
        </div>

        <div className="sav">
          <section className="mx-auto my-12 flex max-w-[1180px] flex-col items-start gap-5 rounded-lg border border-border-default bg-surface-sunken p-8 md:my-16 md:p-10">
          <h2 className="max-w-[28ch] text-h2 font-semibold tracking-tight">
            Húsz perc most — és utána téged keresnek meg.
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
