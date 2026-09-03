import type { Metadata } from "next";
import { AlertTriangle, Database, Globe, Clock, UserCheck, ShieldCheck } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { Badge, Card } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";

export const metadata: Metadata = {
  title: "Adatkezelés — Munkaerőpiac",
  description: "Milyen adatokat kezelünk, meddig, és mihez van jogod.",
};

/**
 * Adatkezelési tájékoztató — VÁZ.
 *
 * ⚠️ Ez NEM a végleges jogi dokumentum. Azt ügyvéd készíti, a technikai
 * leírás alapján (lásd az Obsidian „Jog és megfelelés" jegyzetét). Ez az oldal
 * addig is létezik, mert:
 *  - a GYIK és a főoldal állít dolgokat az adatkezelésről, ezeknek kell egy hely,
 *  - a jogásznak is ebből lesz könnyebb dolgozni,
 *  - és mert őszintébb kiírni, hogy készül, mint elhallgatni.
 */

const ADATKOROK = [
  { cim: "Amit te adsz meg", elemek: ["Neved, e-mail-címed, telefonszámod", "Szakmád, tapasztalatod, képesítéseid, jogosítványaid", "Megye és település (pontos címet nem kérünk)", "Bérigény, vállalt bejárás, szállás- és műszakvállalás", "Bemutatkozás, ha írsz"] },
  { cim: "Amit a rendszer állít elő", elemek: ["Profil-teljességi mutató", "Illeszkedési pontszámok a keresésekhez", "Naplóbejegyzések arról, mikor és mit módosítottál"] },
  { cim: "Amit NEM kérünk", elemek: ["Pontos lakcím", "Személyi szám, TAJ-szám, adóazonosító", "Egészségi állapot", "Erkölcsi bizonyítvány", "Fénykép"] },
];

const JOGOK = [
  { icon: UserCheck, cim: "Hozzáférés", leiras: "Bármikor megnézheted, milyen adataid vannak nálunk." },
  { icon: Database, cim: "Helyesbítés és export", leiras: "Javíthatod, és letöltheted az adataidat." },
  { icon: ShieldCheck, cim: "Törlés", leiras: "Egy kattintással törölheted a fiókod és vele az adataidat." },
];

export default function AdatkezelesOldal() {
  return (
    <>
      <PublicHeader />
      <OldalFej
        cimke="Átláthatóság"
        cim="Adatkezelés"
        leiras="Itt írjuk le, milyen adatokat kezelünk, miért, meddig, és mihez van jogod."
      />

      <main className="lap-racs mx-auto flex w-full max-w-[820px] flex-col gap-10 px-4 py-12 md:px-6 md:py-16">

        <Card>
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-status-warning" aria-hidden />
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-h3 font-semibold">Ez az oldal még készül</h2>
                <Badge variant="warning">Nem végleges</Badge>
              </div>
              <p className="max-w-[68ch] text-body-sm text-text-secondary">
                A Munkaerőpiac fejlesztés alatt áll. A végleges adatkezelési
                tájékoztató még nincs és <strong>az éles indulás előtt</strong> kerül ide.
                Addig a rendszerben <strong>ne vigyél fel valódi személyes adatot</strong> — a
                jelenlegi profilok tesztadatok.
              </p>
              <p className="max-w-[68ch] text-body-sm text-text-tertiary">
                Az alábbiak a tervezett működést írják le. Jogilag kötelező erővel
                a végleges dokumentum bír majd.
              </p>
            </div>
          </div>
        </Card>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">Milyen adatokat kezelünk</h2>
          <div className="flex flex-col gap-4">
            {ADATKOROK.map(({ cim, elemek }) => (
              <Card key={cim}>
                <h3 className="text-h3 font-semibold">{cim}</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {elemek.map((e) => (
                    <li key={e} className="flex items-start gap-3 text-body-sm text-text-secondary">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-pill bg-border-strong" />
                      {e}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">Ki látja</h2>
          <Card>
            <ul className="flex flex-col gap-3 text-body-sm text-text-secondary">
              <li><strong className="text-text-primary">A munkáltató</strong> a szakmádat, tapasztalatodat és feltételeidet látja — a nevedet és az elérhetőségedet <strong className="text-text-primary">nem</strong>, amíg el nem fogadsz egy ajánlatot.</li>
              <li><strong className="text-text-primary">Rajtad kívül senki</strong> nem módosíthatja a profilodat.</li>
              <li>A profilod <strong className="text-text-primary">bármikor láthatatlanná tehető</strong> — ilyenkor egyetlen keresésben sem jelensz meg.</li>
            </ul>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">
            <Globe className="mr-2 inline size-5 text-accent-primary" aria-hidden />
            Adattovábbítás
          </h2>
          <Card>
            <p className="max-w-[68ch] text-body-sm text-text-secondary">
              A profilépítéshez és a párosításhoz mesterséges intelligenciát
              tervezünk használni. Ide <strong className="text-text-primary">nem küldjük el</strong> a
              nevedet, e-mail-címedet, telefonszámodat és pontos lakcímedet —
              kizárólag a szakmai tartalmat, ami alapján a párosítás történik.
            </p>
            <p className="mt-3 max-w-[68ch] text-body-sm text-text-secondary">
              Ahol lehet, EU-n belüli feldolgozást választunk. Ingyenes
              AI-szolgáltatást nem használunk, mert azoknál a beküldött adat
              felhasználható lenne modelltanításra.
            </p>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">
            <Clock className="mr-2 inline size-5 text-accent-primary" aria-hidden />
            Meddig őrizzük
          </h2>
          <Card>
            <p className="max-w-[68ch] text-body-sm text-text-secondary">
              A profilod addig marad, amíg te szeretnéd. Ha sokáig nem lépsz be,
              rákérdezünk, hogy aktuális-e még — és ha nem válaszolsz, töröljük.
              A pontos időtartamot a végleges tájékoztató rögzíti.
            </p>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">Mihez van jogod</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {JOGOK.map(({ icon: Icon, cim, leiras }) => (
              <Card key={cim}>
                <Icon className="size-5 text-accent-primary" aria-hidden />
                <h3 className="mt-4 text-h3 font-semibold">{cim}</h3>
                <p className="mt-2 text-body-sm text-text-secondary">{leiras}</p>
              </Card>
            ))}
          </div>
          <p className="text-body-sm text-text-secondary">
            Kérdésed van? Írj az ügyfélszolgálatnak — igyekszünk érthetően válaszolni.
          </p>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
