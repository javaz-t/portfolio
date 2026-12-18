import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        AJ
      </div>
    ),
    size,
  );
}
