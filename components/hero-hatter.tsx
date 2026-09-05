import Image from "next/image";

/**
 * Hero-háttér — a műhelyfotó és a rá fektetett fátyolok.
 *
 * A `DESIGN.md` 1. szakasza szerint a légkör mindig a tartalom **alatt** van,
 * és mindig fehérbe olvad. A fotó ezért soha nem áll magában: három réteg ül
 * rajta, és mindegyiknek külön dolga van.
 *
 * 1. **Mobil fátyol** — egyenletes, erős fehér. Telefonon a szöveg a kép
 *    fölött fut, nincs hova elhúzódni, tehát ott a kontraszt az úr.
 * 2. **Asztali fátyol** — balról szinte átlátszatlan, jobbra oldódik. A cím
 *    mögött majdnem fehér, a mockup körül viszont látszik a műhely.
 * 3. **Égkék tónus** — `multiply`, hogy a fotó a rendszer színeibe kerüljön,
 *    és ne idegen fényképként hasson.
 *
 * Miért külön komponens: ugyanez a háttér áll a nyitóoldal és a belépett
 * jelölt áttekintője mögött. Ha két helyen lenne bemásolva, előbb-utóbb
 * elcsúsznának, és a belépés egy másik termékbe vezetne.
 *
 * A befoglaló elemnek `relative` és `overflow-hidden` kell — a rétegek
 * negatív `z-index`-en ülnek, tehát a tartalom külön `z-index` nélkül is
 * fölöttük marad.
 */
export function HeroHatter({ priority = false }: { priority?: boolean }) {
  return (
    <>
      <Image
        src="/hero-muhely.webp"
        alt=""
        aria-hidden
        fill
        priority={priority}
        sizes="100vw"
        className="pointer-events-none -z-30 object-cover object-[70%_center]
                   opacity-45 md:opacity-70"
      />

      {/* Mobil: egyenletes, erős fátyol — itt a szöveg a kép fölött fut */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.94) 55%, var(--color-surface-primary) 100%)",
        }}
      />

      {/* Asztali: balról erős, jobbra oldódik — a szöveg mögött szinte fehér,
          a mockup körül viszont látszik a műhely */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 hidden md:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 60%, var(--color-surface-primary) 100%)," +
            "linear-gradient(100deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.94) 34%, rgba(255,255,255,0.74) 58%, rgba(255,255,255,0.58) 100%)",
        }}
      />

      {/* Égkék tónus — összeköti a fotót a rendszer színeivel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 mix-blend-multiply"
        style={{
          background:
            "linear-gradient(180deg, var(--color-accent-wash) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
    </>
  );
}
