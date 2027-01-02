import type { ProjectConfig } from "@/config/types";

/**
 * BLANK WHITE-LABEL PROJECT TEMPLATE
 * Copy via `npm run project:new -- <your-slug>` and replace EVERY `TODO_REPLACE_*`
 * value using strictly verified WBRERA filings and developer documents.
 */
export const TEMPLATE_PROJECT_CONFIG: ProjectConfig = {
  slug: "TODO_REPLACE_SLUG",
  siteConfig: {
    domain: "https://TODO_REPLACE_DOMAIN.com",
    brandPortalName: "TODO_REPLACE_PROJECT_NAME — Independent Information Portal",
    partnerCompanyName: "TODO_REPLACE_PARTNER_COMPANY",
    wbreraAgentId: "TODO_REPLACE_WBRERA_AGENT_ID",
    phoneDisplay: "TODO_REPLACE_PHONE_DISPLAY",
    phoneHref: "TODO_REPLACE_PHONE_HREF",
    whatsappNumber: "TODO_REPLACE_WHATSAPP_DIGITS",
    email: "TODO_REPLACE_EMAIL",
    youtubeWalkthroughId: "",
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
    lastVerifiedDate: "TODO_REPLACE_YYYY_MM_DD",
    officialPricingReleased: false,
    lastPriceUpdatedDate: "TODO_REPLACE_YYYY_MM_DD",
    startingPriceDisplay: "Price on Request",
    officialBrochurePath: "",
  },
  theme: {
    primary: "#1C2E3D",
    primaryDeep: "#101E29",
    primarySoft: "#284054",
    surface: "#F6F7F8",
    surfaceDark: "#E6E9EC",
    accent: "#B08D57",
    accentLight: "#CFAF7D",
    ink: "#1A1A1A",
    inkMuted: "#4E555C",
    monogram: "NP", // TODO_REPLACE_2_LETTER_MONOGRAM
    headingFontLabel: "Cormorant Garamond",
    bodyFontLabel: "Plus Jakarta Sans",
  },
  project: {
    name: "TODO_REPLACE_PROJECT_NAME",
    alternateSpelling: "TODO_REPLACE_ALT_SPELLING",
    shortLocalityLabel: "TODO_REPLACE_LOCALITY · TODO_REPLACE_CITY",
    developer: "TODO_REPLACE_DEVELOPER",
    architect: "TODO_REPLACE_ARCHITECT",
    architectNote: "TODO_REPLACE_VERIFIED_ARCHITECT_NOTE",
    wbreraNumber: "TODO_REPLACE_WBRERA_ID",
    wbreraPortalUrl: "https://rera.wb.gov.in/",
    status: "TODO_REPLACE_STATUS",
    phases: "TODO_REPLACE_PHASES",
    launchDate: "TODO_REPLACE_LAUNCH_DATE",
    expectedPossession: "TODO_REPLACE_POSSESSION_DATE",
    totalUnits: 0, // TODO_REPLACE_VERIFIED_UNIT_COUNT
    elevation: "TODO_REPLACE_ELEVATION",
    landAreaNote: "TODO_REPLACE_VERIFIED_LAND_AREA_NOTE",
    towersNote: "TODO_REPLACE_VERIFIED_TOWERS_NOTE",
    pricingStatus: "Price on Request",
    siteOfficeHours: "TODO_REPLACE_OFFICE_HOURS",
    address: {
      street: "TODO_REPLACE_STREET_ADDRESS",
      locality: "TODO_REPLACE_LOCALITY",
      city: "TODO_REPLACE_CITY",
      state: "TODO_REPLACE_STATE",
      postalCode: "TODO_REPLACE_PIN_CODE",
      country: "IN",
      fullAddress: "TODO_REPLACE_FULL_VERIFIED_ADDRESS",
      geo: {
        latitude: 0, // TODO_REPLACE_LATITUDE
        longitude: 0, // TODO_REPLACE_LONGITUDE
      },
    },
    configurations: [
      {
        id: "3-bhk",
        bhk: "3 BHK",
        reraCarpetSqm: "TODO_REPLACE_RERA_CARPET_SQM",
        reraCarpetSqft: "TODO_REPLACE_RERA_CARPET_SQFT",
        portalListedAreaSqft: "TODO_REPLACE_PORTAL_AREA",
        superBuiltUpSqft: "TODO_REPLACE_SBUA",
        priceStatus: "Price on Request",
        idealFor: "TODO_REPLACE_BUYER_FIT",
        highlights: ["TODO_REPLACE_HIGHLIGHT"],
      },
    ],
    amenities: [
      {
        category: "TODO_REPLACE_AMENITY_CATEGORY",
        items: ["TODO_REPLACE_AMENITY_ITEM"],
      },
    ],
    connectivity: [
      {
        landmark: "TODO_REPLACE_LANDMARK",
        category: "Metro & Rail",
        distanceOrTime: "TODO_REPLACE_DISTANCE_OR_TIME",
      },
    ],
    dataCaveats: [
      {
        title: "TODO_REPLACE_CAVEAT_TITLE",
        detail: "TODO_REPLACE_VERIFIED_CAVEAT_DETAIL",
      },
    ],
    honestAudit: {
      pros: ["TODO_REPLACE_VERIFIED_PRO"],
      consAndRisks: ["TODO_REPLACE_VERIFIED_RISK"],
    },
  },
  images: {
    hero: {
      src: "/images/TODO_REPLACE_HERO.webp",
      alt: "TODO_REPLACE_HERO_ALT",
      caption: "Project Render (Artistic Impression) — Verify sanctioned plans on WBRERA.",
    },
    interior: {
      src: "/images/TODO_REPLACE_INTERIOR.jpg",
      alt: "TODO_REPLACE_INTERIOR_ALT",
      caption: "Illustrative Interior Concept (Artistic Impression).",
    },
    courtyard: {
      src: "/images/TODO_REPLACE_COURTYARD.jpg",
      alt: "TODO_REPLACE_COURTYARD_ALT",
      caption: "Project Render (Artistic Impression).",
    },
  },
  mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=TODO_REPLACE_ADDRESS",
  disclaimer: {
    role: "Authorized Marketing Partner / Independent Information Portal",
    text: "TODO_REPLACE_DISCLAIMER_TEXT",
  },
  navItems: [
    { label: "Price List", href: "/price-list", description: "Unit-wise sizes and budget planner" },
    { label: "Floor Plans", href: "/floor-plans", description: "Interactive layout specs" },
    { label: "Location", href: "/location", description: "Map facade and commute matrix" },
    { label: "WBRERA", href: "/rera-specifications", description: "Official RERA verification" },
    { label: "Compare", href: "/compare", description: "Peer project comparisons" },
    { label: "Site Visit", href: "/site-visit", description: "Book a guided visit" },
    { label: "Updates", href: "/updates", description: "Verified update log" },
  ],
  paidLanding: {
    slug: "TODO_REPLACE_LP_SLUG",
    heroHeadline: "TODO_REPLACE_LP_HEADLINE",
    proofPills: ["TODO_REPLACE_PILL_1", "TODO_REPLACE_PILL_2"],
    preselectParamName: "bhk",
    connectivityCount: 6,
  },
  competitors: [],
  nearbyMatrixSlug: "TODO_REPLACE_SLUG-vs-nearby-projects",
  nearbyMatrixMeta: {
    seoTitle: "TODO_REPLACE_NEARBY_MATRIX_TITLE",
    seoDescription: "TODO_REPLACE_NEARBY_MATRIX_DESCRIPTION",
    seoKeywords: [],
    title: "TODO_REPLACE_NEARBY_MATRIX_HEADING",
    subtitle: "TODO_REPLACE_NEARBY_MATRIX_SUBTITLE",
    hubBadge: "Master Table",
    hubDistance: "TODO_REPLACE_MICRO_MARKET",
    hubTakeaway: "TODO_REPLACE_TAKEAWAY",
  },
  headToHeadComparisons: [],
  blogPosts: [],
  faqs: [
    {
      question: "TODO_REPLACE_FAQ_QUESTION",
      answer: "TODO_REPLACE_VERIFIED_FAQ_ANSWER",
      pages: ["home", "rera"],
    },
  ],
  updates: [
    {
      id: "initial-filing",
      date: "TODO_REPLACE_YYYY_MM",
      category: "RERA & Legal",
      title: "TODO_REPLACE_UPDATE_TITLE",
      summary: "TODO_REPLACE_VERIFIED_UPDATE_SUMMARY",
      sourceNote: "Official RERA Filing",
    },
  ],
  siteMedia: [],
};
