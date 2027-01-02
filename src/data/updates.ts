import { ACTIVE_PROJECT } from "@/config";
import type { UpdateCategory } from "@/config/types";

export type { ProjectUpdateEntry, UpdateCategory } from "@/config/types";

export const UPDATE_CATEGORIES: readonly UpdateCategory[] = [
  "RERA & Legal",
  "Pricing & Brochure",
  "Site & Construction",
  "Location Infra",
] as const;

export const PROJECT_UPDATES = ACTIVE_PROJECT.updates;
