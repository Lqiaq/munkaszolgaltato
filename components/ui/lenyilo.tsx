"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

/** A nyitás/zárás hossza. Egyeznie kell a CSS `transition`-jével. */
const IDO_MS = 260;

/**
 * Lenyíló — kérdés, ami kattintásra legördíti a választ. DESIGN.md 5. szakasz.
 *
 * Miért nem natív `<details>`: az pattanásszerűen nyílik, animálni nem lehet
 * megbízhatóan. Itt a válasz **legördül**: a keret magassága nő, a szöveg
 * pedig fentről lecsúszik és felúszik.
 *
 * A magasságot **megmérjük**, nem `0fr → 1fr` rácstrükkel oldjuk meg — az
 * ugyanis egy magasság nélküli rácsban nem működik, mert az `fr` a szabad
 * helyet osztja el, és ott nincs szabad hely. Az indoklás bővebben az
 * `app/globals.css`-ben, a `.lenyilo-panel` szabálynál.
 *
 * Nyitás után a magasság `auto`-ra vált, hogy a szöveg később is változhasson
 * — például ha a felhasználó átméretezi az ablakot, vagy nagyobb betűt állít.
 *
 * Akadálymentesség: valódi `<button aria-expanded aria-controls>`, a panel
 * pedig `region`, a kérdésre hivatkozva. Billentyűzettel ugyanúgy megy.
 */
export function Lenyilo({
  kerdes,
  children,
}: {
  kerdes: string;
  children: ReactNode;
}) {
  const [nyitva, setNyitva] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const azonosito = useId();
  const gombId = `${azonosito}-gomb`;
  const panelId = `${azonosito}-panel`;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (nyitva) {
      // A pontos célértékre animálunk, majd elengedjük `auto`-ra.
      panel.style.height = `${panel.scrollHeight}px`;
      const ido = setTimeout(() => {
        panel.style.height = "auto";
      }, IDO_MS);
      return () => clearTimeout(ido);
    }

    // Záráskor `auto`-ról nem indul az animáció, ezért előbb rögzítjük a
    // jelenlegi magasságot, kikényszerítünk egy újraszámolást, és csak utána
    // megyünk nullára.
    panel.style.height = `${panel.scrollHeight}px`;
    void panel.offsetHeight;
    panel.style.height = "0px";
  }, [nyitva]);

  return (
    <div
      className={`overflow-hidden rounded-lg border bg-surface-primary
                  transition-colors duration-150 ease-out
                  ${
                    nyitva
                      ? "border-accent-primary/40"
                      : "border-border-default hover:border-border-strong"
                  }`}
    >
      <h3>
        <button
          type="button"
          id={gombId}
          aria-expanded={nyitva}
          aria-controls={panelId}
          onClick={() => setNyitva((v) => !v)}
          className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4
                     text-left text-body font-medium text-text-primary
                     transition-colors duration-150 ease-out
                     hover:bg-accent-wash"
        >
          {kerdes}
          <Plus
            aria-hidden
            className={`size-5 shrink-0 transition-[transform,color] duration-250 ease-in-out
                        ${
                          nyitva
                            ? "rotate-45 text-accent-primary"
                            : "text-text-tertiary"
                        }`}
          />
        </button>
      </h3>

      <div
        ref={panelRef}
        id={panelId}
        role="region"
        aria-labelledby={gombId}
        className={`lenyilo-panel ${nyitva ? "lenyilo-panel--nyitva" : ""}`}
      >
        {/* Elválasztó a kérdés alatt. A kérdés és a válasz azonos méretű
            szövegblokként egybefolyt — a vonal megmondja, hol ér véget az
            egyik és hol kezdődik a másik. A panelen belül ül, tehát zárt
            állapotban a nulla magasság elrejti; a szélein behúzva fut, hogy a
            kérdés szövegkezdetéhez igazodjon. A `border-subtle` (#efefed) fehér
            kártyán szinte eltűnik, ezért `border-default`. */}
        <div aria-hidden className="mx-6 h-px bg-border-default" />

        <div className="lenyilo-tartalom max-w-[68ch] px-6 pb-5 pt-4 text-body-sm text-text-secondary">
          {children}
        </div>
      </div>
    </div>
  );
}
