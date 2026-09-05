import { ImageResponse } from "next/og";

import { company } from "@/content/company";
import { MARK_PATHS, MARK_VIEWBOX } from "@/components/media/logo-paths";

export const alt = `${company.name} — excavation, demolition and site prep across ${company.serviceArea.corridor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card. Type-led rather than photographic — we have no photograph of
 * Genesis's own work, and a stock machine on a share card reads as a stock
 * machine. The excavator mark and the trade in full, per the brief.
 *
 * This route prerenders at build time, so the font fetch happens once during
 * the build, not per request.
 */

const FILL = {
  accent: "#F17D04",
  mass: "#E8E4DC",
  notch: "#221E1A",
  ink: "#E8E4DC",
} as const;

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
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width={132} height={75} viewBox={MARK_VIEWBOX}>
            {MARK_PATHS.map((p, i) => (
              <path key={i} d={p.d} fill={FILL[p.role]} fillRule="nonzero" />
            ))}
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 1 }}>
              GENESIS
            </div>
            <div style={{ fontSize: 19, letterSpacing: 4, color: "#8C8781" }}>
              EXCAVATION &amp; DEMOLITION
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            lineHeight: 1.02,
            fontWeight: 800,
            letterSpacing: -1.5,
            maxWidth: 940,
          }}
        >
          We dig it out, take it down, and haul it away
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* The cut line. */}
          <div
            style={{ display: "flex", height: 3, backgroundColor: "#F17D04", width: 260 }}
          />
          <div style={{ display: "flex", marginTop: 22, fontSize: 32, color: "#E8E4DC" }}>
            {company.phone.display}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
