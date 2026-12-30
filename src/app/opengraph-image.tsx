import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Jaya Naga Sanjay Mamidi — Software Developer | Full Stack, AI/ML & Data Engineering";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06070A",
          color: "#F7F4ED",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 85% 25%, rgba(249, 115, 22, 0.25), transparent 48%), radial-gradient(circle at 12% 90%, rgba(245, 158, 11, 0.16), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#9CA3AF",
          }}
        >
          <div style={{ display: "flex", color: "#F7F4ED", fontWeight: 800 }}>
            <span>SANJAY</span>
            <span style={{ color: "#F97316" }}>.</span>
          </div>
          <span>Full Stack · AI/ML · Data Engineering</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.08,
              gap: 14,
            }}
          >
            <span>Driven by curiosity, built through</span>
            <span style={{ color: "#F97316" }}>code.</span>
          </div>
          <div style={{ fontSize: 28, color: "#F59E0B", fontWeight: 600 }}>
            Jaya Naga Sanjay Mamidi — Java · MERN · AI/ML · Databricks
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247,244,237,0.14)",
            paddingTop: 26,
            fontSize: 22,
            color: "#9CA3AF",
          }}
        >
          <span>React · Spring Boot · PyTorch · PySpark · Delta Lake</span>
          <span style={{ color: "#F97316" }}>Open to Opportunities</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
