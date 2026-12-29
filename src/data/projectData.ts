export interface UnitConfiguration {
  id: string;
  bhk: "3 BHK" | "3.5 BHK" | "4 BHK" | "4.5 BHK" | "5 BHK";
  reraCarpetSqm: string;
  reraCarpetSqft: string;
  portalListedAreaSqft: string;
  superBuiltUpSqft: string;
  priceStatus: string;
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

export const SITE_CONFIG = {
  // Replace these placeholders before deploying to Vercel
  domain: "https://primarcaaranyakasba.com",
  brandPortalName: "Primarc Aaranya Kasba — Independent Information Portal",
  partnerCompanyName: "Your Marketing Partner Name",
  wbreraAgentId: "WBRERA/A/KOL/202X/XXXXXX", // Add your valid WBRERA channel partner ID
  phoneDisplay: "+91 98XXX XXXXX",
  phoneHref: "+9198XXXXXXXX",
  whatsappNumber: "9198XXXXXXXX", // Country code + 10 digits, no '+' or spaces
  email: "info@yourdomain.com",
  youtubeWalkthroughId: "", // Add YouTube video ID once your review video is live
  ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  lastVerifiedDate: "2026-12-29",
} as const;

export const PROJECT_DATA = {
  name: "Primarc Aaranya",
  alternateSpelling: "Primarc Aranya",
  developer: "Primarc Projects (Primarc Group)",
  architect: "Salient Kolkata",
  architectNote:
    "Sustainability-led landscape and architectural planning highlighting retained trees, water features, and groundwater recharge.",
  wbreraNumber: "WBRERA/P/KOL/2026/005105",
  wbreraPortalUrl: "https://rera.wb.gov.in/",
  status: "New Launch / Under Construction",
  phases: "1 Phase",
  launchDate: "December 2026",
  expectedPossession: "November 2032",
  totalUnits: 275,
  elevation: "G+23 Storeys (23 Floors)",
  landAreaNote:
    "5.25 acres (per 99acres) / 9.26 acres (per Housing.com) — verify final sanctioned parcel size on WBRERA",
  towersNote:
    "2 Blocks (per Liyaans) / 4 Towers (per Housing.com) — verify sanctioned block count on WBRERA",
  pricingStatus:
    "Price on Request (Official launch price sheet not yet publicly published)",
  siteOfficeHours: "Mon–Sun: 9:00 AM – 5:00 PM",
  address: {
    street:
      "31/1, Narayan Chandra Chowdhury Road, Rathtala More, Bosepukur, Ward No. 91",
    locality: "Kasba",
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700042",
    country: "IN",
    fullAddress:
      "31/1, Narayan Chandra Chowdhury Road, Rathtala More, Bosepukur, Ward No. 91, Kasba, Kolkata, West Bengal 700042",
    // Verify exact pin coordinates on Google Maps before launch
    geo: {
      latitude: 22.5176,
      longitude: 88.3832,
    },
  },
  configurations: [
    {
      id: "3-bhk",
      bhk: "3 BHK",
      reraCarpetSqm: "1 variant (exact RERA carpet not yet published)",
      reraCarpetSqft: "Awaiting official sheet",
      portalListedAreaSqft: "~1,108 sq. ft.",
      superBuiltUpSqft: "1,870 – 2,100 sq. ft.",
      priceStatus: "Price on Request",
      idealFor:
        "Upgrading South Kolkata nuclear families seeking gated high-rise living near Ballygunge.",
      highlights: [
        "Vaastu-compliant layout design",
        "Entry-tier configuration in a 275-unit luxury high-rise",
        "Access to 30+ planned clubhouse & landscape amenities",
      ],
    },
    {
      id: "3-5-bhk",
      bhk: "3.5 BHK",
      reraCarpetSqm: "118.43 – 122.24 sq. m.",
      reraCarpetSqft: "~1,275 – 1,316 sq. ft.",
      portalListedAreaSqft: "~1,300 – 1,400 sq. ft.",
      superBuiltUpSqft: "Awaiting official sheet",
      priceStatus: "Price on Request",
      idealFor:
        "Professionals and business owners needing a dedicated home office or study room.",
      highlights: [
        "Published RERA carpet range: 118.43 – 122.24 sq. m.",
        "Flexible half-room for WFH studio, puja room, or guest alcove",
        "Rare mid-luxury configuration in the Kasba–Bosepukur micro-market",
      ],
    },
    {
      id: "4-bhk",
      bhk: "4 BHK",
      reraCarpetSqm: "135.83 – 155.80 sq. m.",
      reraCarpetSqft: "~1,462 – 1,677 sq. ft.",
      portalListedAreaSqft: "~1,400 – 1,600 sq. ft.",
      superBuiltUpSqft: "2,300 – 3,100 sq. ft.",
      priceStatus: "Price on Request",
      idealFor:
        "Multi-generational families looking for expansive living-dining zones near EM Bypass.",
      highlights: [
        "Published RERA carpet range: 135.83 – 155.80 sq. m.",
        "Wide super built-up spread (2,300 – 3,100 sq. ft.) across layout variants",
        "Strong cross-shop alternative to Urbana and Merlin Niyasa",
      ],
    },
    {
      id: "4-5-bhk",
      bhk: "4.5 BHK",
      reraCarpetSqm: "1 variant (exact RERA carpet not yet published)",
      reraCarpetSqft: "Awaiting official sheet",
      portalListedAreaSqft: "~1,600 – 1,800 sq. ft.",
      superBuiltUpSqft: "Awaiting official sheet",
      priceStatus: "Price on Request",
      idealFor:
        "Larger households requiring four full bedrooms plus a utility/study suite.",
      highlights: [
        "High-privacy upper-tier layout",
        "Positioned between standard 4 BHK and flagship 5 BHK residences",
        "Suited for long-term end-use buyers targeting 2032 possession",
      ],
    },
    {
      id: "5-bhk",
      bhk: "5 BHK",
      reraCarpetSqm: "1 variant (exact RERA carpet not yet published)",
      reraCarpetSqft: "Awaiting official sheet",
      portalListedAreaSqft: "~1,800 – 2,169 sq. ft.",
      superBuiltUpSqft: "~3,500 sq. ft.",
      priceStatus: "Price on Request",
      idealFor:
        "Bungalow-to-high-rise upgraders seeking flagship 3,500 sq. ft. scale in South Kolkata.",
      highlights: [
        "Flagship super built-up footprint (~3,500 sq. ft.)",
        "Elevated G+23 panoramic South Kolkata & EM Bypass views",
        "Limited inventory within the 275-apartment community",
      ],
    },
  ] as UnitConfiguration[],
  amenities: [
    {
      category: "Lifestyle & Community",
      items: [
        "Clubhouse",
        "Banquet Hall",
        "Cafeteria",
        "Gaming Zones",
        "Terrace Garden",
        "Landscaped Garden",
        "Natural Water Body",
      ],
    },
    {
      category: "Sports & Wellness",
      items: [
        "Gymnasium",
        "Badminton Court",
        "Yoga & Meditation Area",
        "Children's Play Area",
      ],
    },
    {
      category: "Design, Safety & Utilities",
      items: [
        "Vaastu-Compliant Layouts",
        "24x7 Water Supply",
        "Firefighting System",
        "Solid Waste Management & Disposal",
        "Street Lighting",
        "Transformer & Solar Energy Provisions",
      ],
    },
  ] as AmenityGroup[],
  connectivity: [
    {
      landmark: "Kasba Rathtala Mini-Bus Stand",
      category: "Road & Bus",
      distanceOrTime: "Adjacent to site",
      note: "Immediate public transit access right at Rathtala More",
    },
    {
      landmark: "Ballygunge Bijon Setu / Kasba Post Office More",
      category: "Road & Bus",
      distanceOrTime: "~3 mins",
      note: "Direct connector into Ballygunge & Gariahat",
    },
    {
      landmark: "Rashbehari Connector & EM Bypass (Ruby Crossing)",
      category: "Road & Bus",
      distanceOrTime: "~2 km",
      note: "Primary arterial link to Sector V, New Town, and Airport",
    },
    {
      landmark: "Hemanta Mukhopadhyay Metro Station (Orange Line)",
      category: "Metro & Rail",
      distanceOrTime: "~1.93 km",
      note: "Ruby Crossing metro interchange on New Garia–Airport corridor",
    },
    {
      landmark: "Ballygunge Junction Railway Station",
      category: "Metro & Rail",
      distanceOrTime: "~5 mins",
    },
    {
      landmark: "Dhakuria Railway Station",
      category: "Metro & Rail",
      distanceOrTime: "~7 mins",
    },
    {
      landmark: "Acropolis Mall (Rashbehari Avenue)",
      category: "Shopping",
      distanceOrTime: "~5 mins",
      note: "Retail, cinema, and dining hub",
    },
    {
      landmark: "South Point High School",
      category: "Education",
      distanceOrTime: "Short drive (Ballygunge / Kasba belt)",
    },
    {
      landmark: "Delhi Public School (DPS) Ruby Park",
      category: "Education",
      distanceOrTime: "Short drive (Kasba / Ruby belt)",
    },
    {
      landmark: "Narayana Hospital (RN Tagore Hospital, Mukundapur)",
      category: "Healthcare",
      distanceOrTime: "Accessible via EM Bypass",
    },
    {
      landmark: "Fortis Hospital, Anandapur",
      category: "Healthcare",
      distanceOrTime: "Accessible via EM Bypass",
    },
  ] as ConnectivityItem[],
  dataCaveats: [
    {
      title: "Land Area & Tower Count Variance Across Portals",
      detail:
        "Because Primarc Aaranya launched in December 2026, listing portals currently display conflicting acreage (5.25 acres on 99acres vs. 9.26 acres on Housing.com) and block counts (2 blocks vs. 4 towers). Always confirm the sanctioned plan under WBRERA/P/KOL/2026/005105.",
    },
    {
      title: "Pin Code Correction (700042, Not 713403)",
      detail:
        "Certain aggregator pages mistakenly tag the project with pin code 713403. The verified Kasba, Ward No. 91 site address carries Kolkata pin code 700042.",
    },
    {
      title: "Avoid Scraped Mumbai Listings",
      detail:
        "Some third-party sites erroneously display a Maharashtra RERA ID (P52000054344), Dec 2027 possession, and Byculla/BKC landmarks under the name 'Primarc Aranya'. The genuine Kolkata project is registered under WBRERA/P/KOL/2026/005105.",
    },
    {
      title: "Distinct from Primarc Aahana (Kasba)",
      detail:
        "Primarc Projects also launched Primarc Aahana in Kasba (WBRERA/P/KOL/2026/004104, 30 boutique 4–5.5 BHK units on 0.86 acres, possession 2031). Verify you are reviewing the Primarc Aaranya brochure before booking.",
    },
  ],
  honestAudit: {
    pros: [
      "Prime Rathtala More / Bosepukur location bridging Ballygunge (3–5 mins) and EM Bypass / Ruby Crossing (~2 km).",
      "Large-format 3 to 5 BHK configurations (including rare 3.5 & 4.5 BHK options) inside a modern G+23 gated community—rare in Kasba, which is mostly older G+4 standalone buildings.",
      "Proximity to Acropolis Mall (~5 mins), Hemanta Mukhopadhyay Orange Line Metro (~1.93 km), South Point School, and DPS Ruby Park.",
      "Sustainability-forward landscape vision led by Salient Kolkata (retained trees, natural water body, solar provisions).",
    ],
    consAndRisks: [
      "Long construction horizon: expected possession is November 2032 (~6 years from Dec 2026 launch), making it unsuitable for immediate move-in buyers.",
      "Rathtala More and Rashbehari Connector experience peak-hour traffic congestion; prospective buyers should test commute timings during weekday office hours.",
      "Official launch price sheet and unit-wise RERA carpet areas for 3, 4.5, and 5 BHK variants are still rolling out—request the stamped cost sheet and sanctioned WBRERA drawings before paying any EOI/booking amount.",
    ],
  },
} as const;
