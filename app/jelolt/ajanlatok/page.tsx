import Link from "next/link";
import { eq } from "drizzle-orm";
import {
  Inbox,
  Sparkles,
  MapPin,
  Wallet,
  Clock,
  Home,
  SearchX,
  MoveRight,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import {
  Badge,
  Card,
  EmptyState,
  SectionTitle,
} from "@/components/ui/surfaces";
import { belepettFelhasznalo } from "@/lib/auth";
import { db } from "@/lib/db";
import { jeloltProfilok } from "@/lib/schema";
import { ajanlasokJeloltnek } from "@/lib/ajanlas";

/**
 * A jelölt két irányból kap lehetőséget, ezért két szekció:
 *  1. amit a rendszer ajánl neki (a saját szűrője alapján),
 *  2. amivel a munkáltatók megkeresték.
 */
export default async function AjanlatokOldal() {
  const felhasznalo = (await belepettFelhasznalo())!;
  const profil = await db
    .select()
    .from(jeloltProfilok)
    .where(eq(jeloltProfilok.userId, felhasznalo.id))
    .get();

  const ajanlasok = profil ? await ajanlasokJeloltnek(profil) : [];
  const vanErdeklodes = !!profil?.erdeklodesiSzakmak?.trim();

  return (
    <div className="flex flex-col gap-10">
      <SectionTitle
        cim="Ajánlatok"
        leiras="Két helyről érkezhet lehetőség: amit mi ajánlunk a feltételeid alapján, és amivel a munkáltatók keresnek meg."
      />

      {/* 1. Amit mi ajánlunk */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Sparkles className="size-5 text-accent-primary" aria-hidden />
          <h2 className="text-h2 font-semibold tracking-tight">
            Neked ajánljuk
          </h2>
          {ajanlasok.length > 0 && (
            <Badge variant="accent">{ajanlasok.length} találat</Badge>
          )}
        </div>

        {!vanErdeklodes ? (
          <EmptyState
            icon={SearchX}
            cim="Add meg, milyen munka érdekel"
            leiras="A profilodban válaszd ki, milyen munkakörökre gondoltál. Onnantól tudunk ajánlani neked."
          >
            <ButtonLink href="/jelolt/profil">Profil kitöltése</ButtonLink>
          </EmptyState>
        ) : ajanlasok.length === 0 ? (
          <EmptyState
            icon={SearchX}
            cim="Most nincs, ami illene hozzád"
            leiras="A feltételeidnek egyelőre nem felel meg lehetőség. Ha tágítasz — több munkakör, nagyobb távolság, szállásos munka —, több esélyed van."
          >
            <ButtonLink href="/jelolt/profil" variant="secondary">
              Feltételek módosítása
            </ButtonLink>
          </EmptyState>
        ) : (
          <ul className="flex flex-col gap-3">
            {ajanlasok.map(({ pozicio: z, pontszam, indokok }) => (
              <li key={z.id}>
                <Link href={`/munkalehetosegek/${z.id}`} className="block">
                  <Card interactive>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <p className="text-caption font-medium text-text-tertiary">
                            {z.cegnev}
                          </p>
                          <h3 className="text-h3 font-semibold">{z.pozicio}</h3>
                        </div>

                        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-text-secondary">
                          <div className="inline-flex items-center gap-1.5">
                            <MapPin className="size-4" aria-hidden />
                            <dt className="sr-only">Helyszín</dt>
                            <dd>
                              {z.telepules ? `${z.telepules}, ` : ""}
                              {z.megye}
                            </dd>
                          </div>
                          {z.berMin !== null && (
                            <div className="inline-flex items-center gap-1.5">
                              <Wallet className="size-4" aria-hidden />
                              <dt className="sr-only">Bér</dt>
                              <dd className="font-medium text-text-primary tabular-nums">
                                {z.berMin.toLocaleString("hu-HU")}
                                {z.berMax
                                  ? ` – ${z.berMax.toLocaleString("hu-HU")}`
                                  : ""}{" "}
                                Ft
                              </dd>
                            </div>
                          )}
                          {z.muszak && (
                            <div className="inline-flex items-center gap-1.5">
                              <Clock className="size-4" aria-hidden />
                              <dt className="sr-only">Műszak</dt>
                              <dd>{z.muszak}</dd>
                            </div>
                          )}
                          {z.szallas && (
                            <div className="inline-flex items-center gap-1.5">
                              <Home className="size-4" aria-hidden />
                              <dd>Szállás</dd>
                            </div>
                          )}
                        </dl>

                        {/* Az indoklás — ne csak egy százalék álljon ott */}
                        {indokok.length > 0 && (
                          <ul className="flex flex-col gap-1">
                            {indokok.map((i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-caption text-text-secondary"
                              >
                                <span
                                  aria-hidden
                                  className="mt-1.5 size-1 shrink-0 rounded-pill bg-accent-primary"
                                />
                                {i}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="text-caption text-text-tertiary">
                          Illeszkedés
                        </span>
                        <span className="text-h2 font-semibold tabular-nums text-accent-primary">
                          {pontszam}%
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="text-caption text-text-tertiary">
          Az ajánlásokat a profilodban megadott feltételek alapján állítjuk
          össze. Ha módosítasz rajtuk, ez a lista is változik.
        </p>
      </section>

      {/* 2. Amivel megkerestek */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Inbox className="size-5 text-text-tertiary" aria-hidden />
          <h2 className="text-h2 font-semibold tracking-tight">
            Munkáltatói megkeresések
          </h2>
        </div>
        <EmptyState
          icon={Inbox}
          cim="Még nem keresett meg senki"
          leiras="Ha egy munkáltató rád talál a keresésben, itt jelenik meg az ajánlata — és szólunk a telefonodra is."
        >
          <ButtonLink href="/jelolt/profil" variant="secondary">
            Profil ellenőrzése
            <MoveRight className="size-4" aria-hidden />
          </ButtonLink>
        </EmptyState>
        <p className="text-caption text-text-tertiary">
          A megkeresések fogadása az Ü4 ütemben készül el.
        </p>
      </section>
    </div>
  );
}
