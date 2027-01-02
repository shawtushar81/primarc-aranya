import { ImageResponse } from "next/og";
import { ACTIVE_PROJECT } from "@/config";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  const { theme } = ACTIVE_PROJECT;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.primary,
          padding: "14px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `3px solid ${theme.accent}`,
            color: theme.accent,
            fontFamily: "Georgia, serif",
          }}
        >
          <span
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "0.04em",
              lineHeight: 1,
            }}
          >
            {theme.monogram}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
