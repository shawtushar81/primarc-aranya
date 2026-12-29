import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/projectData";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
