import { ImageResponse } from "next/og";
import { SITE_NAME } from "./lib/site";

export const alt = `${SITE_NAME} – Build an ATS-friendly resume`;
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
          padding: "72px 80px",
          background: "#f5f4ed",
          color: "#151b26",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
          Resume<span style={{ color: "#c1441a" }}>Forge</span>
        </div>
        <div style={{ display: "flex", fontSize: 88, lineHeight: 1.02, letterSpacing: -3, maxWidth: 980 }}>
          Write a resume that makes it to a person
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#606060", fontFamily: "sans-serif" }}>
          Six field-specific templates · Live ATS score · Free, no account
        </div>
      </div>
    ),
    size,
  );
}
