import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "#FDFBF7",
          color: "#181818",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="16" fill="#181818" />
            <path d="M11 45V19l9 13 9-13v26" fill="none" stroke="#FDFBF7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="44" cy="32" r="9" fill="none" stroke="#C2410C" strokeWidth="6" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700 }}>{profile.name}</div>
            <div style={{ fontSize: 24, color: "#78716C" }}>{`${profile.role} · ${profile.location}`}</div>
          </div>
        </div>
        <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1000 }}>
          {profile.headline}
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture"].map((t) => (
            <div
              key={t}
              style={{ fontSize: 22, padding: "10px 20px", borderRadius: 999, border: "2px solid #E7E2D9", background: "#FFFFFF00" }}
            >
              {t}
            </div>
          ))}
          <div style={{ fontSize: 22, padding: "10px 20px", borderRadius: 999, background: "#C2410C", color: "#FDFBF7" }}>
            Open to relocation
          </div>
        </div>
      </div>
    ),
    size,
  );
}
