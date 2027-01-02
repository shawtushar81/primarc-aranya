import { ImageResponse } from "next/og";
import { ACTIVE_PROJECT } from "@/config";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          border: `2px solid ${theme.accent}`,
          color: theme.accent,
          fontSize: 15,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
          letterSpacing: "0.02em",
        }}
      >
        {theme.monogram}
      </div>
    ),
    { ...size }
  );
}
