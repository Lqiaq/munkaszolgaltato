import { ErtesitesekNezet } from "@/components/ertesitesek-nezet";

export default function JeloltErtesitesek() {
  return (
    <div className="mx-auto max-w-[1180px] px-4 pb-16 pt-8 md:px-6 md:pb-20">
      <ErtesitesekNezet
        leiras="Itt gyűlnek össze a fontos dolgok: ajánlatok, üzenetek, és minden, amiről tudnod érdemes."
        peldak={[
          "Ha egy munkáltató ajánlatot küld neked",
          "Ha valaki választ ír egy ajánlatra, amire igent mondtál",
          "Ha a profilod hiányos, és emiatt kimaradsz a keresésekből",
          "Ha régóta nem frissítetted a profilod — évente egyszer rákérdezünk",
        ]}
      />
    </div>
  );
}
