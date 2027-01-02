import { ImageResponse } from "next/og";
import { ACTIVE_PROJECT } from "@/config";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const { project, theme } = ACTIVE_PROJECT;
const bhkSummary = project.configurations.map((c) => c.bhk.replace(" BHK", "")).join(", ");
const altShort = project.alternateSpelling.split(" ").pop() ?? project.alternateSpelling;
const shortPossession = project.expectedPossession
  .replace("November", "Nov")
  .replace("December", "Dec")
  .replace("September", "Sep")
  .replace("October", "Oct");

export const alt = `${project.name} (${altShort}) — ${bhkSummary} BHK Residences in ${project.address.locality}, ${project.address.city} | ${project.wbreraNumber}`;

export default function OpenGraphImage() {
  const bhkListText =
    bhkSummary.lastIndexOf(", ") >= 0
      ? `${bhkSummary.slice(0, bhkSummary.lastIndexOf(", "))} & ${bhkSummary.slice(bhkSummary.lastIndexOf(", ") + 2)}`
      : bhkSummary;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: theme.primary,
          padding: "56px 68px",
          color: theme.surface,
          border: `10px solid ${theme.accent}`,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.24em",
              color: theme.accentLight,
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            Independent Information Portal
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: `2px solid ${theme.accent}`,
              backgroundColor: theme.primaryDeep,
              padding: "10px 20px",
              fontSize: 20,
              fontFamily: "monospace",
              color: theme.surface,
              letterSpacing: "0.06em",
            }}
          >
            {project.wbreraNumber}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1020px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.05,
              fontWeight: 600,
              letterSpacing: "0.03em",
              color: theme.surface,
            }}
          >
            {project.name.toUpperCase()} ({altShort.toUpperCase()})
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.35,
              color: theme.surfaceDark,
              fontFamily: "sans-serif",
              fontWeight: 400,
            }}
          >
            {bhkListText} BHK Residences &bull; Rathtala More, {project.address.locality},{" "}
            {project.address.city}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px solid ${theme.accent}`,
            paddingTop: "26px",
            width: "100%",
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              color: theme.accentLight,
              letterSpacing: "0.04em",
            }}
          >
            {project.elevation.split(" (")[0]} | {project.totalUnits} Units |{" "}
            {shortPossession} Possession
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              color: theme.surface,
              opacity: 0.85,
            }}
          >
            {project.address.city} {project.address.postalCode}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
