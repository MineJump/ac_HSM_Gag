import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bewusst generisch/nuechtern (Immobilienportal-Optik) - der Twist darf
// beim Teilen des Links nicht vorab sichtbar sein.
export function renderListingPreviewImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: "#f3f4f6",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#6b7280" }}>
          Wohnungsanzeigen &gt; München &gt; Maxvorstadt
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 56, color: "#111827", fontWeight: 700 }}>
            Schellingstraße, München
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#374151" }}>
            1 Zimmer · Altbau · 500 € Warmmiete
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#9ca3af" }}>
          Ab sofort verfügbar
        </div>
      </div>
    ),
    { ...size },
  );
}
