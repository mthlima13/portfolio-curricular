import { ImageResponse } from "next/og";

export const alt =
  "Matheus Fellipe — Desenvolvedor Backend & Criação de Sites";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 55%, #4f46e5 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 30,
            color: "#a5b4fc",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 56, height: 6, background: "#818cf8", borderRadius: 3 }} />
          Portfólio
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 28 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
            Matheus Fellipe
          </div>
          <div style={{ fontSize: 40, marginTop: 20, color: "#e0e7ff" }}>
            Desenvolvedor Backend &amp; Criação de Sites
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            marginTop: 44,
            fontSize: 26,
            color: "#c7d2fe",
          }}
        >
          {["Java + Spring Boot", "Next.js + TypeScript", "Sites sob medida"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid rgba(199,210,254,0.35)",
                background: "rgba(255,255,255,0.08)",
              }}
            >
              {t}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 26,
            color: "#a5b4fc",
          }}
        >
          portfolio-curricular.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
