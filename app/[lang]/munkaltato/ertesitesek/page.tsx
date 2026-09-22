import { ErtesitesekNezet } from "@/components/ertesitesek-nezet";

export default function MunkaltatoErtesitesek() {
  return (
    <ErtesitesekNezet
      leiras="Itt jelezzük, ha valami történik: jelentkezés érkezett, vagy új jelölt illeszkedik a keresésedre."
      peldak={[
        "Ha jelentkezés érkezik valamelyik pozíciódra",
        "Ha a rangsor élére új jelölt került",
        "Ha új jelölt regisztrál, aki illeszkedik egy mentett keresésedre",
        "Ha lejár az előfizetésed",
      ]}
    />
  );
}
