import { ImageResponse } from "next/og";
import { getAllComponents, getCategoryById, getComponentBySlug } from "@/lib/registry";

export const alt = "Anime UI Component";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllComponents().map((c) => ({ slug: c.slug }));
}

export default async function ComponentOpenGraph({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getComponentBySlug(slug);
  const category = comp ? getCategoryById(comp.category) : null;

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
          background: "#12151b",
          color: "#f4f7fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "#ff5512",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              A
            </div>
            <span style={{ fontSize: "26px", fontWeight: 600 }}>Anime UI</span>
          </div>
          {category && (
            <span
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.16)",
                fontSize: "20px",
                color: "#b8c7e0",
              }}
            >
              {category.name}
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", fontSize: "28px", color: "#ff5512", fontFamily: "monospace" }}>
            {`<${comp?.tag || "anime-component"}>`}
          </div>
          <div style={{ display: "flex", fontSize: "76px", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.02em" }}>
            {comp?.name || "Component"}
          </div>
          <div style={{ display: "flex", fontSize: "26px", color: "#9ca3af", maxWidth: "900px" }}>
            {comp?.description || "Zero-dependency spring-physics Web Component."}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "22px", color: "#6b7280" }}>
          <span>{`npx --yes anime-ui-kit add ${comp?.slug || "button"}`}</span>
          <span>{`${comp ? `${(comp.sizeBytes / 1024).toFixed(1)} KB · ` : ""}MIT License`}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
