import { BellOff, Bell, Mail, Smartphone } from "lucide-react";
import { aktualisSzotar } from "@/lib/i18n";
import { Card, EmptyState, SectionTitle, Badge } from "@/components/ui/surfaces";

/**
 * Az értesítések nézete. Jelöltre és munkáltatóra ugyanaz a felépítés, csak a
 * magyarázó szöveg más — ezért egy komponens, két szöveggel.
 *
 * Az értesítések küldése az Ü4 ütemben készül el (push, e-mail). A csatorna
 * megválasztása ott nem stílus kérdése: SMS-ben ugyanez havi százezreket
 * jelentene, ezért lesz push az elsődleges.
 */
export async function ErtesitesekNezet({
  leiras,
  peldak,
}: {
  leiras: string;
  peldak: string[];
}) {
  const { t } = await aktualisSzotar();
  const e = t.kozos.ertesitesek;
  return (
    <div className="flex flex-col gap-8">
      <SectionTitle cim={e.cim} leiras={leiras} />

      <EmptyState
        icon={BellOff}
        cim={e.uresCim}
        leiras={e.uresLeiras}
      />

      <Card>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Bell className="size-5 text-accent-primary" aria-hidden />
            <h2 className="text-h3 font-semibold">{e.mirolCim}</h2>
            <Badge variant="warning">{t.kozos.gombok.hamarosan}</Badge>
          </div>

          <ul className="flex flex-col gap-2">
            {peldak.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-body-sm text-text-secondary"
              >
                <span
                  aria-hidden
                  className="mt-2 size-1.5 shrink-0 rounded-pill bg-accent-primary"
                />
                {p}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 border-t border-border-subtle pt-5">
            <p className="text-caption font-semibold uppercase tracking-wider text-text-tertiary">
              {e.hogyanCim}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              <p className="inline-flex items-center gap-2 text-body-sm text-text-secondary">
                <Smartphone className="size-4 shrink-0" aria-hidden />
                {e.telefon}
              </p>
              <p className="inline-flex items-center gap-2 text-body-sm text-text-secondary">
                <Mail className="size-4 shrink-0" aria-hidden />
                {e.email}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
