import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}. Logo: an M circled by an orange orbit, on a dark background.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link-preview cover: a large glowing orbit-logo tile on Charcoal, in the site palette. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#181818",
          backgroundImage:
            "radial-gradient(circle at 50% 46%, rgba(194,65,12,0.38) 0%, rgba(194,65,12,0.10) 28%, rgba(24,24,24,0) 52%), radial-gradient(rgba(214,201,184,0.10) 1.5px, rgba(24,24,24,0) 1.5px)",
          backgroundSize: "100% 100%, 32px 32px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 360,
            height: 360,
            borderRadius: 86,
            border: "6px solid #C2410C",
            background: "#181818",
            boxShadow: "0 0 70px 10px rgba(194,65,12,0.45), inset 0 0 60px rgba(194,65,12,0.25)",
          }}
        >
          <svg width="300" height="300" viewBox="2 2 60 60">
            <ellipse cx="32" cy="32" rx="27" ry="9" transform="rotate(-22 32 32)" fill="none" stroke="#C2410C" strokeWidth="3.5" />
            <path d="M20 45V20l12 14 12-14v25" fill="none" stroke="#181818" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 45V20l12 14 12-14v25" fill="none" stroke="#FDFBF7" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
            <g transform="rotate(-22 32 32)">
              <path d="M5 32a27 9 0 0 0 54 0" fill="none" stroke="#C2410C" strokeWidth="3.5" />
              <circle cx="59" cy="32" r="3.4" fill="#C2410C" />
            </g>
          </svg>
        </div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 34, fontWeight: 700, color: "#FDFBF7", letterSpacing: -0.5 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", marginTop: 6, fontSize: 24, color: "#D6C9B8" }}>
          {`${profile.role} · Mobile & Web · ${profile.location}`}
        </div>
      </div>
    ),
    size,
  );
}
