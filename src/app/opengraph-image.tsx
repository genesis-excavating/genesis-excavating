import { ImageResponse } from "next/og";

import { company } from "@/content/company";

export const alt = `${company.name} — excavation and demolition, Olympia to Everett`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card. Type-led rather than photographic — we have no photograph of
 * Genesis's own work, and a stock machine on a share card reads as a stock
 * machine. The trade is stated in full, per the brief.
 */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#221E1A",
          color: "#E8E4DC",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, letterSpacing: 2, color: "#8C8781" }}>
            GENESIS
          </div>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#8C8781" }}>
            EXCAVATION &amp; DEMOLITION
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 78, lineHeight: 1.05, fontWeight: 800 }}>
          Excavation and demolition, Olympia to Everett
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* The cut line. */}
          <div style={{ display: "flex", height: 3, backgroundColor: "#F17D04", width: 260 }} />
          <div style={{ display: "flex", marginTop: 24, fontSize: 34 }}>
            {company.phone.display}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
