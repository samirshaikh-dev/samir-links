import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { profile, primaryCta } = siteConfig;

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
          backgroundColor: "#26070d",
          backgroundImage:
            "radial-gradient(circle at 15% 18%, rgba(212, 175, 55, 0.22), transparent 45%), radial-gradient(circle at 85% 80%, rgba(140, 28, 46, 0.6), transparent 55%)",
          color: "#fff8ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "999px",
              border: "2px solid rgba(245, 208, 97, 0.7)",
              backgroundColor: "#4a0c17",
              color: "#f5d061",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 700,
            }}
          >
            {profile.initials || "SS"}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "42px", fontWeight: 700, lineHeight: 1.15 }}>
              {profile.name}
            </div>
            <div style={{ fontSize: "24px", color: "#f0dec2", marginTop: "6px" }}>
              {profile.title}
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: "44px",
            fontWeight: 700,
            lineHeight: 1.25,
            maxWidth: "960px",
            color: "#fff8ec",
          }}
        >
          {profile.valueProposition}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212, 175, 55, 0.35)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#f0dec2",
          }}
        >
          <span>{siteConfig.siteUrl.replace("https://", "")}</span>
          <span
            style={{
              backgroundColor: "#e5b842",
              color: "#3b0811",
              padding: "10px 22px",
              borderRadius: "12px",
              fontWeight: 700,
            }}
          >
            {primaryCta.label}
          </span>
        </div>
      </div>
    ),
    size
  );
}
