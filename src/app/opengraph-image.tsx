import { ImageResponse } from "next/og";

export const alt = "Mebrat Matebie — Full-Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F1EA",
          color: "#161513",
          padding: "64px 72px",
          borderBottom: "14px solid #A4381B",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(22, 21, 19, 0.18)",
            paddingBottom: "24px",
            fontSize: 22,
            color: "#57524A",
          }}
        >
          <span>MEBRAT MATEBIE</span>
          <span>ADDIS ABABA · FULL-STACK SOFTWARE ENGINEER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Engineering dependable institutional systems &amp; editorial web platforms.
          </div>
          <div style={{ fontSize: 28, color: "#57524A", maxWidth: "880px" }}>
            TypeScript · React · Next.js · Node.js · Payload CMS · PostgreSQL &amp; MongoDB
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#A4381B",
            fontWeight: 600,
          }}
        >
          <span>Selected Case Studies · Architecture · CV</span>
          <span>github.com/21mebrat</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
