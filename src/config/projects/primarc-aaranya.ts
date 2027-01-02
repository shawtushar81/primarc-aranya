import type { ProjectConfig } from "@/config/types";

export const PRIMARC_AARANYA_CONFIG: ProjectConfig = {
  slug: "primarc-aaranya",
  siteConfig: {
    domain: "https://primarcaaranyakasba.com",
    brandPortalName: "Primarc Aaranya Kasba — Independent Information Portal",
    partnerCompanyName: "Astittva Marketing",
    wbreraAgentId: "WBRERA/A/KOL/202X/XXXXXX", // Replace with your valid WBRERA channel partner ID
    phoneDisplay: "+91 99908 35836",
    phoneHref: "+919990835836",
    whatsappNumber: "919990835836", // Country code + 10 digits, no '+' or spaces
    email: "info@yourdomain.com",
    youtubeWalkthroughId: "",
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
    lastVerifiedDate: "2026-12-29",
    officialPricingReleased: false,
    lastPriceUpdatedDate: "2026-12-29",
    startingPriceDisplay: "Price on Request",
    officialBrochurePath: "",
  },
  theme: {
    primary: "#133128",
    primaryDeep: "#0c221b",
    primarySoft: "#1b4337",
    surface: "#f7f5f0",
    surfaceDark: "#ece8de",
    accent: "#b89552",
    accentLight: "#d2b47a",
    ink: "#1c1c1c",
    inkMuted: "#4a4a48",
    monogram: "PA",
    headingFontLabel: "Cormorant Garamond",
    bodyFontLabel: "Plus Jakarta Sans",
  },
  project: {
    name: "Primarc Aaranya",
    alternateSpelling: "Primarc Aranya",
    shortLocalityLabel: "Bosepukur · Kasba · Kolkata",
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
    ],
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
    ],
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
    ],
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
  },
  images: {
    hero: {
      src: "/images/primarc-aaranya-elevation.webp",
      alt: "Primarc Aaranya project elevation showing four bronze-toned towers paired by skybridges above a landscaped podium, swimming pool, and twin-fountain natural water body in Kasba, Kolkata",
      caption:
        "Project Render (Artistic Impression) — Primarc Aaranya elevation with skybridge-linked towers, landscaped podium, and water body. Final sanctioned layout subject to WBRERA.",
    },
    interior: {
      src: "/images/residence-interior.jpg",
      alt: "Illustrative interior concept of a sunlit living room featuring limestone walls, forest green accents, brushed brass lighting, and balcony canopy views",
      caption:
        "Illustrative Interior Concept (Artistic Impression) — Actual finishes and specifications as per official allotment agreement.",
    },
    courtyard: {
      src: "/images/primarc-aaranya-wide-view.jpg",
      alt: "Primarc Aaranya wide architectural view showcasing the podium amenities, central reflection water body with fountains, and surrounding green canopy in South Kolkata",
      caption:
        "Project Render (Artistic Impression) — Wide view highlighting the landscaped frontage, podium deck, and natural water body. Refer to WBRERA for sanctioned plans.",
    },
  },
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=31%2F1%20Narayan%20Chandra%20Chowdhury%20Road%20Rathtala%20More%20Bosepukur%20Kasba%20Kolkata%20700042",
  disclaimer: {
    role: "Authorized Marketing Partner / Independent Information Portal",
    text: "This website operates as an Authorized Marketing Partner / Independent Information Portal for Primarc Aaranya (WBRERA/P/KOL/2026/005105) and is not the official website of Primarc Projects (Primarc Group). All details are compiled for informational reference from verified registration data and published architectural/portal disclosures as of December 29, 2026. Images shown are artistic impressions and illustrative visualizations only. Primarc Aaranya pricing is listed strictly as Price on Request. Buyers are advised to independently verify all sanctioned plans, land area, tower counts, carpet areas, approvals, and payment terms on the official WBRERA website (rera.wb.gov.in) prior to making any purchase decision.",
  },
  navItems: [
    {
      label: "Price List",
      href: "/price-list",
      description: "Unit-wise RERA carpet, SBUA, Price on Request, and EMI estimator",
    },
    {
      label: "Floor Plans",
      href: "/floor-plans",
      description: "Interactive 3 to 5 BHK layout tabs and PDF blueprint unlock",
    },
    {
      label: "Location",
      href: "/location",
      description: "Click-to-load map facade, commute matrix, and site gallery",
    },
    {
      label: "WBRERA",
      href: "/rera-specifications",
      description: "WBRERA/P/KOL/2026/005105 verification, caveats, and amenities",
    },
    {
      label: "Compare",
      href: "/compare",
      description: "Head-to-head guides vs Aahana, Utpalaa, Niyasa, and Urbana",
    },
    {
      label: "Site Visit",
      href: "/site-visit",
      description: "Schedule a guided Rathtala More tour or video walkthrough",
    },
    {
      label: "Updates",
      href: "/updates",
      description: "Dated WBRERA, pricing status, and audit verification log",
    },
  ],
  paidLanding: {
    slug: "kasba-launch",
    heroHeadline:
      "Primarc Aaranya — 3, 3.5, 4, 4.5 & 5 BHK Luxury High-Rise at Rathtala More, Kasba",
    proofPills: [
      "G+23 Storeys",
      "275 Units",
      "5 Mins to Acropolis Mall",
      "Nov 2032 Possession",
    ],
    preselectParamName: "bhk",
    connectivityCount: 6,
  },
  sisterProjectComparison: {
    primary: {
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
    secondary: {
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
  },
  competitors: [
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
  ],
  nearbyMatrixSlug: "primarc-aaranya-vs-nearby-projects",
  nearbyMatrixMeta: {
    seoTitle:
      "Primarc Aaranya vs Nearby Projects (Utpalaa, Niyasa, Urbana, Avidipta, Godrej Blue)",
    seoDescription:
      "Compare Primarc Aaranya (Kasba 700042) against Primarc Aahana, Ambuja Utpalaa, Merlin Niyasa, Urbana, Avidipta Phase 2, and Godrej Blue using verified positioning and WBRERA prompts.",
    seoKeywords: [
      "Primarc Aaranya vs Ambuja Utpalaa",
      "Primarc Aaranya vs Merlin Niyasa",
      "Primarc Aaranya vs Urbana",
      "Primarc Aaranya vs Godrej Blue",
    ],
    title: "Primarc Aaranya vs Nearby Projects",
    subtitle:
      "Compare verified positioning, micro-market proximity, and configuration overlap without unverified third-party pricing estimates.",
    hubBadge: "Master Table",
    hubDistance: "Kasba & EM Bypass",
    hubTakeaway:
      "Benchmark Primarc Aaranya against all 6 tracked peers including Avidipta Phase 2 and Godrej Blue in one scannable matrix.",
  },
  headToHeadComparisons: [
    {
      slug: "primarc-aaranya-vs-primarc-aahana",
      hubBadge: "Sister Project Disambiguation",
      hubDistance: "Same Kasba belt",
      hubTakeaway:
        "Compare the 275-unit G+23 gated community (WBRERA/P/KOL/2026/005105) against Primarc's 30-unit boutique block (WBRERA/P/KOL/2026/004104).",
      seoTitle:
        "Primarc Aaranya vs Primarc Aahana (Kasba, Kolkata) — 2026 Comparison",
      seoDescription:
        "Side-by-side comparison of Primarc Aaranya (WBRERA/P/KOL/2026/005105, 275 units, G+23, 3–5 BHK, Nov 2032) vs Primarc Aahana (WBRERA/P/KOL/2026/004104, 30 boutique units, 4–5.5 BHK, 2031) in Kasba, Kolkata 700042.",
      seoKeywords: [
        "Primarc Aaranya vs Primarc Aahana",
        "Primarc Aahana WBRERA/P/KOL/2026/004104",
        "Primarc projects in Kasba 2026",
      ],
      eyebrow: "2026 Kasba Disambiguation Guide",
      title: "Primarc Aaranya vs Primarc Aahana",
      subtitle:
        "Two distinct 2026 Kasba launches by Primarc Projects with separate WBRERA registrations, unit counts, and buyer profiles. Compare them side by side before requesting brochures.",
      breadcrumbLabel: "Aaranya vs Aahana",
      articleHeadline:
        "Primarc Aaranya vs Primarc Aahana (Kasba, Kolkata) — 2026 Comparison",
      articleDescription:
        "Side-by-side WBRERA, scale, configuration, and possession comparison between Primarc Aaranya (Kasba, Kolkata 700042) and Primarc Aahana.",
      competitorName: "Primarc Aahana",
      framingTitle: "Why Buyers Frequently Confuse Aaranya & Aahana",
      framingParagraphs: [
        "Both Primarc Aaranya and Primarc Aahana are 2026 Kasba launches by Primarc Projects, which causes search listings and brokers to occasionally mix their brochures, prices, and unit counts.",
        "Always check the WBRERA ID before downloading floor plans: Primarc Aaranya is WBRERA/P/KOL/2026/005105 (275 apartments, G+23, 3–5 BHK, Nov 2032), whereas Primarc Aahana is WBRERA/P/KOL/2026/004104 (30 boutique units, 1 block, 4–5.5 BHK, 2031).",
      ],
      tableCaption:
        "Side-by-side comparison of Primarc Aaranya and Primarc Aahana in Kasba, Kolkata",
      rows: [
        {
          id: "wbrera",
          parameter: "WBRERA ID",
          primaryValue: "WBRERA/P/KOL/2026/005105",
          competitorValue: "WBRERA/P/KOL/2026/004104",
          highlightBadge: "Verify ID",
          isHighlighted: true,
          linkBothAsWbrera: true,
        },
        {
          id: "location",
          parameter: "Location",
          primaryValue:
            "31/1 Narayan Chandra Chowdhury Rd, Rathtala More, Kasba (700042)",
          competitorValue: "Kasba, South Kolkata",
        },
        {
          id: "land",
          parameter: "Land Area",
          primaryValue: "5.25 – 9.26 acres (portal variance; verify on WBRERA)",
          competitorValue: "0.86 acres",
        },
        {
          id: "scale",
          parameter: "Project Scale",
          primaryValue: "275 Apartments | G+23 Storeys",
          competitorValue: "30 Boutique Units | 1 Block",
        },
        {
          id: "configs",
          parameter: "Configurations",
          primaryValue: "3, 3.5, 4, 4.5 & 5 BHK",
          competitorValue: "4 BHK – 5.5 BHK",
        },
        {
          id: "possession",
          parameter: "Expected Possession",
          primaryValue: "November 2032",
          competitorValue: "2031",
        },
        {
          id: "pricing",
          parameter: "Pricing Status",
          primaryValue: "Price on Request",
          competitorValue:
            "Starts ~₹4.69 Cr (indicative portal figure; confirm current sheet)",
        },
        {
          id: "fit",
          parameter: "Ideal Buyer Fit",
          primaryValue:
            "Families wanting a full-scale, 30+ amenity gated community with 3 to 5 BHK choices and longer construction-linked payment windows.",
          competitorValue:
            "Ultra-low-density buyers seeking a boutique 30-family residential block with larger 4–5.5 BHK floorplates and slightly earlier possession.",
        },
      ],
      choosePrimaryPoints: [
        "You want a full-scale gated high-rise (275 Apartments | G+23 Storeys) with 30+ planned clubhouse and landscape amenities.",
        "You are comparing 3, 3.5, 4, 4.5 & 5 BHK configurations, especially 3 BHK or 3.5 BHK residences.",
        "A longer construction-linked payment window through November 2032 suits your cash-flow plan.",
      ],
      chooseCompetitorPoints: [
        "You prefer ultra-low density (30 Boutique Units | 1 Block on 0.86 acres) over a larger multi-hundred-unit society.",
        "You specifically need larger boutique 4 BHK – 5.5 BHK floorplates.",
        "You prefer a slightly earlier completion target (2031) and want to confirm its latest pricing sheet (Starts ~₹4.69 Cr indicative; confirm current sheet).",
      ],
      faqs: [
        {
          question:
            "How is Primarc Aaranya different from Primarc Aahana in Kasba?",
          answer:
            "Both are 2026 Kasba launches by Primarc Projects, but they serve different buyer profiles. Primarc Aaranya (WBRERA/P/KOL/2026/005105) is a larger 275-apartment G+23 gated community offering 3 to 5 BHK homes with Nov 2032 possession. Primarc Aahana (WBRERA/P/KOL/2026/004104) is a boutique 1-block project on 0.86 acres with only 30 ultra-low-density 4 to 5.5 BHK units and 2031 expected completion.",
        },
        {
          question: "Which project has a lower entry configuration?",
          answer:
            "Primarc Aaranya offers 3 BHK and 3.5 BHK apartments alongside 4, 4.5, and 5 BHK layouts, whereas Primarc Aahana starts at 4 BHK up to 5.5 BHK.",
        },
        {
          question: "Which WBRERA number belongs to Primarc Aaranya?",
          answer:
            "WBRERA/P/KOL/2026/005105 belongs to Primarc Aaranya (Rathtala More, Kasba 700042). WBRERA/P/KOL/2026/004104 belongs to Primarc Aahana.",
        },
      ],
      whatsappIntent:
        "side-by-side floor plans for Primarc Aaranya and Primarc Aahana",
      whatsappCtaLabel: "Compare Both Plans on WhatsApp",
    },
    {
      slug: "primarc-aaranya-vs-ambuja-utpalaa",
      hubBadge: "Closest Peer",
      hubDistance: "~1.1 km apart",
      hubTakeaway:
        "Weigh Rathtala More / Ballygunge centrality in Kasba against East Kolkata Township positioning near EM Bypass.",
      seoTitle:
        "Primarc Aaranya vs Ambuja Utpalaa (Kasba vs East Kolkata Township)",
      seoDescription:
        "Compare Primarc Aaranya (WBRERA/P/KOL/2026/005105, Rathtala More, Kasba 700042) vs Ambuja Utpalaa by Ambuja Neotia (~1.1 km) — location, verified scale, and WBRERA verification notes.",
      seoKeywords: [
        "primarc aaranya vs ambuja utpalaa",
        "kasba vs east kolkata township luxury flats",
        "Ambuja Utpalaa vs Primarc Aaranya",
      ],
      eyebrow: "Kasba vs East Kolkata Township",
      title: "Primarc Aaranya vs Ambuja Utpalaa",
      subtitle:
        "Comparing two luxury addresses located roughly 1.1 km apart — inner Kasba / Ballygunge accessibility versus East Kolkata Township / EM Bypass positioning.",
      breadcrumbLabel: "Aaranya vs Ambuja Utpalaa",
      articleHeadline:
        "Primarc Aaranya vs Ambuja Utpalaa (Kasba, Kolkata 700042)",
      articleDescription:
        "Unbiased comparison between Primarc Aaranya (WBRERA/P/KOL/2026/005105, Kolkata 700042) and Ambuja Utpalaa (~1.1 km).",
      competitorName: "Ambuja Utpalaa",
      framingTitle: "How Close Are They & What Really Differs?",
      framingParagraphs: [
        "Primarc Aaranya (Rathtala More, Bosepukur, Kasba 700042) and Ambuja Utpalaa (East Kolkata Township near EM Bypass) sit just ~1.1 km apart, making them natural shortlist rivals for South-East Kolkata homebuyers.",
        "The primary decision comes down to micro-market feel and timeline transparency: Aaranya puts you closer to inner Ballygunge (Bijon Setu ~3 mins, Ballygunge Stn ~5 mins) and Acropolis Mall (~5 mins) inside a clearly quantified 275-unit G+23 single-phase launch (WBRERA/P/KOL/2026/005105), while Ambuja Utpalaa reflects Ambuja Neotia's East Kolkata Township / EM Bypass corridor appeal.",
      ],
      tableCaption:
        "Side-by-side comparison of Primarc Aaranya and Ambuja Utpalaa",
      rows: [
        {
          id: "developer",
          parameter: "Developer",
          primaryValue: "Primarc Projects (Primarc Group)",
          competitorValue: "Ambuja Neotia",
        },
        {
          id: "microMarket",
          parameter: "Micro-Market",
          primaryValue: "Rathtala More, Bosepukur, Kasba (700042)",
          competitorValue: "East Kolkata Township (near EM Bypass) (~1.1 km)",
          highlightBadge: "~1.1 km Apart",
          isHighlighted: true,
        },
        {
          id: "wbrera",
          parameter: "WBRERA ID",
          primaryValue: "WBRERA/P/KOL/2026/005105",
          competitorValue: "Verify current phase on WBRERA",
        },
        {
          id: "scale",
          parameter: "Scale & Structure",
          primaryValue: "275 Apartments | G+23 Storeys (1 Phase)",
          competitorValue: "Large-format luxury residential development",
        },
        {
          id: "configs",
          parameter: "Configurations",
          primaryValue: "3, 3.5, 4, 4.5 & 5 BHK",
          competitorValue: "Large luxury apartments (verify latest inventory)",
        },
        {
          id: "possession",
          parameter: "Possession Timeline",
          primaryValue: "November 2032 (Launch: December 2026)",
          competitorValue: "Verify phase-wise schedule",
        },
        {
          id: "pricing",
          parameter: "Indicative Pricing",
          primaryValue: "Price on Request",
          competitorValue: "Price on Request",
        },
      ],
      choosePrimaryPoints: [
        "You prioritize proximity to Ballygunge (~3–5 mins), Acropolis Mall (~5 mins), and Kasba's established neighbourhood fabric.",
        "You want verified single-phase scale (275 apartments, G+23) with WBRERA/P/KOL/2026/005105 and 3 to 5 BHK options (including 3.5 & 4.5 BHK).",
        "A December 2026 launch with construction-linked milestones targeting November 2032 fits your buying horizon.",
      ],
      chooseCompetitorPoints: [
        "You prefer direct East Kolkata Township / EM Bypass corridor positioning over inner Rathtala More street frontage.",
        "You want to compare Ambuja Neotia's active phase inventory and delivery schedule directly on rera.wb.gov.in.",
        "You are evaluating alternate large-format luxury apartment layouts and want to benchmark both cost sheets side by side.",
      ],
      faqs: [
        {
          question: "How far is Primarc Aaranya from Ambuja Utpalaa?",
          answer:
            "Ambuja Utpalaa is situated approximately ~1.1 km from Primarc Aaranya (31/1, Narayan Chandra Chowdhury Road, Rathtala More, Kasba, Kolkata 700042).",
        },
        {
          question:
            "Which project has verified WBRERA and unit-count details published here?",
          answer:
            "Primarc Aaranya is verified under WBRERA/P/KOL/2026/005105 with 275 apartments across G+23 storeys (1 Phase) targeting November 2032 possession. For Ambuja Utpalaa, please verify current phase on WBRERA directly on rera.wb.gov.in.",
        },
        {
          question:
            "How should I compare pricing between Primarc Aaranya and Ambuja Utpalaa?",
          answer:
            "Both developments are listed here as Price on Request to avoid unverified estimates. Request official stamped cost sheets for your preferred configuration from each developer, comparing RERA carpet area, parking, floor rise, and payment schedules apples-to-apples.",
        },
      ],
      whatsappIntent:
        "side-by-side floor plans comparing Primarc Aaranya and Ambuja Utpalaa",
    },
    {
      slug: "primarc-aaranya-vs-merlin-niyasa",
      hubBadge: "3.5 & 4.5 BHK Overlap",
      hubDistance: "~2.5 km apart",
      hubTakeaway:
        "Compare direct half-bedroom layout overlap, published Aaranya RERA carpet ranges, and possession horizon planning.",
      seoTitle: "Primarc Aaranya vs Merlin Niyasa (3.5 & 4.5 BHK South Kolkata)",
      seoDescription:
        "Compare Primarc Aaranya (WBRERA/P/KOL/2026/005105, Kasba 700042) vs Merlin Niyasa by Merlin Group (~2.5 km) — 3.5 & 4.5 BHK overlap and published RERA carpet ranges.",
      seoKeywords: [
        "primarc aaranya vs merlin niyasa",
        "3.5 bhk 4.5 bhk luxury flats south kolkata",
        "Merlin Niyasa vs Primarc Aaranya",
      ],
      eyebrow: "3.5 BHK & 4.5 BHK Configuration Overlap",
      title: "Primarc Aaranya vs Merlin Niyasa",
      subtitle:
        "Comparing two South Kolkata / EM Bypass high-rises roughly 2.5 km apart that directly compete for 3.5 BHK and 4.5 BHK study-room buyers.",
      breadcrumbLabel: "Aaranya vs Merlin Niyasa",
      articleHeadline:
        "Primarc Aaranya vs Merlin Niyasa — 3.5 & 4.5 BHK Comparison",
      articleDescription:
        "Side-by-side comparison of Primarc Aaranya (WBRERA/P/KOL/2026/005105, Kolkata 700042) and Merlin Niyasa (~2.5 km) focusing on 3.5 & 4.5 BHK layouts.",
      competitorName: "Merlin Niyasa",
      framingTitle: "Why Half-Bedroom Buyers Cross-Shop Both Projects",
      framingParagraphs: [
        "Dedicated 3.5 BHK and 4.5 BHK layouts (providing a private WFH study, puja alcove, or guest room) remain relatively scarce in Kasba–EM Bypass luxury launches. That makes Primarc Aaranya and Merlin Niyasa (~2.5 km) direct rivals for hybrid-working and multi-generational South Kolkata families.",
        "On Primarc Aaranya, published RERA carpet ranges currently disclose 118.43 – 122.24 sq. m. (~1,275 – 1,316 sq. ft.) for 3.5 BHK and 135.83 – 155.80 sq. m. (~1,462 – 1,677 sq. ft.) for 4 BHK, alongside entry 3 BHK and flagship 5 BHK choices. For Merlin Niyasa, always confirm exact carpet sheets and delivery schedule directly on WBRERA before comparing effective per-sq-ft cost.",
      ],
      tableCaption:
        "Side-by-side comparison of Primarc Aaranya and Merlin Niyasa",
      rows: [
        {
          id: "developer",
          parameter: "Developer",
          primaryValue: "Primarc Projects (Primarc Group)",
          competitorValue: "Merlin Group",
        },
        {
          id: "microMarket",
          parameter: "Micro-Market",
          primaryValue: "Rathtala More, Kasba (700042)",
          competitorValue: "EM Bypass / South Kolkata corridor (~2.5 km)",
        },
        {
          id: "configs",
          parameter: "Configurations",
          primaryValue: "3, 3.5, 4, 4.5 & 5 BHK",
          competitorValue: "3.5 BHK – 4.5 BHK",
          highlightBadge: "Direct Overlap",
          isHighlighted: true,
        },
        {
          id: "carpet",
          parameter: "Published RERA Carpet",
          primaryValue: "3.5 BHK: 118.43 – 122.24 sq. m. (~1,275 – 1,316 sq. ft.)",
          primarySubtext: "4 BHK: 135.83 – 155.80 sq. m. (~1,462 – 1,677 sq. ft.)",
          competitorValue: "Verify unit-wise RERA carpet on rera.wb.gov.in",
        },
        {
          id: "scale",
          parameter: "Scale & Structure",
          primaryValue: "275 Apartments | G+23 Storeys",
          competitorValue: "High-rise luxury residential complex",
        },
        {
          id: "wbrera",
          parameter: "WBRERA ID",
          primaryValue: "WBRERA/P/KOL/2026/005105",
          competitorValue: "Verify on WBRERA",
        },
        {
          id: "possession",
          parameter: "Possession Timeline",
          primaryValue: "November 2032",
          competitorValue: "Verify latest RERA schedule",
        },
        {
          id: "pricing",
          parameter: "Indicative Pricing",
          primaryValue: "Price on Request",
          competitorValue: "Price on Request",
        },
      ],
      choosePrimaryPoints: [
        "You want the full 3 BHK to 5 BHK spectrum — including entry 3 BHK and flagship ~3,500 sq. ft. SBUA 5 BHK options.",
        "You value published RERA carpet figures for 3.5 BHK (118.43–122.24 sq. m.) and 4 BHK (135.83–155.80 sq. m.) alongside Salient Kolkata's landscape vision.",
        "Rathtala More's closer pull into Ballygunge and Acropolis Mall (~5 mins) matches your daily commute.",
      ],
      chooseCompetitorPoints: [
        "You specifically want to evaluate Merlin Group's execution and active 3.5 BHK / 4.5 BHK layout efficiency.",
        "You prefer comparing Merlin Niyasa's exact WBRERA completion timeline if you need handover sooner than November 2032.",
        "You want to benchmark unit-wise effective cost per RERA carpet sq. ft. across both official cost sheets.",
      ],
      faqs: [
        {
          question:
            "Do both Primarc Aaranya and Merlin Niyasa offer 3.5 BHK and 4.5 BHK apartments?",
          answer:
            "Yes. Primarc Aaranya offers 3, 3.5, 4, 4.5, and 5 BHK residences, while Merlin Niyasa targets 3.5 BHK – 4.5 BHK buyers in the EM Bypass / South Kolkata corridor.",
        },
        {
          question:
            "What are the published RERA carpet areas at Primarc Aaranya?",
          answer:
            "Current disclosures list 118.43 – 122.24 sq. m. (~1,275 – 1,316 sq. ft.) for 3.5 BHK and 135.83 – 155.80 sq. m. (~1,462 – 1,677 sq. ft.) for 4 BHK. Exact RERA carpet areas for 3 BHK, 4.5 BHK, and 5 BHK await the official developer sheet.",
        },
        {
          question: "How far apart are Primarc Aaranya and Merlin Niyasa?",
          answer:
            "Merlin Niyasa lies approximately ~2.5 km from Primarc Aaranya in Bosepukur, Kasba (Kolkata 700042).",
        },
      ],
      whatsappIntent:
        "side-by-side floor plans comparing Primarc Aaranya and Merlin Niyasa",
    },
    {
      slug: "primarc-aaranya-vs-urbana-em-bypass",
      hubBadge: "New Launch vs Established",
      hubDistance: "Via Ruby Crossing",
      hubTakeaway:
        "Contrast an established Anandapur integrated township (resale/select inventory) with a Dec 2026 Kasba high-rise launch.",
      seoTitle:
        "Primarc Aaranya vs Urbana EM Bypass (New Launch vs Established Township)",
      seoDescription:
        "Compare Primarc Aaranya (WBRERA/P/KOL/2026/005105, Dec 2026 Kasba 700042 launch, Nov 2032 possession) vs Urbana (Anandapur integrated township) — new launch vs established scale.",
      seoKeywords: [
        "primarc aaranya vs urbana em bypass",
        "new launch vs ready luxury township south kolkata",
        "Urbana Anandapur vs Primarc Aaranya",
      ],
      eyebrow: "New Launch vs Established Township",
      title: "Primarc Aaranya vs Urbana EM Bypass",
      subtitle:
        "Weighing a fresh December 2026 Kasba high-rise launch (Nov 2032 possession) against Anandapur's established integrated luxury township.",
      breadcrumbLabel: "Aaranya vs Urbana",
      articleHeadline:
        "Primarc Aaranya vs Urbana EM Bypass — New Launch vs Ready Township",
      articleDescription:
        "Comparison of Primarc Aaranya (WBRERA/P/KOL/2026/005105, Kasba, Kolkata 700042) versus Urbana in Anandapur, EM Bypass.",
      competitorName: "Urbana",
      framingTitle: "The Core Choice: Time Horizon vs Established Scale",
      framingParagraphs: [
        "Urbana in Anandapur is widely regarded as the established EM Bypass benchmark for large-scale high-rise living. Primarc Aaranya, situated a short drive away via Ruby Crossing at Rathtala More (Kasba 700042), enters as a brand-new December 2026 primary launch.",
        "This isn't purely a price or floorplate comparison — it's a cash-flow and move-in timing decision. Buyers needing near-term occupancy naturally gravitate toward ready/resale towers at Urbana, while end-users comfortable with a ~6-year construction-linked schedule targeting November 2032 look closely at Primarc Aaranya's fresh specifications and Kasba–Ballygunge centrality.",
      ],
      tableCaption:
        "Side-by-side comparison of Primarc Aaranya and Urbana EM Bypass",
      rows: [
        {
          id: "developer",
          parameter: "Developer",
          primaryValue: "Primarc Projects (Primarc Group)",
          competitorValue: "Bengal NRI Complex Ltd.",
        },
        {
          id: "microMarket",
          parameter: "Micro-Market",
          primaryValue: "Rathtala More, Kasba (700042)",
          competitorValue: "Anandapur, EM Bypass (Short drive via Ruby Crossing)",
        },
        {
          id: "status",
          parameter: "Lifecycle Stage",
          primaryValue: "New Launch / Under Construction (Dec 2026)",
          competitorValue: "Ready / Phase-wise (verify tower)",
          highlightBadge: "Key Trade-Off",
          isHighlighted: true,
        },
        {
          id: "scale",
          parameter: "Scale & Character",
          primaryValue: "275 Apartments | G+23 Storeys",
          competitorValue: "Landmark integrated high-rise township",
        },
        {
          id: "configs",
          parameter: "Configurations",
          primaryValue: "3, 3.5, 4, 4.5 & 5 BHK",
          competitorValue: "3, 4 & 5 BHK luxury residences",
        },
        {
          id: "possession",
          parameter: "Possession",
          primaryValue: "November 2032",
          competitorValue: "Ready / Phase-wise (verify tower)",
        },
        {
          id: "pricing",
          parameter: "Inventory / Pricing",
          primaryValue: "Price on Request",
          competitorValue: "Resale & select primary inventory",
        },
        {
          id: "wbrera",
          parameter: "WBRERA ID",
          primaryValue: "WBRERA/P/KOL/2026/005105",
          competitorValue: "Verify tower/phase on WBRERA",
        },
      ],
      choosePrimaryPoints: [
        "You prefer fresh primary launch inventory with a staggered construction-linked payment horizon up to November 2032.",
        "You want closer inner-city access to Rathtala More, Ballygunge (~3–5 mins), and Acropolis Mall (~5 mins).",
        "You want a more intimate 275-apartment community rather than a sprawling multi-phase integrated township.",
      ],
      chooseCompetitorPoints: [
        "You need ready-to-move or near-term occupancy rather than waiting until November 2032.",
        "You prefer inspecting finished towers, live community occupancy, and operational club facilities before purchasing.",
        "You specifically seek Anandapur's established township ecosystem and larger resale/primary tower choices.",
      ],
      faqs: [
        {
          question:
            "Should I pick a new launch like Primarc Aaranya or a ready township like Urbana?",
          answer:
            "Choose Primarc Aaranya (WBRERA/P/KOL/2026/005105) if you can plan for November 2032 possession with construction-linked milestones and prefer Kasba–Ballygunge access. Choose Urbana if immediate or near-term occupancy and inspecting a finished community matter more.",
        },
        {
          question: "How far is Primarc Aaranya from Urbana in Anandapur?",
          answer:
            "Urbana is located a short drive from Primarc Aaranya via Ruby Crossing (~2 km from Rathtala More) connecting onto EM Bypass toward Anandapur.",
        },
        {
          question:
            "Do GST implications differ between new launch and ready resale apartments?",
          answer:
            "Yes — under-construction primary apartments typically attract applicable GST, whereas completed ready-to-move resale units with a Completion Certificate generally do not. Always confirm current GST and West Bengal stamp duty slabs with your legal/tax advisor.",
        },
      ],
      whatsappIntent:
        "side-by-side floor plans comparing Primarc Aaranya and Urbana",
    },
  ],
  blogPosts: [
    {
      slug: "luxury-projects-near-acropolis-mall-kasba",
      label: "Luxury Projects Near Acropolis Mall",
      seoTitle:
        "New Luxury Projects Near Acropolis Mall & Kasba, Kolkata (2026–2027 Guide)",
      seoDescription:
        "Buyer's guide to 3, 4 & 5 BHK luxury apartments near Acropolis Mall, Rathtala More, and Hemanta Mukhopadhyay Metro in Kasba, Kolkata — featuring Primarc Aaranya, Primarc Aahana, Ambuja Utpalaa, and Merlin Niyasa.",
      seoKeywords: [
        "new luxury projects in Kasba Kolkata 2026",
        "4 BHK luxury flats near Acropolis Mall",
        "luxury apartments near Rathtala More",
        "flats near Hemanta Mukhopadhyay Metro",
      ],
      eyebrow: "Local Buyer Guide · Updated 2026-12-29",
      title: "New Luxury Projects Near Acropolis Mall & Kasba (2026–2027)",
      subtitle:
        "Evaluating gated 3, 4 & 5 BHK residences around Rathtala More, Rashbehari Connector, and Hemanta Mukhopadhyay Metro Station.",
      breadcrumbLabel: "Kasba Luxury Guide",
      articleHeadline:
        "New Luxury Projects Near Acropolis Mall & Kasba, Kolkata (2026–2027 Buyer Guide)",
      articleDescription:
        "Comprehensive local guide covering 3–5 BHK luxury launches near Rathtala More, Acropolis Mall, and Hemanta Mukhopadhyay Metro Station in Kasba, Kolkata 700042.",
      intro:
        "Homebuyers searching for new luxury projects in Kasba, Kolkata in 2026 and 2027 face a classic trade-off: inner Kasba and Bosepukur offer immediate access to Ballygunge, Acropolis Mall, and South Point School, yet most legacy supply consists of older G+4 standalone buildings. Modern gated high-rises with clubhouse amenities and basement parking remain scarce along the Rathtala More–EM Bypass link.",
      sections: [
        {
          heading:
            "Why Rathtala More & Hemanta Mukhopadhyay Metro Stand Out",
          paragraphs: [
            "The Orange Line's Hemanta Mukhopadhyay Metro Station (Ruby Crossing) and the Rashbehari Connector have tightened east–west links between South Kolkata, Sector V, and the Airport corridor. Projects positioned between Ballygunge Junction Railway Station and Ruby Crossing serve both established South Kolkata families and dual-income households working along EM Bypass.",
          ],
        },
        {
          heading:
            "Notable Alternatives to Cross-Shop Near Acropolis & EM Bypass",
          paragraphs: [
            "Primarc Aahana (WBRERA/P/KOL/2026/004104): Boutique Kasba sister launch with 30 ultra-low-density 4–5.5 BHK units and 2031 possession.",
            "Ambuja Utpalaa (East Kolkata Township, ~1.1 km from Aaranya): Large-format luxury development by Ambuja Neotia along the EM Bypass edge — verify active phase registrations on rera.wb.gov.in.",
            "Merlin Niyasa (EM Bypass / South Kolkata corridor, ~2.5 km from Aaranya): Contemporary high-rise targeting 3.5 BHK and 4.5 BHK buyers comparing study-room formats.",
          ],
        },
      ],
      checklistTitle: "Quick Verification Tips Before Shortlisting",
      checklist: [
        {
          title: "Confirm Pin Code 700042",
          detail:
            "Check that Kasba Ward No. 91 listings carry Kolkata pin code 700042 and match the registered site address on rera.wb.gov.in.",
        },
        {
          title: "Cross-Check WBRERA Registrations",
          detail:
            "Primarc Aaranya is registered under WBRERA/P/KOL/2026/005105. Verify every peer project's current phase ID directly on WBRERA before booking.",
        },
      ],
      spotlightTitle: "1. Primarc Aaranya (Rathtala More, Bosepukur)",
      spotlightSummary:
        "For buyers targeting 4 BHK luxury flats near Acropolis Mall or rare 3.5 / 4.5 BHK flexible floorplates, Primarc Aaranya by Primarc Projects (architect: Salient Kolkata) is the flagship December 2026 launch at 31/1, Narayan Chandra Chowdhury Road, Rathtala More, Kasba, Kolkata 700042.",
      spotlightHighlights: [
        "G+23 Storeys (23 Floors) · 275 apartments (1 Phase)",
        "3, 3.5, 4, 4.5 & 5 BHK configurations",
        "Acropolis Mall (~5 mins) & Metro (~1.93 km)",
        "Expected possession: November 2032",
      ],
      relatedComparisonSlug: "primarc-aaranya-vs-primarc-aahana",
      relatedComparisonLabel: "Primarc Aaranya vs Primarc Aahana",
      relatedComparisonSummary:
        "Compare the 275-unit G+23 enclave with Primarc's 30-unit boutique sister launch side by side.",
    },
    {
      slug: "kasba-ward-91-luxury-flats-buyer-guide",
      label: "Kasba Ward 91 Buyer Guide",
      seoTitle:
        "Kasba Ward 91 Luxury Flats Buyer Guide — 3.5 & 4.5 BHK, Bosepukur & Metro (2026)",
      seoDescription:
        "Hyper-local guide to 3.5 BHK & 4.5 BHK flats in Kasba Ward 91, Bosepukur new launches, South Point School catchment, and residences near Hemanta Mukhopadhyay Metro (Kolkata 700042).",
      seoKeywords: [
        "3.5 bhk flats in kasba kolkata",
        "4.5 bhk flats in kasba kolkata",
        "bosepukur kasba new launch projects",
        "new residential projects near south point school kolkata",
        "luxury flats near hemanta mukhopadhyay metro",
      ],
      eyebrow: "Hyper-Local Micro-Market Pillar · Kolkata 700042",
      title: "Kasba (Ward 91) Luxury Flats Buyer Guide",
      subtitle:
        "Evaluating Bosepukur new launches, 3.5 & 4.5 BHK study-room layouts, South Point School access, and Orange Line Metro connectivity.",
      breadcrumbLabel: "Kasba Ward 91 Guide",
      articleHeadline:
        "Kasba (Ward 91) Luxury Flats Buyer Guide: 3.5 & 4.5 BHK, Bosepukur & Metro Access",
      articleDescription:
        "Hyper-local micro-market buyer guide for Ward 91, Bosepukur, Kasba, Kolkata 700042 covering high-rise supply, commute matrix, and WBRERA due diligence.",
      intro:
        "Ward No. 91 in Kasba sits squarely between inner Ballygunge–Gariahat and the EM Bypass growth corridor. Understanding its shift toward gated high-rises helps buyers compare Bosepukur launches accurately.",
      sections: [
        {
          heading:
            "Why Kasba (Ward 91) Is Shifting from G+4 Buildings to Gated G+23 High-Rises",
          subheading: "The Rise of 3.5 BHK & 4.5 BHK Flexible Floorplates",
          paragraphs: [
            "For decades, buyers looking for bosepukur kasba new launch projects primarily encountered compact G+4 standalone buildings with limited parking, no landscaped podium, and minimal clubhouse infrastructure. As larger land parcels consolidate around Rathtala More and the Rashbehari Connector, institutional developers are introducing multi-amenity gated high-rises tailored for South Kolkata upgrading families.",
            "Demand for 3.5 BHK flats in Kasba Kolkata and 4.5 BHK flats in Kasba Kolkata reflects post-2020 living habits: hybrid-working professionals need a dedicated quiet study, while multi-generational families want a flexible puja, guest, or utility alcove without jumping all the way to a sprawling 5 BHK footprint.",
          ],
        },
        {
          heading: "Commute & Social Infrastructure Audit",
          paragraphs: [
            "Ward 91 bridges inner Ballygunge–Gariahat with the EM Bypass corridor. Buyers shortlisting new residential projects near South Point School Kolkata or luxury flats near Hemanta Mukhopadhyay Metro typically evaluate these verified anchors:",
          ],
          bullets: [
            { label: "Rathtala More Mini-Bus Stand", value: "Adjacent to site" },
            { label: "Ballygunge Bijon Setu / Kasba PO More", value: "~3 mins" },
            { label: "Acropolis Mall (Rashbehari Ave)", value: "~5 mins" },
            { label: "Ballygunge Junction Railway Stn", value: "~5 mins" },
            { label: "Hemanta Mukhopadhyay Metro (Orange Line)", value: "~1.93 km" },
            { label: "Ruby Crossing & EM Bypass", value: "~2 km" },
            { label: "South Point School & DPS Ruby Park", value: "Short drive" },
            { label: "RN Tagore & Fortis Hospitals", value: "Via EM Bypass" },
          ],
        },
      ],
      checklistTitle: "Due-Diligence Checklist for Kasba New Launches",
      checklist: [
        {
          title: "Verify the Exact WBRERA Registration ID",
          detail:
            "Always run the registration code on rera.wb.gov.in. For example, Primarc Aaranya is registered under WBRERA/P/KOL/2026/005105 — never rely on scraped Maharashtra or unrelated registration IDs shown on third-party aggregators.",
        },
        {
          title: "Confirm Kolkata Pin Code 700042",
          detail:
            "Ward No. 91 (Bosepukur / Kasba) carries Kolkata pin code 700042. Some portals erroneously publish wrong pin codes; verify the registered mouza, plot, and street address directly on WBRERA.",
        },
        {
          title: "Compare RERA Carpet vs Super Built-Up Area",
          detail:
            "Two apartments marketed with similar super built-up areas can differ noticeably in usable RERA carpet area. Request the sanctioned floor plan PDF before comparing per-sq-ft quotes.",
        },
        {
          title: "Test Peak-Hour Traffic at Rathtala More",
          detail:
            "Kasba's Rathtala More and the Rashbehari Connector experience weekday rush-hour congestion. Drive the exact school, metro, or Sector V route during office hours before committing.",
        },
      ],
      spotlightTitle: "Featured Ward 91 Launch: Primarc Aaranya",
      spotlightSummary:
        "31/1, Narayan Chandra Chowdhury Road, Rathtala More, Bosepukur, Ward No. 91, Kasba, Kolkata, West Bengal 700042.",
      spotlightHighlights: [
        "G+23 Storeys (23 Floors) · 275 Apartments",
        "3, 3.5, 4, 4.5 & 5 BHK · Nov 2032 Possession",
        "WBRERA/P/KOL/2026/005105",
      ],
      relatedComparisonSlug: "primarc-aaranya-vs-primarc-aahana",
      relatedComparisonLabel: "Comparing Aaranya vs Aahana?",
      relatedComparisonSummary:
        "Primarc Projects also launched the 30-unit boutique Primarc Aahana in Kasba. Compare both registrations, unit counts, and buyer fit side by side before requesting brochures.",
    },
  ],
  faqs: [
    {
      question:
        "Are Primarc Aaranya and Primarc Aranya the same project in Kasba, Kolkata?",
      answer:
        "Yes. The project is registered on WBRERA and major property portals as 'Primarc Aaranya', while some architectural briefs and buyer searches spell it 'Primarc Aranya'. Both refer to Primarc Projects' 275-unit G+23 residential development at 31/1 Narayan Chandra Chowdhury Road, Rathtala More, Kasba, Kolkata 700042.",
      pages: ["home", "rera"],
    },
    {
      question:
        "What is the official WBRERA registration number of Primarc Aaranya?",
      answer:
        "Primarc Aaranya is registered with the West Bengal Real Estate Regulatory Authority under registration number WBRERA/P/KOL/2026/005105. Note that some third-party portals mistakenly list a Maharashtra RERA ID (P52000054344) from scraped Mumbai data—always verify using WBRERA/P/KOL/2026/005105 on rera.wb.gov.in.",
      pages: ["home", "rera"],
    },
    {
      question:
        "What apartment configurations and sizes are available at Primarc Aaranya?",
      answer:
        "Primarc Aaranya offers 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, and 5 BHK apartments across G+23 floors. Published RERA carpet areas currently show 118.43–122.24 sq. m. (~1,275–1,316 sq. ft.) for 3.5 BHK and 135.83–155.80 sq. m. (~1,462–1,677 sq. ft.) for 4 BHK, with super built-up areas ranging from ~1,870 sq. ft. (3 BHK) up to ~3,500 sq. ft. (5 BHK).",
      pages: ["home", "price"],
    },
    {
      question:
        "What is the expected possession date for Primarc Aaranya?",
      answer:
        "Primarc Aaranya launched in December 2026 as a single-phase development, with expected possession scheduled for November 2032.",
      pages: ["home", "price", "rera"],
    },
    {
      question:
        "How is Primarc Aaranya different from Primarc Aahana in Kasba?",
      answer:
        "Both are 2026 Kasba launches by Primarc Projects, but they serve different buyer profiles. Primarc Aaranya (WBRERA/P/KOL/2026/005105) is a larger 275-apartment G+23 gated community offering 3 to 5 BHK homes with Nov 2032 possession. Primarc Aahana (WBRERA/P/KOL/2026/004104) is a boutique 1-block project on 0.86 acres with only 30 ultra-low-density 4 to 5.5 BHK units and 2031 expected completion.",
      pages: ["home", "compare"],
    },
    {
      question:
        "How far is Primarc Aaranya from Acropolis Mall and the Metro station?",
      answer:
        "Primarc Aaranya at Rathtala More is approximately 5 minutes from Acropolis Mall on Rashbehari Avenue, ~1.93 km from Hemanta Mukhopadhyay Metro Station (Orange Line at Ruby Crossing), ~2 km from EM Bypass, and ~5 minutes from Ballygunge Junction Railway Station.",
      pages: ["home"],
    },
    {
      question:
        "Why do property portals show different land areas and pin codes for Primarc Aaranya?",
      answer:
        "Because the project is a fresh December 2026 launch, listing aggregators currently have unverified entries—99acres lists 5.25 acres with pin code 700042, while Housing.com lists 9.26 acres and an erroneous pin code (713403). The correct Kolkata pin code for Ward No. 91, Kasba is 700042, and buyers should verify sanctioned land and tower counts directly on the WBRERA portal.",
      pages: ["rera", "price"],
    },
  ],
  updates: [
    {
      id: "wbrera-registration-2026-12",
      date: "2026-12",
      category: "RERA & Legal",
      title: "WBRERA Registration Published (WBRERA/P/KOL/2026/005105)",
      summary:
        "Primarc Aaranya by Primarc Projects (Architect: Salient Kolkata) is registered under WBRERA/P/KOL/2026/005105 as a single-phase G+23 residential development comprising 275 apartments across 3, 3.5, 4, 4.5, and 5 BHK configurations at 31/1, Narayan Chandra Chowdhury Road, Rathtala More, Bosepukur, Ward No. 91, Kasba, Kolkata 700042. Expected possession: November 2032.",
      sourceNote: "West Bengal RERA Filing (rera.wb.gov.in)",
    },
    {
      id: "portal-audit-verification-2026-12",
      date: "2026-12",
      category: "RERA & Legal",
      title: "Portal Data Audit & Identity Disambiguation Note",
      summary:
        "Independent audit flagging third-party aggregator discrepancies: verified Kolkata pin code is 700042 (not erroneous 713403), ignore scraped Maharashtra RERA listings (P52000054344 / Byculla), and keep Primarc Aaranya (275 units, G+23, WBRERA/P/KOL/2026/005105) strictly distinct from Primarc Aahana (30 boutique units, WBRERA/P/KOL/2026/004104). Land area (5.25 vs 9.26 acres) and block counts (2 vs 4) vary across portals and must be confirmed directly on WBRERA.",
      sourceNote: "Portal Cross-Check Audit — Verified 2026-12-29",
    },
    {
      id: "price-sheet-status-2026-12",
      date: "2026-12",
      category: "Pricing & Brochure",
      title: "Official Price Sheet & Full RERA Carpet Sheet Status",
      summary:
        "Official launch pricing remains strictly 'Price on Request' while the stamped developer cost sheet is pending public release. Published RERA carpet areas are currently available for 3.5 BHK (118.43–122.24 sq. m.) and 4 BHK (135.83–155.80 sq. m.); exact RERA carpet sheets for 3 BHK, 4.5 BHK, and 5 BHK will be updated here once released. Buyers may subscribe via the alert modal to be notified on release.",
      sourceNote: "Authorized Marketing Partner Status Log",
    },
  ],
  siteMedia: [],
};
