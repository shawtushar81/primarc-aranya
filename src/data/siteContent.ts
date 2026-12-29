export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Price List",
    href: "/price-list",
    description: "Unit-wise RERA carpet, SBUA, Price on Request, and WB cost checklist",
  },
  {
    label: "Floor Plans",
    href: "/floor-plans",
    description: "Interactive 3 to 5 BHK layout tabs and PDF blueprint unlock",
  },
  {
    label: "Location",
    href: "/location",
    description: "Click-to-load map facade and categorized commute matrix",
  },
  {
    label: "WBRERA",
    href: "/rera-specifications",
    description: "WBRERA/P/KOL/2026/005105 verification, caveats, and amenities",
  },
  {
    label: "Review",
    href: "/review",
    description: "Balanced editorial buyer audit covering pros, risks, and comparisons",
  },
  {
    label: "FAQ",
    href: "/faq",
    description: "Dual-spelling, RERA verification, possession, and Aahana differences",
  },
] as const;

export const PORTAL_DISCLAIMER = {
  role: "Authorized Marketing Partner / Independent Information Portal",
  text: "This website operates as an Authorized Marketing Partner / Independent Information Portal for Primarc Aaranya (WBRERA/P/KOL/2026/005105) and is not the official website of Primarc Projects (Primarc Group). All details are compiled for informational reference from verified registration data and published architectural/portal disclosures as of December 29, 2026. Images shown are artistic impressions and illustrative visualizations only. Primarc Aaranya pricing is listed strictly as Price on Request. Buyers are advised to independently verify all sanctioned plans, land area, tower counts, carpet areas, approvals, and payment terms on the official WBRERA website (rera.wb.gov.in) prior to making any purchase decision.",
} as const;

export const PROJECT_IMAGES = {
  hero: {
    src: "/images/hero-elevation.jpg",
    alt: "Artistic impression of a contemporary limestone and champagne-gold high-rise residence framed by lush tropical greenery in South Kolkata",
    caption:
      "Artistic Impression — Illustrative architectural visualization only. Not to scale; refer to WBRERA for sanctioned plans.",
  },
  interior: {
    src: "/images/residence-interior.jpg",
    alt: "Artistic impression of a sunlit living room featuring limestone walls, forest green accents, brushed brass lighting, and balcony canopy views",
    caption:
      "Artistic Impression — Illustrative interior concept only. Actual finishes and specifications as per official allotment agreement.",
  },
  courtyard: {
    src: "/images/landscape-courtyard.jpg",
    alt: "Artistic impression of a tranquil landscaped courtyard promenade with layered tropical palms, limestone paving, and subtle bollard lighting",
    caption:
      "Artistic Impression — Illustrative landscape concept only. Final open-space layout subject to WBRERA-sanctioned plans.",
  },
} as const;

export const MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=31%2F1%20Narayan%20Chandra%20Chowdhury%20Road%20Rathtala%20More%20Bosepukur%20Kasba%20Kolkata%20700042";
