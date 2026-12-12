import { ImageResponse } from "next/og";
import { getSite } from "@/lib/api";

export const alt = "Sarthak Neupane — Developer, Designer, Creator, Traveler";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const { site, copy } = await getSite();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0f0f0f",
          color: "#f2efeb",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 6, color: "#f4584a" }}>
          {copy.hero.eyebrow.toUpperCase()}
        </div>
        <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.9, marginTop: 24 }}>{site.name.toUpperCase()}</div>
      </div>
    ),
    size,
  );
}
