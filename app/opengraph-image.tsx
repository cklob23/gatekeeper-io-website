import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#04050A",
          color: "#E8F2FF",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(700px 420px at 85% 10%, rgba(255,43,214,0.22), transparent), radial-gradient(640px 400px at 8% 20%, rgba(0,229,255,0.2), transparent)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", fontSize: 36, fontWeight: 700 }}>
          Gatekeeper
          <span style={{ color: "#FF2BD6", marginLeft: 2 }}>IO</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 980 }}>
          <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.12 }}>
            AI does the heavy lifting.
          </div>
          <div style={{ fontSize: 42, fontWeight: 700, color: "#00E5FF", lineHeight: 1.12 }}>
            A real engineer signs off.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#A9B9D0" }}>
          {site.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
