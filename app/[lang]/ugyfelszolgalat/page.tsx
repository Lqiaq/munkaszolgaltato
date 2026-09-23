import type { Metadata } from "next";
import { headers } from "next/headers";
import { Mail, Clock, LifeBuoy, MessageSquare } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { Card, Badge } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";
import { Lenyilo } from "@/components/ui/lenyilo";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { jsonLd, oldalMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/ugyfelszolgalat", {
    cim: t.ugyfelszolgalat.meta.cim,
    leiras: t.ugyfelszolgalat.meta.leiras,
  });
}

/**
 * Az ügyfélszolgálat e-mail-címe.
 *
 * **Környezeti változóból jön, nem a kódból.** A domain még nincs eldöntve, és
 * egy nem létező címet kiírni rosszabb, mint semmit: a látogató ír rá, és
 * soha nem kap választ. Ha a változó nincs beállítva, a kártya becsületesen
 * „Hamarosan"-t mond. Élesítéskor: `NEXT_PUBLIC_TAMOGATAS_EMAIL`.
 */
const TAMOGATAS_EMAIL = process.env.NEXT_PUBLIC_TAMOGATAS_EMAIL?.trim() || null;

export default async function UgyfelszolgalatOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const u = t.ugyfelszolgalat;
  const hamarosan = t.kozos.gombok.hamarosan;
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  /**
   * GYIK a keresőnek (`FAQPage`). A Google ebből a találati listában
   * kinyitható kérdéseket tud mutatni. Csak valódi, az oldalon is látható
   * kérdés-válasz párok kerülhetnek bele — ezek pontosan azok.
   */
  const gyikAdat = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: nyelv,
    mainEntity: u.gyik.kerdesek.map(({ kerdes, valasz }) => ({
      "@type": "Question",
      name: kerdes,
      acceptedAnswer: { "@type": "Answer", text: valasz },
    })),
  };

  return (
    <>
      <PublicHeader />

      <OldalFej cimke={u.fej.cimke} cim={u.fej.cim} leiras={u.fej.leiras} />

      <main className="lap-racs flex flex-col">
        <div className="sav">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-10 px-4 py-12 md:px-6 md:py-16">
            {/* Állapot — őszintén megmondjuk, mi működik és mi nem */}
            <Card>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <LifeBuoy className="size-5 text-accent-primary" aria-hidden />
                  <h2 className="text-h3 font-semibold">{u.allapot.cim}</h2>
                  <Badge variant="warning">{hamarosan}</Badge>
                </div>
                <p className="max-w-[68ch] text-body text-text-secondary">{u.allapot.leiras}</p>
                <p className="max-w-[68ch] text-body-sm text-text-tertiary">{u.allapot.oszinten}</p>
              </div>
            </Card>
          </div>
        </div>

        <div className="sav sav-halvany">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-12 md:px-6 md:py-16">
            <h2 className="text-h2 font-semibold tracking-tight">{u.csatornak.cim}</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <Mail
                  className={`size-5 ${TAMOGATAS_EMAIL ? "text-accent-primary" : "text-text-tertiary"}`}
                  aria-hidden
                />
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <h3 className="text-h3 font-semibold">{u.csatornak.email.cim}</h3>
                  {!TAMOGATAS_EMAIL && <Badge>{hamarosan}</Badge>}
                </div>
                <p className="mt-2 text-body-sm text-text-secondary">{u.csatornak.email.leiras}</p>
                {TAMOGATAS_EMAIL ? (
                  <a
                    href={`mailto:${TAMOGATAS_EMAIL}`}
                    className="mt-3 inline-flex min-h-11 items-center text-body-sm font-medium text-accent-primary underline-offset-4 hover:underline"
                  >
                    {TAMOGATAS_EMAIL}
                  </a>
                ) : (
                  <p className="mt-3 text-body-sm text-text-tertiary">{u.csatornak.email.nincsCim}</p>
                )}
              </Card>

              <Card>
                <MessageSquare className="size-5 text-text-tertiary" aria-hidden />
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <h3 className="text-h3 font-semibold">{u.csatornak.uzenet.cim}</h3>
                  <Badge>{hamarosan}</Badge>
                </div>
                <p className="mt-2 text-body-sm text-text-secondary">{u.csatornak.uzenet.leiras}</p>
              </Card>

              <Card>
                <Clock className="size-5 text-text-tertiary" aria-hidden />
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <h3 className="text-h3 font-semibold">{u.csatornak.telefon.cim}</h3>
                  <Badge>{hamarosan}</Badge>
                </div>
                <p className="mt-2 text-body-sm text-text-secondary">{u.csatornak.telefon.leiras}</p>
              </Card>
            </div>
          </section>

          {/* Gyakori kérdések */}
          <section className="mx-auto flex w-full max-w-[1180px] flex-col gap-4 px-4 pb-12 md:px-6 md:pb-16">
            <h2 className="text-h2 font-semibold tracking-tight">{u.gyik.cim}</h2>
            <div className="flex flex-col gap-3">
              {u.gyik.kerdesek.map(({ kerdes, valasz }) => (
                <Lenyilo key={kerdes} kerdes={kerdes}>
                  {valasz}
                </Lenyilo>
              ))}
            </div>
          </section>
        </div>
      </main>

      <PublicFooter />

      <script
        type="application/ld+json"
        nonce={nonce}
        // A böngésző biztonsági okból elrejti a nonce értékét a DOM-ban (üres
        // szöveget ad vissza), ezért a React eltérést látna. Ismert, ártalmatlan.
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: jsonLd(gyikAdat) }}
      />
    </>
  );
}
