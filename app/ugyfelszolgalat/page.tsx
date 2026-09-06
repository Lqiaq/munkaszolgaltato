import type { Metadata } from "next";
import { Mail, Clock, LifeBuoy, MessageSquare } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { Card, Badge } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";
import { Lenyilo } from "@/components/ui/lenyilo";

export const metadata: Metadata = {
  title: "Ügyfélszolgálat — Munkaerőpiac",
  description:
    "Segítségre van szükséged? Írj nekünk. A telefonos ügyfélszolgálat hamarosan indul.",
};

const GYIK = [
  {
    kerdes: "Kerül valamibe a regisztráció?",
    valasz:
      "Az álláskeresőknek nem. A profil elkészítése, a jelentkezés és a fiók törlése is ingyenes marad.",
  },
  {
    kerdes: "Ki látja az adataimat?",
    valasz:
      "Amikor jelentkezel, a munkáltató a szakmádat, a tapasztalatodat és a feltételeidet kapja meg. A neved, a képed és az elérhetőséged csak akkor, ha te megerősíted.",
  },
  {
    kerdes: "Bárhova jelentkezhetek?",
    valasz:
      "Igen. A profilod nem korlátoz: bármelyik munkára jelentkezhetsz, akkor is, ha nem passzol pontosan. A rendszer sorba rendezi a jelentkezéseket a munkáltatónál, de nem zár ki senkit.",
  },
  {
    kerdes: "Törölhetem a profilomat?",
    valasz:
      "Bármikor, egy kattintással. A törléssel az adataid is megszűnnek a rendszerben.",
  },
];

export default function UgyfelszolgalatOldal() {
  return (
    <>
      <PublicHeader />

      <OldalFej
        cimke="Segítség"
        cim="Ügyfélszolgálat"
        leiras="Ha elakadtál vagy kérdésed van, itt segítünk. Igyekszünk emberi nyelven válaszolni, nem sablonszöveggel."
      />

      <main className="lap-racs flex flex-col">

        <div className="sav">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-10 px-4 py-12 md:px-6 md:py-16">

        {/* Állapot — őszintén megmondjuk, mi működik és mi nem */}
        <Card>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <LifeBuoy className="size-5 text-accent-primary" aria-hidden />
              <h2 className="text-h3 font-semibold">Most éppen épül</h2>
              <Badge variant="warning">Hamarosan</Badge>
            </div>
            <p className="max-w-[68ch] text-body text-text-secondary">
              A Munkaerőpiac fejlesztés alatt áll <strong>hamarosan indul</strong> — addig e-mailben
              tudsz elérni minket, és igyekszünk pár napon belül válaszolni.
            </p>
            <p className="max-w-[68ch] text-body-sm text-text-tertiary">
              Köszönjük a türelmet. Inkább mondjuk meg őszintén, hogy mi nincs
              még kész, mint hogy olyat ígérjünk, amit nem tudunk tartani.
            </p>
          </div>
        </Card>

        {/* Elérhetőségek */}
          </div>
        </div>

        <div className="sav sav-halvany">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-12 md:px-6 md:py-16">
          <h2 className="text-h2 font-semibold tracking-tight">
            Így érsz el minket
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <Mail className="size-5 text-accent-primary" aria-hidden />
              <h3 className="mt-4 text-h3 font-semibold">E-mail</h3>
              <p className="mt-2 text-body-sm text-text-secondary">
                Ez működik most. Írd meg, mi a gond, és ha tudsz, azt is, hogy
                melyik oldalon akadtál el.
              </p>
              <p className="mt-3 text-body-sm font-medium text-accent-primary">
                segitseg@munkaeropiac.hu
              </p>
            </Card>

            <Card>
              <MessageSquare className="size-5 text-text-tertiary" aria-hidden />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <h3 className="text-h3 font-semibold">Üzenetküldő</h3>
                <Badge>Hamarosan</Badge>
              </div>
              <p className="mt-2 text-body-sm text-text-secondary">
                Beépített csevegő, ahol belépés után egyből tudsz írni, és
                látjuk, melyik profilról van szó.
              </p>
            </Card>

            <Card>
              <Clock className="size-5 text-text-tertiary" aria-hidden />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <h3 className="text-h3 font-semibold">Telefon</h3>
                <Badge>Hamarosan</Badge>
              </div>
              <p className="mt-2 text-body-sm text-text-secondary">
                Munkanapokon lesz elérhető. A számot itt tesszük közzé, amint
                indul.
              </p>
            </Card>
          </div>
        </section>

        {/* Gyakori kérdések */}
        <section className="mx-auto flex w-full max-w-[1180px] flex-col gap-4
                            px-4 pb-12 md:px-6 md:pb-16">
          <h2 className="text-h2 font-semibold tracking-tight">
            Gyakori kérdések
          </h2>
          <div className="flex flex-col gap-3">
            {GYIK.map(({ kerdes, valasz }) => (
              <Lenyilo key={kerdes} kerdes={kerdes}>
                {valasz}
              </Lenyilo>
            ))}
          </div>
          </section>
        </div>
      </main>

      <PublicFooter />
    </>
  );
}
