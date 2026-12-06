import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}. MO monogram logo on a dark background.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link-preview cover: a large glowing MO tile on Charcoal, in the site palette. */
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
            background: "linear-gradient(160deg, #262626 0%, #181818 70%)",
            boxShadow: "0 0 70px 10px rgba(194,65,12,0.45), inset 0 0 60px rgba(194,65,12,0.25)",
          }}
        >
          <svg width="260" height="260" viewBox="8 6 48 52">
            <path
              d="M11 45V19l9 13 9-13v26"
              fill="none"
              stroke="#FDFBF7"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="44" cy="32" r="9" fill="none" stroke="#C2410C" strokeWidth="6" />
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
