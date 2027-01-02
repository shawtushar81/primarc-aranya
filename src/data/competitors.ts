import { ACTIVE_PROJECT } from "@/config";

export type { CompetitorProject } from "@/config/types";

export const NEARBY_COMPETITORS = ACTIVE_PROJECT.competitors;
export const PRIMARC_AAHANA_COMPARISON = ACTIVE_PROJECT.sisterProjectComparison ?? {
  primary: {
    name: ACTIVE_PROJECT.project.name,
    wbrera: ACTIVE_PROJECT.project.wbreraNumber,
    location: ACTIVE_PROJECT.project.address.fullAddress,
    landArea: ACTIVE_PROJECT.project.landAreaNote,
    scale: `${ACTIVE_PROJECT.project.totalUnits} Apartments | ${ACTIVE_PROJECT.project.elevation}`,
    configurations: ACTIVE_PROJECT.project.configurations.map((c) => c.bhk).join(", "),
    possession: ACTIVE_PROJECT.project.expectedPossession,
    pricing: ACTIVE_PROJECT.siteConfig.startingPriceDisplay,
    bestFor: ACTIVE_PROJECT.project.name,
  },
  secondary: {
    name: "",
    wbrera: "",
    location: "",
    landArea: "",
    scale: "",
    configurations: "",
    possession: "",
    pricing: "Price on Request",
    bestFor: "",
  },
};
// Backwards-compatible alias for legacy imports
export const PRIMARC_AAHANA_COMPARISON_LEGACY = {
  aaranya: PRIMARC_AAHANA_COMPARISON.primary,
  aahana: PRIMARC_AAHANA_COMPARISON.secondary,
};
