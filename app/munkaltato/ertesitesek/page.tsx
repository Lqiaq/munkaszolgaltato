import { ErtesitesekNezet } from "@/components/ertesitesek-nezet";

export default function MunkaltatoErtesitesek() {
  return (
    <ErtesitesekNezet
      leiras="Itt jelezzük, ha valami történik: válasz érkezett, vagy új jelölt illeszkedik a keresésedre."
      peldak={[
        "Ha egy jelölt elfogadja vagy elutasítja az ajánlatod",
        "Ha új jelölt regisztrál, aki illeszkedik egy mentett keresésedre",
        "Ha egy megkeresett jelölt már nem elérhető",
        "Ha lejár az előfizetésed",
      ]}
    />
  );
}
