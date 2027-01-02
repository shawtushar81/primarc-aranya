import type { MetadataRoute } from "next";
import { ACTIVE_PROJECT } from "@/config";

export default function manifest(): MetadataRoute.Manifest {
  const { project, theme } = ACTIVE_PROJECT;
  return {
    name: `${project.name} — ${project.address.locality}, ${project.address.city}`,
    short_name: project.name,
    description: `${project.name} (${project.alternateSpelling}) — ${project.address.fullAddress}. WBRERA: ${project.wbreraNumber}.`,
    start_url: "/",
    display: "standalone",
    background_color: theme.surface,
    theme_color: theme.primary,
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
