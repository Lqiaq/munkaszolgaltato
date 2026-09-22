/**
 * A munkamenet-süti neve — egyetlen helyen.
 *
 * Külön fájlban van, mert a `middleware.ts` edge futtatókörnyezetben fut, és
 * nem importálhatja a `lib/auth.ts`-t (az adatbázist és a `node:crypto`-t
 * húz be). Ha a név két helyen élne, egy átnevezés csendben kizárná a
 * felhasználókat a védett oldalakról.
 */
export const MUNKAMENET_SUTI = "readymatch_session";
