import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-assets";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const fonts = await loadOgFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(135deg, #4fc3f7, #1565c0)",
          color: "#04121f",
          fontSize: 80,
          fontFamily: "Bricolage",
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        AJ
      </div>
    ),
    { ...size, fonts },
  );
}
