import { ImageResponse } from "next/og";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(135deg, #FAFAF8 0%, #F0EDE8 100%)",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Left bronze bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 6,
            background: "linear-gradient(180deg, #A67C52, #C4A882)",
          }}
        />

        {/* Large watermark */}
        <div
          style={{
            position: "absolute",
            right: -40,
            bottom: -60,
            fontSize: 380,
            fontWeight: 700,
            color: "#A67C52",
            opacity: 0.06,
            lineHeight: 1,
            letterSpacing: "-0.05em",
          }}
        >
          RK
        </div>

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", paddingLeft: 80, paddingRight: 80 }}>

          {/* Eyebrow */}
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#A67C52",
              letterSpacing: "0.22em",
              marginBottom: 28,
            }}
          >
            PORTFOLIO · 2026
          </div>

          {/* Top accent line */}
          <div
            style={{
              width: 160,
              height: 3,
              background: "linear-gradient(90deg, #A67C52, #C4A882)",
              borderRadius: 2,
              marginBottom: 32,
            }}
          />

          {/* Name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#1C1C1E",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginBottom: 16,
            }}
          >
            Rithish Krishna A
          </div>

          {/* Role */}
          <div
            style={{
              fontSize: 28,
              fontWeight: 400,
              color: "#A67C52",
              letterSpacing: "0.01em",
              marginBottom: 24,
            }}
          >
            Full Stack &amp; AI Engineer
          </div>

          {/* Divider */}
          <div
            style={{
              width: 80,
              height: 2,
              background: "#A67C52",
              opacity: 0.5,
              borderRadius: 1,
              marginBottom: 24,
            }}
          />

          {/* Descriptor */}
          <div
            style={{
              fontSize: 18,
              fontWeight: 400,
              color: "#6B6B6B",
              marginBottom: 32,
            }}
          >
            Full Stack Development · AI / ML · Data Analytics · Generative AI
          </div>

          {/* Pills row */}
          <div style={{ display: "flex", gap: 12 }}>
            {["React · Next.js", "Python · LangGraph", "Gemini · Ollama"].map((pill) => (
              <div
                key={pill}
                style={{
                  padding: "8px 20px",
                  border: "1.5px solid #E8E6E1",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#6B6B6B",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom label */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 80,
            fontSize: 12,
            color: "#A67C52",
            opacity: 0.7,
          }}
        >
          github.com/Rithishkrish25
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 24,
            right: 80,
            fontSize: 12,
            color: "#A67C52",
            opacity: 0.7,
          }}
        >
          vkrithish25@gmail.com
        </div>

        {/* Bottom tint bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "linear-gradient(90deg, #A67C52, #C4A882)",
            opacity: 0.15,
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
