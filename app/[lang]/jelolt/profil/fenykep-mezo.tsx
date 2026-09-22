"use client";

import { useRef, useState } from "react";
import { UserRound, ImageUp, Trash2 } from "lucide-react";

/**
 * Profilkép-mező.
 *
 * A kép **a böngészőben** lesz 320×320-as, középre vágott JPEG, és így,
 * `data:` URL-ként utazik az űrlappal. Két oka van:
 *
 * 1. Fájltárolónk nincs (a Vercel fájlrendszere csak olvasható), viszont egy
 *    ekkora kép ~30 kB — az adatbázisban elfér.
 * 2. Egy mai telefon fotója 4–8 MB. Ha nyersen indulna el, a mentés
 *    mobilneten percekig tartana, és a szerveroldali korlátba is beleütközne.
 *
 * A `imageOrientation: "from-image"` nem elhagyható: enélkül az álló
 * telefonos fotók oldalra dőlve érkeznének.
 */

/** A mentett kép oldalhossza képpontban. */
const MERET = 320;
const MINOSEG = 0.82;
/** Ennél nagyobb fájlt el se kezdünk beolvasni. */
const MAX_FAJL = 8 * 1024 * 1024;

async function kicsinyit(fajl: File): Promise<string> {
  const kep = await createImageBitmap(fajl, { imageOrientation: "from-image" });
  // Középre vágunk négyzetre: az arc jellemzően középen van, és így minden
  // profilkép ugyanakkora — a lista nem ugrál.
  const oldal = Math.min(kep.width, kep.height);
  const vaszon = document.createElement("canvas");
  vaszon.width = MERET;
  vaszon.height = MERET;
  const rajz = vaszon.getContext("2d");
  if (!rajz) throw new Error("nincs 2d kontextus");
  rajz.drawImage(
    kep,
    (kep.width - oldal) / 2,
    (kep.height - oldal) / 2,
    oldal,
    oldal,
    0,
    0,
    MERET,
    MERET
  );
  kep.close();
  return vaszon.toDataURL("image/jpeg", MINOSEG);
}

export function FenykepMezo({ kezdo }: { kezdo: string | null }) {
  const [kep, setKep] = useState(kezdo ?? "");
  const [hiba, setHiba] = useState<string | null>(null);
  const [dolgozik, setDolgozik] = useState(false);
  const fajlRef = useRef<HTMLInputElement>(null);

  async function valasztas(esemeny: React.ChangeEvent<HTMLInputElement>) {
    const fajl = esemeny.target.files?.[0];
    // A mezőt azonnal ürítjük, hogy ugyanazt a fájlt újra ki lehessen választani.
    esemeny.target.value = "";
    if (!fajl) return;

    setHiba(null);
    if (!fajl.type.startsWith("image/")) {
      setHiba("Ez nem képfájl. JPG vagy PNG kell.");
      return;
    }
    if (fajl.size > MAX_FAJL) {
      setHiba("Ez a kép túl nagy. Próbálj egy kisebbet.");
      return;
    }

    setDolgozik(true);
    try {
      setKep(await kicsinyit(fajl));
    } catch {
      setHiba("Ezt a képet nem sikerült beolvasni. Próbálj egy másikat.");
    } finally {
      setDolgozik(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      {/* A mentendő érték. Rejtett mező, mert a fájlválasztó tartalmát nem
          lehet programból beállítani — a kicsinyített képet így visszük át. */}
      <input type="hidden" name="fenykep" value={kep} />

      <div
        className="flex size-28 shrink-0 items-center justify-center overflow-hidden
                   rounded-lg border border-border-default bg-surface-secondary"
      >
        {kep ? (
          // Nem `next/image`: ez egy `data:` URL, nincs mit optimalizálni rajta.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={kep}
            alt="A profilképed előnézete"
            className="size-full object-cover"
          />
        ) : (
          <UserRound className="size-10 text-text-tertiary" aria-hidden />
        )}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-3">
          <input
            ref={fajlRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={valasztas}
            id="fenykep-fajl"
          />
          <label
            htmlFor="fenykep-fajl"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md
                       border border-border-default bg-surface-primary px-4
                       text-body-sm font-medium text-text-primary
                       transition-colors duration-150 ease-out
                       hover:border-border-strong hover:bg-surface-secondary
                       focus-within:outline focus-within:outline-2
                       focus-within:outline-offset-2 focus-within:outline-accent-primary"
          >
            <ImageUp className="size-4" aria-hidden />
            {dolgozik ? "Egy pillanat…" : kep ? "Másik képet választok" : "Kép feltöltése"}
          </label>

          {kep && (
            <button
              type="button"
              onClick={() => {
                setKep("");
                setHiba(null);
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-3
                         text-body-sm font-medium text-text-secondary
                         transition-colors duration-150 ease-out
                         hover:bg-surface-secondary hover:text-text-primary"
            >
              <Trash2 className="size-4" aria-hidden />
              Eltávolítás
            </button>
          )}
        </div>

        <p className="max-w-[52ch] text-caption text-text-tertiary">
          Nem kötelező. Egy hétköznapi, jól látható arckép elég — nem kell
          hozzá öltöny. A munkáltató a jelentkezésednél nem látja.
        </p>

        {hiba && (
          <p role="alert" className="text-body-sm text-status-error">
            {hiba}
          </p>
        )}
      </div>
    </div>
  );
}
