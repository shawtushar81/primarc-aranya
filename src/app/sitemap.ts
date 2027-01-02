import type { MetadataRoute } from "next";
import { ACTIVE_PROJECT } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = ACTIVE_PROJECT.siteConfig.domain.replace(/\/$/, "");
  const lastModified = new Date(ACTIVE_PROJECT.siteConfig.lastVerifiedDate);

  // /thank-you and /lp/* are intentionally excluded (noindex, nofollow)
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
    { path: "/site-visit", changeFrequency: "monthly", priority: 0.85 },
    { path: "/updates", changeFrequency: "weekly", priority: 0.85 },
    { path: "/review", changeFrequency: "monthly", priority: 0.85 },
    { path: "/compare", changeFrequency: "monthly", priority: 0.85 },
    ...ACTIVE_PROJECT.headToHeadComparisons.map((c) => ({
      path: `/compare/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      path: `/compare/${ACTIVE_PROJECT.nearbyMatrixSlug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...ACTIVE_PROJECT.blogPosts.map((p) => ({
      path: `/blog/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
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
