/**
 * A munkamenet-süti neve — egyetlen helyen.
 *
 * Külön fájlban van, mert a `middleware.ts` edge futtatókörnyezetben fut, és
 * nem importálhatja a `lib/auth.ts`-t (az adatbázist és a `node:crypto`-t
 * húz be). Ha a név két helyen élne, egy átnevezés csendben kizárná a
 * felhasználókat a védett oldalakról.
 */
export const MUNKAMENET_SUTI = "readymatch_session";

/**
 * A kézzel választott felületi nyelv (`hu` | `en` | `uk`).
 *
 * A nyelvválasztó írja, a middleware olvassa: ha van, **ez dönt** a böngésző
 * nyelve helyett. Beállítás-süti, nem követő — nincs benne azonosító, és a
 * látogató kifejezett választását őrzi.
 */
export const NYELV_SUTI = "readymatch_nyelv";
