import { PRIMARC_AARANYA_CONFIG } from "@/config/projects/primarc-aaranya";
import type { ProjectConfig } from "@/config/types";

export const PROJECT_REGISTRY: Record<string, ProjectConfig> = {
  [PRIMARC_AARANYA_CONFIG.slug]: PRIMARC_AARANYA_CONFIG,
};

const requestedSlug =
  process.env.NEXT_PUBLIC_PROJECT_SLUG?.trim() || "primarc-aaranya";

if (!Object.prototype.hasOwnProperty.call(PROJECT_REGISTRY, requestedSlug)) {
  const validSlugs = Object.keys(PROJECT_REGISTRY).join(", ");
  throw new Error(
    `[config] Unknown NEXT_PUBLIC_PROJECT_SLUG="${requestedSlug}". Registered projects: ${validSlugs}. Register your project in src/config/index.ts before building.`
  );
}

export const ACTIVE_PROJECT: ProjectConfig = PROJECT_REGISTRY[requestedSlug];
