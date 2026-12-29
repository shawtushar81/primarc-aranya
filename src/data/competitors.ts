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

export const PRIMARC_AAHANA_COMPARISON = {
  aaranya: {
    name: "Primarc Aaranya",
    wbrera: "WBRERA/P/KOL/2026/005105",
    location:
      "31/1 Narayan Chandra Chowdhury Rd, Rathtala More, Kasba (700042)",
    landArea: "5.25 – 9.26 acres (portal variance; verify on WBRERA)",
    scale: "275 Apartments | G+23 Storeys",
    configurations: "3, 3.5, 4, 4.5 & 5 BHK",
    possession: "November 2032",
    pricing: "Price on Request",
    bestFor:
      "Families wanting a full-scale, 30+ amenity gated community with 3 to 5 BHK choices and longer construction-linked payment windows.",
  },
  aahana: {
    name: "Primarc Aahana",
    wbrera: "WBRERA/P/KOL/2026/004104",
    location: "Kasba, South Kolkata",
    landArea: "0.86 acres",
    scale: "30 Boutique Units | 1 Block",
    configurations: "4 BHK – 5.5 BHK",
    possession: "2031",
    pricing:
      "Starts ~₹4.69 Cr (indicative portal figure; confirm current sheet)",
    bestFor:
      "Ultra-low-density buyers seeking a boutique 30-family residential block with larger 4–5.5 BHK floorplates and slightly earlier possession.",
  },
} as const;

export const NEARBY_COMPETITORS: CompetitorProject[] = [
  {
    slug: "primarc-aahana",
    name: "Primarc Aahana",
    developer: "Primarc Projects",
    microMarket: "Kasba, South Kolkata",
    distanceFromAaranya: "Same Kasba belt",
    wbreraId: "WBRERA/P/KOL/2026/004104",
    landAndScale: "0.86 acres | 1 Block | 30 boutique units",
    configurations: "4 BHK – 5.5 BHK",
    possessionTimeline: "2031",
    indicativePricing: "Starts ~₹4.69 Cr (verify latest sheet)",
    positioningSummary:
      "Sister boutique luxury launch by the same developer; ultra-low density compared to Aaranya's 275-unit community scale.",
  },
  {
    slug: "ambuja-utpalaa",
    name: "Ambuja Utpalaa",
    developer: "Ambuja Neotia",
    microMarket: "East Kolkata Township (near EM Bypass)",
    distanceFromAaranya: "~1.1 km",
    wbreraId: "Verify current phase on WBRERA",
    landAndScale: "Large-format luxury residential development",
    configurations: "Large luxury apartments (verify latest inventory)",
    possessionTimeline: "Verify phase-wise schedule",
    indicativePricing: "Price on Request",
    positioningSummary:
      "Closest high-profile luxury competitor along the East Kolkata Township / EM Bypass edge.",
  },
  {
    slug: "merlin-niyasa",
    name: "Merlin Niyasa",
    developer: "Merlin Group",
    microMarket: "EM Bypass / South Kolkata corridor",
    distanceFromAaranya: "~2.5 km",
    wbreraId: "Verify on WBRERA",
    landAndScale: "High-rise luxury residential complex",
    configurations: "3.5 BHK – 4.5 BHK",
    possessionTimeline: "Verify latest RERA schedule",
    indicativePricing: "Price on Request",
    positioningSummary:
      "Direct configuration rival targeting South Kolkata buyers specifically searching for 3.5 BHK and 4.5 BHK layouts.",
  },
  {
    slug: "urbana-em-bypass",
    name: "Urbana",
    developer: "Bengal NRI Complex Ltd.",
    microMarket: "Anandapur, EM Bypass",
    distanceFromAaranya: "Short drive via Ruby Crossing",
    wbreraId: "Verify tower/phase on WBRERA",
    landAndScale: "Landmark integrated high-rise township",
    configurations: "3, 4 & 5 BHK luxury residences",
    possessionTimeline: "Ready / Phase-wise (verify tower)",
    indicativePricing: "Resale & select primary inventory",
    positioningSummary:
      "Established benchmark luxury township frequently compared with Aaranya by EM Bypass buyers weighing ready scale vs. new launch.",
  },
  {
    slug: "avidipta-phase-2",
    name: "Avidipta Phase 2",
    developer: "Bengal Peerless",
    microMarket: "Mukundapur / EM Bypass",
    distanceFromAaranya: "EM Bypass corridor",
    wbreraId: "Verify on WBRERA",
    landAndScale: "High-rise residential towers",
    configurations: "3 BHK – 5 BHK",
    possessionTimeline: "Verify current status",
    indicativePricing: "Price on Request",
    positioningSummary:
      "Comparable 3–5 BHK high-rise inventory along EM Bypass appealing to hospital and Sector V commuters.",
  },
  {
    slug: "godrej-blue",
    name: "Godrej Blue",
    developer: "Godrej Properties",
    microMarket: "South Kolkata (BL Saha / Tollygunge belt)",
    distanceFromAaranya: "South Kolkata cross-shopped rival",
    wbreraId: "Verify on WBRERA",
    landAndScale: "Branded luxury residential development",
    configurations: "3 BHK & 4 BHK",
    possessionTimeline: "Verify latest RERA schedule",
    indicativePricing: "Price on Request",
    positioningSummary:
      "Frequently cross-shopped national-developer alternative for South Kolkata luxury buyers comparing brand value vs. Kasba–EM Bypass access.",
  },
];
