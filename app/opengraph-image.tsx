import { ImageResponse } from "next/og";
import { loadOgFonts, ogPortrait } from "@/lib/og-assets";
import { site } from "@/lib/site";

export const alt = `${site.name}, Flutter Developer in Bengaluru: photo with highlights (2.5+ years, 2,000+ ERP users, 10K+ downloads)`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const highlights = [
  { value: "2.5+", label: "years in production" },
  { value: "2,000+", label: "ERP users" },
  { value: "10K+", label: "Play Store downloads" },
  { value: "Android · iOS · Web", label: "one Flutter codebase" },
];

/** Social preview card, generated once at build time. */
export default async function OpengraphImage() {
  const fonts = await loadOgFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#070b14",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(79,195,247,0.30), transparent 42%), radial-gradient(circle at 6% 100%, rgba(129,140,248,0.20), transparent 40%)",
          color: "#e8eef8",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                backgroundImage: "linear-gradient(135deg, #4fc3f7, #1565c0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontFamily: "Bricolage",
                fontWeight: 800,
                color: "#04121f",
              }}
            >
              AJ
            </div>
            <div style={{ fontSize: 26, color: "#9aa8bf" }}>Portfolio</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(140,170,220,0.3)",
              fontSize: 22,
              color: "#c9d4e5",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#34d399" }} />
            Open to new roles
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontFamily: "Bricolage", fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
              {site.name}
            </div>
            <div style={{ fontSize: 38, marginTop: 22, color: "#4fc3f7", fontWeight: 600 }}>
              Flutter Developer · Bengaluru, India
            </div>
            <div style={{ fontSize: 25, marginTop: 14, color: "#9aa8bf" }}>
              Clean Architecture · BLoC · Firebase · Offline-first
            </div>
          </div>
          <img
            src={ogPortrait}
            alt=""
            width={220}
            height={220}
            style={{ borderRadius: 999, border: "6px solid rgba(79,195,247,0.55)", objectFit: "cover" }}
          />
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {highlights.map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                borderRadius: 18,
                border: "1px solid rgba(140,170,220,0.22)",
                backgroundColor: "rgba(14,23,41,0.75)",
              }}
            >
              <div style={{ fontSize: item.value.length > 8 ? 26 : 38, fontFamily: "Bricolage", fontWeight: 800 }}>
                {item.value}
              </div>
              <div style={{ fontSize: 19, color: "#9aa8bf", marginTop: 6 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
