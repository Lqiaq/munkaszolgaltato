import { SZAKMAK } from "@/lib/torzsadat";

/**
 * Szakmaszalag — két sor szakmanév vándorol egymás alatt, ellentétes irányba.
 *
 * Miért mozog: húsz szakma egy sorban nem fér ki, tördelve viszont egy nagy,
 * statikus címkefal lenne belőle. A vándorlás állandó magasságban mutatja meg
 * a teljes kínálatot, és jelzi, hogy a rendszer él — a mozgás itt tehát
 * információt hordoz, nem dísz.
 *
 * Miért két sor: a felső jobbra, az alsó balra megy. Az ellenirányú mozgás
 * elárulja, hogy nem egyetlen hosszú lista csúszik el előtted, hanem sok
 * különálló szakma — és széles képernyőn nem marad üres a sáv.
 *
 * A húsz szakma **kettéosztva** kerül a két sorba, hogy ne ugyanaz a név
 * fusson mindkettőben. Minden sor négyszer tartalmazza a saját felét: az első
 * a valódi lista, a többi `aria-hidden` másolat — így a képernyőolvasó minden
 * szakmát pontosan egyszer olvas fel. A szalag egy másolatnyit mozdul el,
 * ezért a hurok varratmentes.
 *
 * Miért négy másolat: kettőnél a ciklus végén a szalag jobb széle beúszik a
 * képbe, ha a lista rövidebb a képernyőnél — széles monitoron pontosan ez
 * történt. Négy másolat kb. 3600 képpont széles sávig kitölti a képet.
 *
 * A mozgás CSS-kulcskockákkal megy (`app/globals.css`), nem JavaScripttel:
 * így nem kell hozzá kliensoldali kód, és nem áll le, ha a lap épp nem rajzol
 * képkockákat.
 *
 * A szakmák sorrendje a törzsadaté, a **felirat** viszont a szótárból jön
 * (`cimkek`) — angol oldalon angolul fut a szalag.
 */

const FELEZO = Math.ceil(SZAKMAK.length / 2);
const FELSO_SOR = SZAKMAK.slice(0, FELEZO);
const ALSO_SOR = SZAKMAK.slice(FELEZO);

/** Hány példányban ismételjük soronként a listát. Lásd a fenti indoklást. */
const MASOLATOK = 4;

export function SzakmaSzalag({ cimkek }: { cimkek: Record<string, string> }) {
  const felirat = (sz: string) => cimkek[sz] ?? sz;
  return (
    <div className="szakma-szalag-keret flex flex-col gap-2 py-1">
      <Sor szakmak={FELSO_SOR.map(felirat)} irany="jobbra" />
      <Sor szakmak={ALSO_SOR.map(felirat)} irany="balra" />
    </div>
  );
}

function Sor({
  szakmak,
  irany,
}: {
  szakmak: readonly string[];
  irany: "jobbra" | "balra";
}) {
  return (
    <div className={`szakma-szalag szakma-szalag-${irany} flex`}>
      {Array.from({ length: MASOLATOK }, (_, i) => (
        <SzakmaLista key={i} szakmak={szakmak} masolat={i > 0} />
      ))}
    </div>
  );
}

function SzakmaLista({
  szakmak,
  masolat,
}: {
  szakmak: readonly string[];
  masolat?: boolean;
}) {
  return (
    <ul className="flex shrink-0" aria-hidden={masolat || undefined}>
      {szakmak.map((sz) => (
        <li
          key={sz}
          /* Nincs `gap`, hanem saját jobb margó: így a két fél szélessége
             pontosan egyenlő, és nem csúszik el a varrat. */
          className="mr-2 whitespace-nowrap rounded-pill border
                     border-border-default bg-surface-primary px-4 py-2
                     text-body-sm text-text-secondary"
        >
          {sz}
        </li>
      ))}
    </ul>
  );
}
