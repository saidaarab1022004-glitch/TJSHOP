import { ImageResponse } from "next/og";

export const alt = "TJ Store";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview image (Facebook, WhatsApp, etc.) in the brand colors. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0f6b4f", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="140" height="140" viewBox="0 0 48 48">
            <g fill="#ffffff"><rect x="9" y="9" width="30" height="30" rx="5" /><rect x="9" y="9" width="30" height="30" rx="5" transform="rotate(45 24 24)" /></g>
            <circle cx="24" cy="24" r="12.5" fill="none" stroke="#f59e0b" strokeWidth="1.6" />
          </svg>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>TJ Store</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 44, color: "#fcd34d", fontWeight: 700 }}>Cash on delivery · Every city in Morocco</div>
        <div style={{ marginTop: 16, fontSize: 32, opacity: 0.85 }}>Electronics · Perfumes · Fashion · Home · Beauty</div>
      </div>
    ),
    size,
  );
}
