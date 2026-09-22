import { redirect } from "next/navigation";
import { NextResponse, type NextRequest } from "next/server";
import { munkamenetZar } from "@/lib/auth";

/**
 * Kilépés.
 *
 * **Eredet-ellenőrzés (CSRF).** A Next a szerveroldali műveleteknél
 * (`"use server"`) magától ellenőrzi, hogy a kérés a saját oldalról jött-e —
 * egy sima útvonalkezelőnél viszont ez nem történik meg. Enélkül egy idegen
 * oldal egy rejtett űrlappal kiléptethetné a látogatót. Nem súlyos, de
 * bosszantó, és egy sorral kivédhető.
 */
export async function POST(keres: NextRequest) {
  const eredet = keres.headers.get("origin");
  const gazda = keres.headers.get("x-forwarded-host") ?? keres.headers.get("host");

  if (eredet) {
    let eredetGazda: string | null = null;
    try {
      eredetGazda = new URL(eredet).host;
    } catch {
      /* érvénytelen Origin — alább elutasítjuk */
    }
    if (!eredetGazda || eredetGazda !== gazda) {
      return new NextResponse(null, { status: 403 });
    }
  }

  await munkamenetZar();
  redirect("/");
}
