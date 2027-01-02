import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PROJECT_IMAGES } from "@/data/siteContent";

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface FaqEntry {
  question: string;
  answer: string;
}

interface ArticleConfig {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}

type SchemaInput =
  | { type: "ApartmentComplex" }
  | { type: "FAQPage"; items: readonly FaqEntry[] }
  | { type: "BreadcrumbList"; items: BreadcrumbItem[] }
  | { type: "Article"; article: ArticleConfig };

interface JsonLdSchemaProps {
  schemas: SchemaInput[];
}

function toAbsoluteUrl(path: string) {
  const base = SITE_CONFIG.domain.replace(/\/$/, "");
  return path === "/" ? base : `${base}${path}`;
}

function getConditionalAggregateOffer(): Record<string, unknown> | undefined {
  if (!SITE_CONFIG.officialPricingReleased) {
    return undefined;
  }

  const validUnits = PROJECT_DATA.configurations.filter(
    (unit) => typeof unit.minPriceInr === "number" && unit.minPriceInr > 0
  );

  if (validUnits.length === 0) {
    return undefined;
  }

  const lowPrice = Math.min(
    ...validUnits.map((unit) => unit.minPriceInr as number)
  );
  const highPrice = Math.max(
    ...validUnits.map(
      (unit) =>
        (typeof unit.maxPriceInr === "number" && unit.maxPriceInr > 0
          ? unit.maxPriceInr
          : unit.minPriceInr) as number
    )
  );

  return {
    "@type": "AggregateOffer",
    priceCurrency: "INR",
    lowPrice,
    highPrice,
    offerCount: validUnits.length,
  };
}

export function buildSchemaObject(input: SchemaInput): Record<string, unknown> {
  switch (input.type) {
    case "ApartmentComplex": {
      const offers = getConditionalAggregateOffer();
      return {
        "@context": "https://schema.org",
        "@type": "ApartmentComplex",
        name: PROJECT_DATA.name,
        alternateName: [
          PROJECT_DATA.alternateSpelling,
          "Primarc Aaranya Kasba",
          "Primarc Aaranya Bosepukur",
        ],
        description: `${PROJECT_DATA.name} by ${PROJECT_DATA.developer} (Architect: ${PROJECT_DATA.architect}) — ${PROJECT_DATA.elevation}, ${PROJECT_DATA.totalUnits} apartments in ${PROJECT_DATA.phases} offering 3, 3.5, 4, 4.5, and 5 BHK residences at ${PROJECT_DATA.address.fullAddress}. WBRERA: ${PROJECT_DATA.wbreraNumber}.`,
        url: toAbsoluteUrl("/"),
        image: toAbsoluteUrl(PROJECT_IMAGES.hero.src),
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
        ...(offers ? { offers } : {}),
      };
    }

    case "FAQPage":
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: input.items.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      };

    case "BreadcrumbList":
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: input.items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          item: toAbsoluteUrl(item.path),
        })),
      };

    case "Article":
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: input.article.headline,
        description: input.article.description,
        mainEntityOfPage: toAbsoluteUrl(input.article.path),
        image: toAbsoluteUrl(PROJECT_IMAGES.hero.src),
        datePublished:
          input.article.datePublished ?? SITE_CONFIG.lastVerifiedDate,
        dateModified: SITE_CONFIG.officialPricingReleased
          ? SITE_CONFIG.lastPriceUpdatedDate
          : (input.article.dateModified ?? SITE_CONFIG.lastVerifiedDate),
        author: {
          "@type": "Organization",
          name: SITE_CONFIG.brandPortalName,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.partnerCompanyName,
        },
        about: {
          "@type": "ApartmentComplex",
          name: PROJECT_DATA.name,
          identifier: PROJECT_DATA.wbreraNumber,
        },
      };
  }
}

export function JsonLdSchema({ schemas }: JsonLdSchemaProps) {
  const payload = schemas.map(buildSchemaObject);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload.length === 1 ? payload[0] : payload),
      }}
    />
  );
}
