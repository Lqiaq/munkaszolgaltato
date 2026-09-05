import { ErtesitesekNezet } from "@/components/ertesitesek-nezet";

export default function JeloltErtesitesek() {
  return (
    <div className="mx-auto max-w-[1180px] px-4 pb-16 pt-8 md:px-6 md:pb-20">
      <ErtesitesekNezet
        leiras="Itt gyűlnek össze a fontos dolgok: mi történt a jelentkezéseiddel, és minden, amiről tudnod érdemes."
        peldak={[
          "Ha a munkáltató megnézte a jelentkezésed",
          "Ha meghívnak beszélgetésre",
          "Ha új munka került fel, ami illik a feltételeidhez",
          "Ha régóta nem frissítetted a profilod — évente egyszer rákérdezünk",
        ]}
      />
    </div>
  );
}
