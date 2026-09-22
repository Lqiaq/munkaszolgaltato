import "server-only";
import { redirect } from "next/navigation";
import { aktualisNyelv } from "./index";
import { lokalizal } from "./beallitas";

/**
 * Nyelvtudatos `redirect` — szerverkomponensben és szerveroldali műveletben.
 *
 * `atiranyit("/belepes")` angol oldalról `/en/belepes`-re visz. A nyelvet a
 * kérés `x-nyelv` fejlécéből veszi (a middleware írja be).
 *
 * Ha a cél már nyelvi előtaggal kezdődik (pl. egy `tovabb` paraméterből
 * jövő `/en/jelolt`), érintetlenül hagyja.
 */
export async function atiranyit(ut: string): Promise<never> {
  redirect(lokalizal(await aktualisNyelv(), ut));
}
