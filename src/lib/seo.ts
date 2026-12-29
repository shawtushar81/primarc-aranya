import type { Metadata } from "next";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PROJECT_IMAGES } from "@/data/siteContent";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const SITE_URL = SITE_CONFIG.domain.replace(/\/$/, "");

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const defaultKeywords = [
    "Primarc Aaranya",
    "Primarc Aranya",
    "Primarc Aaranya Kolkata",
    "Primarc Aaranya Kasba",
    "Primarc Aaranya Bosepukur",
    "Primarc Projects",
    "Salient Kolkata",
    "WBRERA/P/KOL/2026/005105",
    "Kolkata 700042",
    "3 BHK 4 BHK 5 BHK Kasba",
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: PROJECT_DATA.name,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: `${SITE_URL}${PROJECT_IMAGES.hero.src}`,
          width: 1200,
          height: 675,
          alt: PROJECT_IMAGES.hero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${PROJECT_IMAGES.hero.src}`],
    },
  };
}

export function getApartmentComplexSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: PROJECT_DATA.name,
    alternateName: [
      PROJECT_DATA.alternateSpelling,
      "Primarc Aaranya Kasba",
      "Primarc Aaranya Bosepukur",
    ],
    description: `${PROJECT_DATA.name} by ${PROJECT_DATA.developer} (Architect: ${PROJECT_DATA.architect}) — ${PROJECT_DATA.elevation}, ${PROJECT_DATA.totalUnits} apartments in ${PROJECT_DATA.phases} offering 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, and 5 BHK residences at Bosepukur, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}. WBRERA: ${PROJECT_DATA.wbreraNumber}.`,
    url: SITE_URL,
    identifier: {
      "@type": "PropertyValue",
      name: "WBRERA Registration Number",
      value: PROJECT_DATA.wbreraNumber,
    },
    numberOfAccommodationUnits: PROJECT_DATA.totalUnits,
    geo: {
      "@type": "GeoCoordinates",
      latitude: PROJECT_DATA.address.geo.latitude,
      longitude: PROJECT_DATA.address.geo.longitude,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: PROJECT_DATA.address.street,
      addressLocality: `${PROJECT_DATA.address.locality}, ${PROJECT_DATA.address.city}`,
      addressRegion: PROJECT_DATA.address.state,
      postalCode: PROJECT_DATA.address.postalCode,
      addressCountry: PROJECT_DATA.address.country,
    },
    developer: {
      "@type": "Organization",
      name: PROJECT_DATA.developer,
    },
    openingHours: PROJECT_DATA.siteOfficeHours,
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getFaqSchema(
  items: readonly { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getWebPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    dateModified: SITE_CONFIG.lastVerifiedDate,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.brandPortalName,
      url: SITE_URL,
    },
    about: {
      "@type": "ApartmentComplex",
      name: PROJECT_DATA.name,
      identifier: PROJECT_DATA.wbreraNumber,
    },
  };
}
