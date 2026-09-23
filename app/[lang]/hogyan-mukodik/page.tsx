import type { Metadata } from "next";
import {
  BellRing,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  ListOrdered,
  MoveRight,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserRoundPen,
} from "lucide-react";
import Link from "@/components/hivatkozas";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/hogyan-mukodik", {
    cim: t.hogyanMukodik.meta.cim,
    leiras: t.hogyanMukodik.meta.leiras,
  });
}

/** Az ikonok a szótár lépéseinek sorrendjét követik. */
const JELOLT_IKONOK = [UserRoundPen, Clock, BellRing];
const MUNKALTATO_IKONOK = [SlidersHorizontal, Eye, ListOrdered];
const VALLALAS_IKONOK = [ShieldCheck, EyeOff, Trash2];

/**
 * Hogyan működik.
 *
 * Ez az oldal magyarázza el a modellt — tehát itt a legfontosabb, hogy
 * **csak azt ígérje, ami igaz** (DESIGN.md 8.). Ami még nincs kész (a
 * fióktörlés gombja, a csomagos elérhetőség-feloldás), ott „Hamarosan" áll.
 *
 * A két közönség ugyanúgy válik el, mint a nyitóoldalon: a jelölt útja
 * világos kártyákon, a munkáltatóé a mélykék sávban.
 */
export default async function HogyanMukodikOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const h = t.hogyanMukodik;
  const hamarosan = t.kozos.gombok.hamarosan;

  return (
    <>
      <PublicHeader />
      <OldalFej cimke={h.fej.cimke} cim={h.fej.cim} leiras={h.fej.leiras} />

      <main className="lap-racs flex flex-col">
        {/* ---------- Jelöltnek: három lépés ---------- */}
        <div className="sav sav-halvany">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
            <p className="text-overline font-semibold uppercase tracking-wider text-accent-primary">
              {h.jelolt.felirat}
            </p>
            <ol className="flex flex-col gap-4">
              {h.jelolt.lepesek.map(({ cim, ido, reszletek }, i) => {
                const Ikon = JELOLT_IKONOK[i] ?? Clock;
                return (
                  <li key={cim}>
                    <Card className="flex flex-col gap-4 md:flex-row md:gap-8">
                      <div className="flex shrink-0 items-start gap-4 md:w-64">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill bg-accent-soft text-body-sm font-semibold tabular-nums text-accent-primary">
                          {i + 1}
                        </span>
                        <div className="flex flex-col gap-1">
                          <h2 className="text-h3 font-semibold">{cim}</h2>
                          <p className="inline-flex items-center gap-1.5 text-caption text-text-tertiary">
                            <Ikon className="size-3.5" aria-hidden />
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
                );
              })}
            </ol>
          </section>
        </div>

        {/* ---------- Munkáltatónak: mélykék sáv ---------- */}
        <section className="melykek-lablec">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-4 py-14 md:px-6 md:py-16">
            <div className="flex flex-col gap-3">
              <p className="text-overline font-semibold uppercase tracking-wider text-accent-turquoise">
                {h.munkaltato.felirat}
              </p>
              <h2 className="text-balance text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-tight text-white">
                {h.munkaltato.cim}
              </h2>
            </div>

            <ol className="grid gap-6 md:grid-cols-3">
              {h.munkaltato.lepesek.map(({ cim, leiras, hamarosan: keszul }, i) => {
                const Ikon = MUNKALTATO_IKONOK[i] ?? ListOrdered;
                return (
                  <li key={cim} className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-h2 font-semibold tabular-nums text-accent-turquoise">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Ikon className="size-5 text-white/60" aria-hidden />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-h3 font-semibold text-white">{cim}</h3>
                      {keszul && (
                        <span className="rounded-md bg-white/10 px-2 py-0.5 text-caption font-medium text-white/80">
                          {hamarosan}
                        </span>
                      )}
                    </div>
                    <p className="text-body-sm text-white/70">{leiras}</p>
                  </li>
                );
              })}
            </ol>

            <div>
              <ButtonLink
                href="/regisztracio?szerep=munkaltato"
                size="lg"
                pill
                className="!bg-white !text-accent-deep hover:!bg-white/90"
              >
                {h.munkaltato.gomb}
                <MoveRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* ---------- Amit vállalunk ---------- */}
        <div className="sav">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
            <h2 className="text-h2 font-semibold tracking-tight">{h.vallalasok.cim}</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {h.vallalasok.kartyak.map(({ cim, leiras, hamarosan: keszul }, i) => {
                const Ikon = VALLALAS_IKONOK[i] ?? ShieldCheck;
                return (
                  <Card key={cim}>
                    <div className="flex items-center justify-between gap-3">
                      <Ikon className="size-5 text-accent-primary" aria-hidden />
                      {keszul && <Badge variant="warning">{hamarosan}</Badge>}
                    </div>
                    <h3 className="mt-4 text-h3 font-semibold">{cim}</h3>
                    <p className="mt-2 text-body-sm text-text-secondary">{leiras}</p>
                  </Card>
                );
              })}
            </div>
          </section>
        </div>

        {/* ---------- Miért éri meg kitölteni ---------- */}
        <div className="sav sav-halvany">
          <section className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
            <h2 className="text-h2 font-semibold tracking-tight">{h.miertEriMeg.cim}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {h.miertEriMeg.kartyak.map(({ cim, leiras }) => (
                <Card key={cim}>
                  <h3 className="text-h3 font-semibold">{cim}</h3>
                  <p className="mt-2 text-body-sm text-text-secondary">{leiras}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* ---------- Záró felhívás ---------- */}
        <div className="sav">
          <section className="mx-auto my-12 flex max-w-[1180px] flex-col items-start gap-5 rounded-lg border border-border-default bg-surface-sunken p-8 md:my-16 md:p-10">
            <h2 className="max-w-[28ch] text-balance text-h2 font-semibold tracking-tight">
              {h.zaro.cim}
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/regisztracio?szerep=jelolt" size="lg" pill>
                {h.zaro.regisztralok}
                <MoveRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/munkalehetosegek" size="lg" variant="secondary" pill>
                {h.zaro.korulnezek}
              </ButtonLink>
            </div>
            <Link
              href="/ugyfelszolgalat"
              className="inline-flex min-h-11 items-center gap-2 text-caption text-text-tertiary underline-offset-4 hover:underline"
            >
              <HelpCircle className="size-4" aria-hidden />
              {h.zaro.kerdes}
            </Link>
          </section>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
