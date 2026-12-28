import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Tumbi Kidswear — cute, comfy clothes for little ones";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const mascot = await readFile(join(process.cwd(), "public/brand/04_Tumbi_Mascot.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#FFF8EF", padding: 80, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 620, height: 620, borderRadius: 9999, background: "#F6D9D6" }} />
        <div style={{ position: "absolute", left: 60, bottom: 50, width: 90, height: 90, borderRadius: 9999, background: "#F4C95D" }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 30, color: "#812D40", letterSpacing: 6, textTransform: "uppercase", fontWeight: 700 }}>Kidswear</div>
          <div style={{ fontSize: 150, color: "#812D40", fontWeight: 800, lineHeight: 1 }}>Tumbi</div>
          <div style={{ fontSize: 42, color: "#3A1720", marginTop: 24, maxWidth: 560 }}>Cute, comfy clothes for little ones.</div>
          <div style={{ display: "flex", marginTop: 40, background: "#25D366", color: "white", fontSize: 30, fontWeight: 700, padding: "16px 34px", borderRadius: 9999, alignSelf: "flex-start" }}>
            Order easily on WhatsApp
          </div>
        </div>
        <img src={`data:image/svg+xml;base64,${mascot}`} width={420} height={462} alt="" style={{ position: "relative" }} />
      </div>
    ),
    size,
  );
}
