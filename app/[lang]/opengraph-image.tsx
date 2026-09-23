import { ImageResponse } from "next/og";
import { szotar } from "@/lib/i18n";
import { nyelvVagyAlap } from "@/lib/i18n/beallitas";

/**
 * Megosztási kép (Open Graph) — nyelvenként.
 *
 * Ez jelenik meg, ha valaki Messengerben, Facebookon, Viberen vagy
 * LinkedInen küldi tovább az oldalt. Nélküle egy szürke, üres doboz állna a
 * link fölött — a célközönség pedig épp ezeken a csatornákon adja tovább.
 *
 * A mélykék alap és a türkiz jelzővonal ugyanaz, mint a lábléc és a
 * munkáltatói felület: a kép már a megosztásban a termék színeit viszi.
 * A szöveg a szótárból jön, tehát az ukrán oldal megosztása ukrán képet ad.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ReadyMatch";

export default async function MegosztasiKep({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const t = szotar(nyelvVagyAlap((await params).lang));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #10395f 0%, #0b2a47 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 44, letterSpacing: -1, color: "#5fd3dc" }}>
            {t.kozos.marka}
          </div>
          <div
            style={{
              width: 96,
              height: 8,
              borderRadius: 999,
              background: "linear-gradient(90deg, #ffffff 0%, #0e9aa7 100%)",
            }}
          />
        </div>

        {/* A mondat két fele, a nyitóoldal sorrendjében: a kis sor az
            eleje, a nagy a csattanó. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1000 }}>
          <div style={{ display: "flex", fontSize: 34, color: "rgba(255,255,255,0.75)" }}>
            {t.fooldal.hero.cimEleje}
          </div>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.08, letterSpacing: -2 }}>
            {t.fooldal.hero.cimKiemelt}
          </div>
        </div>
      </div>
    ),
    size
  );
}
