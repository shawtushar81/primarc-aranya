export interface UnitConfiguration {
  id: string;
  bhk: string;
  reraCarpetSqm: string;
  reraCarpetSqft: string;
  portalListedAreaSqft: string;
  superBuiltUpSqft: string;
  priceStatus: string;
  minPriceInr?: number;
  maxPriceInr?: number;
  priceDisplay?: string;
  paymentPlanSummary?: string;
  idealFor: string;
  highlights: string[];
}

export interface ConnectivityItem {
  landmark: string;
  category: "Metro & Rail" | "Road & Bus" | "Shopping" | "Education" | "Healthcare";
  distanceOrTime: string;
  note?: string;
}

export interface AmenityGroup {
  category: string;
  items: string[];
}

export interface CompetitorProject {
  slug: string;
  name: string;
  developer: string;
  microMarket: string;
  distanceFromAaranya: string;
  wbreraId: string;
  landAndScale: string;
  configurations: string;
  possessionTimeline: string;
  indicativePricing: string;
  positioningSummary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  pages: Array<"home" | "price" | "rera" | "compare">;
}

export type UpdateCategory =
  | "RERA & Legal"
  | "Pricing & Brochure"
  | "Site & Construction"
  | "Location Infra";

export interface ProjectUpdateEntry {
  id: string;
  date: string;
  category: UpdateCategory;
  title: string;
  summary: string;
  sourceNote: string;
}

export interface SitePhoto {
  src: string;
  alt: string;
  caption: string;
  capturedDate: string;
  locationTag: string;
}

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export interface ComparisonRowData {
  id: string;
  parameter: string;
  primaryValue: string;
  primarySubtext?: string;
  competitorValue: string;
  competitorSubtext?: string;
  highlightBadge?: string;
  isHighlighted?: boolean;
  linkBothAsWbrera?: boolean;
}

export interface HeadToHeadComparisonConfig {
  slug: string;
  hubBadge: string;
  hubDistance: string;
  hubTakeaway: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  articleHeadline: string;
  articleDescription: string;
  competitorName: string;
  framingTitle: string;
  framingParagraphs: string[];
  tableCaption: string;
  rows: ComparisonRowData[];
  choosePrimaryPoints: string[];
  chooseCompetitorPoints: string[];
  faqs: Array<{ question: string; answer: string }>;
  whatsappIntent: string;
  primaryCtaLabel?: string;
  whatsappCtaLabel?: string;
}

export interface BlogSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bullets?: Array<{ label: string; value: string }>;
}

export interface BlogPostConfig {
  slug: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  articleHeadline: string;
  articleDescription: string;
  intro: string;
  sections: BlogSection[];
  checklistTitle: string;
  checklist: Array<{ title: string; detail: string }>;
  spotlightTitle: string;
  spotlightSummary: string;
  spotlightHighlights: string[];
  relatedComparisonSlug?: string;
  relatedComparisonLabel?: string;
  relatedComparisonSummary?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

export interface SiteConfig {
  domain: string;
  brandPortalName: string;
  partnerCompanyName: string;
  wbreraAgentId: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  youtubeWalkthroughId: string;
  ga4MeasurementId: string;
  metaPixelId: string;
  lastVerifiedDate: string;
  officialPricingReleased: boolean;
  lastPriceUpdatedDate: string;
  startingPriceDisplay: string;
  officialBrochurePath: string;
}

export interface ProjectTheme {
  primary: string;
  primaryDeep: string;
  primarySoft: string;
  surface: string;
  surfaceDark: string;
  accent: string;
  accentLight: string;
  ink: string;
  inkMuted: string;
  monogram: string;
  headingFontLabel: string;
  bodyFontLabel: string;
}

export interface ProjectDetails {
  name: string;
  alternateSpelling: string;
  shortLocalityLabel: string;
  developer: string;
  architect: string;
  architectNote: string;
  wbreraNumber: string;
  wbreraPortalUrl: string;
  status: string;
  phases: string;
  launchDate: string;
  expectedPossession: string;
  totalUnits: number;
  elevation: string;
  landAreaNote: string;
  towersNote: string;
  pricingStatus: string;
  siteOfficeHours: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullAddress: string;
    geo: {
      latitude: number;
      longitude: number;
    };
  };
  configurations: UnitConfiguration[];
  amenities: AmenityGroup[];
  connectivity: ConnectivityItem[];
  dataCaveats: Array<{ title: string; detail: string }>;
  honestAudit: {
    pros: string[];
    consAndRisks: string[];
  };
}

export interface PaidLandingConfig {
  slug: string;
  heroHeadline: string;
  proofPills: string[];
  preselectParamName: string;
  connectivityCount: number;
}

export interface ProjectConfig {
  slug: string;
  siteConfig: SiteConfig;
  theme: ProjectTheme;
  project: ProjectDetails;
  images: {
    hero: { src: string; alt: string; caption: string };
    interior: { src: string; alt: string; caption: string };
    courtyard: { src: string; alt: string; caption: string };
  };
  mapsSearchUrl: string;
  disclaimer: {
    role: string;
    text: string;
  };
  navItems: readonly NavItem[];
  paidLanding: PaidLandingConfig;
  competitors: readonly CompetitorProject[];
  sisterProjectComparison?: {
    primary: {
      name: string;
      wbrera: string;
      location: string;
      landArea: string;
      scale: string;
      configurations: string;
      possession: string;
      pricing: string;
      bestFor: string;
    };
    secondary: {
      name: string;
      wbrera: string;
      location: string;
      landArea: string;
      scale: string;
      configurations: string;
      possession: string;
      pricing: string;
      bestFor: string;
    };
  };
  headToHeadComparisons: readonly HeadToHeadComparisonConfig[];
  nearbyMatrixSlug: string;
  nearbyMatrixMeta: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    hubBadge: string;
    hubDistance: string;
    hubTakeaway: string;
  };
  blogPosts: readonly BlogPostConfig[];
  faqs: readonly FaqItem[];
  updates: readonly ProjectUpdateEntry[];
  siteMedia: readonly SitePhoto[];
}
