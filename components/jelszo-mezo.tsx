"use client";

import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { JELSZO_MAX, jelszoErtekel } from "@/lib/jelszo-erosseg";
import type { Szotar } from "@/lib/i18n/szotar/hu";

/** A világító szakaszok színe. 0–1: piros, 2: sárga, 3–4: zöld. */
function savSzin(vilagit: number): string {
  if (vilagit <= 1) return "bg-status-error";
  if (vilagit === 2) return "bg-status-warning";
  return "bg-status-success";
}

/**
 * Jelszómező élő erősségjelzővel — regisztrációhoz és új jelszóhoz.
 *
 * ## Miért élőben
 *
 * A szabály szigorúbb lett (legalább 10 karakter, nincs sorozat, nincs
 * közismert jelszó). Ha ezt csak elküldés után, hibaüzenetként tudja meg a
 * látogató, az kudarcélmény — ráadásul egyszerre csak egy hibát mutatunk.
 * Gépelés közben viszont látja, merre halad, és mi a következő lépés.
 *
 * ## Mit mutat
 *
 * - **Egy négyrészes sáv** — a jelszó erőssége. A szín nem hordoz egyedül
 *   jelentést: mellette ott a szöveges szint is.
 * - **Egyetlen mondat** — a legelső hiba, vagy ha nincs, a biztatás. Egy
 *   hibalista egy telefon kijelzőjén több zajt ad, mint segítséget.
 * - **Megjelenítés-kapcsoló** — telefonon a legtöbb elgépelés abból jön, hogy
 *   a látogató nem látja, mit ír.
 *
 * ⚠️ Ez csak kényelem. A **szerver** ugyanezzel a függvénnyel
 * (`jelszoErtekel`) ellenőriz, és utasít el — ez a mező megkerülhető.
 */
export function JelszoMezo({
  nev = "jelszo",
  cimke,
  szovegek,
  hibas,
}: {
  nev?: string;
  cimke: string;
  szovegek: Szotar["hitelesites"]["jelszoErosseg"];
  /** A szerver elutasította — a keret piros. */
  hibas?: boolean;
}) {
  const id = useId();
  const [ertek, setErtek] = useState("");
  const [lathato, setLathato] = useState(false);

  const ertekeles = jelszoErtekel(ertek);
  const ures = ertek.length === 0;

  /** Hány szakasz világít. Nem üres jelszónál legalább egy — piros. */
  const vilagit = ures ? 0 : Math.max(1, ertekeles.erosseg);
  const szin = savSzin(vilagit);
  const SzemIkon = lathato ? EyeOff : Eye;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-caption font-medium text-text-primary">
        {cimke}
        <span className="text-status-error" aria-hidden>
          {" "}
          *
        </span>
      </label>

      <div className="relative">
        <input
          id={id}
          name={nev}
          type={lathato ? "text" : "password"}
          autoComplete="new-password"
          required
          maxLength={JELSZO_MAX}
          value={ertek}
          onChange={(e) => setErtek(e.target.value)}
          aria-invalid={hibas || undefined}
          aria-describedby={`${id}-allapot`}
          className={`h-12 w-full rounded-md border bg-surface-secondary pl-4 pr-12
                      text-text-primary transition-colors duration-150 ease-out
                      focus:border-accent-primary focus:outline-none ${
                        hibas
                          ? "border-status-error"
                          : "border-border-default hover:border-border-strong"
                      }`}
        />
        <button
          type="button"
          onClick={() => setLathato((v) => !v)}
          aria-label={lathato ? szovegek.elrejt : szovegek.megjelenit}
          aria-pressed={lathato}
          className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center
                     rounded-r-md text-text-tertiary transition-colors duration-150
                     ease-out hover:text-text-primary"
        >
          <SzemIkon className="size-5" aria-hidden />
        </button>
      </div>

      {/* Erősségjelző. Négy szakasz; a szín mellett a szöveg is mondja a
          szintet, tehát színtévesztőnek is olvasható. */}
      <div className="flex gap-1" aria-hidden>
        {[1, 2, 3, 4].map((sz) => (
          <span
            key={sz}
            className={`h-1.5 flex-1 rounded-pill transition-colors duration-150 ease-out ${
              sz <= vilagit ? szin : "bg-border-default"
            }`}
          />
        ))}
      </div>

      {/* Nincs `aria-live`: minden leütésnél felolvasná az állapotot, ami a
          képernyőolvasót használónak zaj. A mezőhöz `aria-describedby`-jal
          kötött leírás fókuszáláskor elhangzik; a végső ítéletet a szerver
          hibaüzenete (role="alert") mondja ki. */}
      <p
        id={`${id}-allapot`}
        className={`text-caption ${
          !ures && ertekeles.ok ? "text-text-primary" : "text-text-secondary"
        }`}
      >
        {ures ? (
          szovegek.tipp
        ) : (
          <>
            <span className="font-medium">
              {szovegek.cimke}: {szovegek.szintek[ertekeles.erosseg]}.
            </span>
            {!ertekeles.ok && <> {szovegek.hibak[ertekeles.hibak[0]]}</>}
          </>
        )}
      </p>
    </div>
  );
}
