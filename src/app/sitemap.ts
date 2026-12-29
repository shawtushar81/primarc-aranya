import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/projectData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const lastModified = new Date(SITE_CONFIG.lastVerifiedDate);

  // /thank-you is intentionally excluded (noindex, nofollow)
  const entries: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/price-list", changeFrequency: "weekly", priority: 0.9 },
    { path: "/floor-plans", changeFrequency: "monthly", priority: 0.9 },
    { path: "/rera-specifications", changeFrequency: "monthly", priority: 0.9 },
    { path: "/location", changeFrequency: "monthly", priority: 0.85 },
    { path: "/review", changeFrequency: "monthly", priority: 0.85 },
    {
      path: "/compare/primarc-aaranya-vs-primarc-aahana",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      path: "/compare/primarc-aaranya-vs-nearby-projects",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/blog/luxury-projects-near-acropolis-mall-kasba",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { path: "/faq", changeFrequency: "monthly", priority: 0.75 },
    { path: "/overview", changeFrequency: "monthly", priority: 0.75 },
    { path: "/residences", changeFrequency: "monthly", priority: 0.75 },
    { path: "/rera-compliance", changeFrequency: "monthly", priority: 0.7 },
    { path: "/enquire", changeFrequency: "monthly", priority: 0.7 },
    { path: "/disclaimer", changeFrequency: "yearly", priority: 0.4 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  ];

  return entries.map((entry) => ({
    url: entry.path === "" ? baseUrl : `${baseUrl}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
