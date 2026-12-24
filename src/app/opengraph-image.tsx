import { ImageResponse } from "next/og";

export const alt = "Francisco Junior — Full-Stack Software Engineer | Portfólio";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 88% 18%, rgba(217, 72, 30, 0.28), transparent 46%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.18), transparent 44%), linear-gradient(135deg, #0b0d10 0%, #11161f 55%, #0c0f14 100%)",
          color: "#f6f4ef",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "16px",
                background: "#f6f4ef",
                color: "#0b0d10",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
                letterSpacing: "-0.04em",
              }}
            >
              FJ
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700, color: "#f6f4ef" }}>
                Francisco Junior
              </span>
              <span style={{ fontSize: "15px", color: "#9ca3af" }}>
                @junior007x9 · francisco-junior-portfolio.vercel.app
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              background: "rgba(16, 185, 129, 0.12)",
              color: "#34d399",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#10b981",
              }}
            />
            PORTFÓLIO OFICIAL · 2023–2026
          </div>
        </div>

        {/* Center Hero Typography */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Full-Stack Software Engineer
          </div>
          <div
            style={{
              fontSize: "27px",
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#d1d5db",
              display: "flex",
            }}
          >
            SaaS Multi-Tenant · Marketplaces · Web 3D · Apps Mobile &amp; Sistemas em Produção
          </div>
        </div>

        {/* Bottom Metrics & Stack Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "28px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#f06a3e" }}>57</span>
              <span style={{ fontSize: "14px", color: "#9ca3af" }}>Projetos Vercel</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#f6f4ef" }}>36</span>
              <span style={{ fontSize: "14px", color: "#9ca3af" }}>Repos GitHub</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 800, color: "#34d399" }}>2</span>
              <span style={{ fontSize: "14px", color: "#9ca3af" }}>Domínios .com.br</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            {["Next.js", "TypeScript", "React Native", "Turso", "Node.js"].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "10px 18px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  color: "#f3f1eb",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
