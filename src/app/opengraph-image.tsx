import counts from "@/data/counts.json";
import { ImageResponse } from "next/og";

export const alt = `Anime UI — ${counts.components} Zero-Dependency Spring-Physics Web Components`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(180deg, #dbe3ee 0%, #eef2f8 62%, #f4f7fb 100%)",
          color: "#111418",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#111418",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700 }}>Anime UI</span>
          <span
            style={{
              marginLeft: "12px",
              padding: "6px 16px",
              borderRadius: "999px",
              background: "#ff5512",
              color: "#ffffff",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {counts.components} Components
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "84px", fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
            Crafted for Motion
          </div>
          <div style={{ fontSize: "28px", color: "#3f4552", maxWidth: "820px" }}>
            Plain at rest, alive on contact. Zero-dependency Web Components powered by damped harmonic springs.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "22px", color: "#6b7280" }}>
          <span>npx --yes anime-ui-kit init</span>
          <span>by Ijaz Ahmad · ijazahmad.dev</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
