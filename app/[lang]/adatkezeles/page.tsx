import type { Metadata } from "next";
import { AlertTriangle, Database, Globe, Clock, UserCheck, ShieldCheck } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-header";
import { Badge, Card } from "@/components/ui/surfaces";
import { OldalFej } from "@/components/ui/oldal-fej";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";
import { oldalMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  return oldalMeta(nyelv, "/adatkezeles", {
    cim: t.jogi.meta.cim,
    leiras: t.jogi.meta.leiras,
  });
}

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

/** A jogok ikonjai — sorrendben a szótár `jogi.jogok.tetelek` tömbjéhez illesztve. */
const JOGOK_IKONOK = [UserCheck, Database, ShieldCheck];

export default async function AdatkezelesOldal({ params }: Props) {
  const nyelv = nyelvVagyAlap((await params).lang);
  const t = szotar(nyelv);
  const j = t.jogi;

  return (
    <>
      <PublicHeader />
      <OldalFej
        cimke={j.fej.cimke}
        cim={j.fej.cim}
        leiras={j.fej.leiras}
      />

      <main className="lap-racs mx-auto flex w-full max-w-[820px] flex-col gap-10 px-4 py-12 md:px-6 md:py-16">

        <Card>
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-status-warning" aria-hidden />
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-h3 font-semibold">{j.keszul.cim}</h2>
                <Badge variant="warning">{j.keszul.jelveny}</Badge>
              </div>
              <p className="max-w-[68ch] text-body-sm text-text-secondary">
                {j.keszul.leirasElotte} <strong>{j.keszul.leirasKiemelt1}</strong>{" "}
                {j.keszul.leirasKozepe} <strong>{j.keszul.leirasKiemelt2}</strong>{" "}
                {j.keszul.leirasVege}
              </p>
              <p className="max-w-[68ch] text-body-sm text-text-tertiary">
                {j.keszul.leirasMasodik}
              </p>
            </div>
          </div>
        </Card>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">{j.adatkorok.cim}</h2>
          <div className="flex flex-col gap-4">
            {j.adatkorok.csoportok.map(({ cim, elemek }) => (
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
          <h2 className="text-h2 font-semibold tracking-tight">{j.kilatja.cim}</h2>
          <Card>
            <ul className="flex flex-col gap-3 text-body-sm text-text-secondary">
              <li>
                <strong className="text-text-primary">{j.kilatja.sor1Kiemelt}</strong>{" "}
                {j.kilatja.sor1Kozepe}{" "}
                <strong className="text-text-primary">{j.kilatja.sor1Kiemelt2}</strong>
                {j.kilatja.sor1Vege}
              </li>
              <li>
                <strong className="text-text-primary">{j.kilatja.sor2Kiemelt}</strong>{" "}
                {j.kilatja.sor2Vege}
              </li>
              <li>
                {j.kilatja.sor3Elotte}{" "}
                <strong className="text-text-primary">{j.kilatja.sor3Kiemelt}</strong>{" "}
                {j.kilatja.sor3Vege}
              </li>
            </ul>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">
            <Globe className="mr-2 inline size-5 text-accent-primary" aria-hidden />
            {j.adattovabbitas.cim}
          </h2>
          <Card>
            <p className="max-w-[68ch] text-body-sm text-text-secondary">
              {j.adattovabbitas.bekezdes1Elotte}{" "}
              <strong className="text-text-primary">{j.adattovabbitas.bekezdes1Kiemelt}</strong>{" "}
              {j.adattovabbitas.bekezdes1Utana}
            </p>
            <p className="mt-3 max-w-[68ch] text-body-sm text-text-secondary">
              {j.adattovabbitas.bekezdes2}
            </p>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">
            <Clock className="mr-2 inline size-5 text-accent-primary" aria-hidden />
            {j.meddig.cim}
          </h2>
          <Card>
            <p className="max-w-[68ch] text-body-sm text-text-secondary">
              {j.meddig.leiras}
            </p>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold tracking-tight">{j.jogok.cim}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {j.jogok.tetelek.map(({ cim, leiras }, i) => {
              const Icon = JOGOK_IKONOK[i];
              return (
                <Card key={cim}>
                  <Icon className="size-5 text-accent-primary" aria-hidden />
                  <h3 className="mt-4 text-h3 font-semibold">{cim}</h3>
                  <p className="mt-2 text-body-sm text-text-secondary">{leiras}</p>
                </Card>
              );
            })}
          </div>
          <p className="text-body-sm text-text-secondary">
            {j.jogok.zaro}
          </p>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
