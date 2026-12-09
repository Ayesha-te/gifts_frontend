import { ImageResponse } from "next/og";

export const alt = "Hadiya – Thoughtful gifts delivered across Dubai, Sharjah and the UAE";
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #FBF7F2 0%, #F1D9D1 100%)",
          color: "#3A2436",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, color: "#B8935A", textTransform: "uppercase" }}>
          Dubai · Sharjah · All UAE
        </div>
        <div style={{ fontSize: 120, marginTop: 20 }}>Hadiya</div>
        <div style={{ fontSize: 48, marginTop: 10, fontStyle: "italic", color: "#C9877A" }}>
          Thoughtful gifts, beautifully delivered
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#7A6A70" }}>
          Birthday gifts · Flowers · Cakes · Hampers · Same-day delivery
        </div>
      </div>
    ),
    size,
  );
}
