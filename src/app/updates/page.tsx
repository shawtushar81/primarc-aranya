import type { Metadata } from "next";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { WbreraLink } from "@/components/WbreraLink";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PROJECT_UPDATES } from "@/data/updates";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Primarc Aaranya Project Updates & Verification Log (2026–2032)",
    description: `Dated freshness log for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}) — verified WBRERA disclosures, portal audit notes, and price-sheet release status.`,
    path: "/updates",
    keywords: [
      "Primarc Aaranya construction updates",
      "Primarc Aaranya launch status",
      "Primarc Aaranya price sheet release",
    ],
  });
}

export default function UpdatesPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${PROJECT_DATA.name} — Project Updates & Verification Log`,
    description: `Verified timeline covering WBRERA filings, pricing status, and data audits for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) at Kasba, Kolkata ${PROJECT_DATA.address.postalCode}.`,
    url: `${SITE_CONFIG.domain.replace(/\/$/, "")}/updates`,
    dateModified: SITE_CONFIG.lastVerifiedDate,
    hasPart: PROJECT_UPDATES.map((entry) => ({
      "@type": "CreativeWork",
      headline: entry.title,
      datePublished: `${entry.date}-01`,
      about: entry.category,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <JsonLdSchema
        schemas={[
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Project Updates", path: "/updates" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`Dec 2026 – Nov 2032 Lifecycle · Verified ${SITE_CONFIG.lastVerifiedDate}`}
        title="Project Updates & Verification Log"
        subtitle={`Chronological, fact-checked log for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}). We never publish unverified construction claims or estimated pricing.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Updates" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 border border-champagne/45 bg-forest p-6 text-limestone sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-light">
                <ShieldCheck className="h-4 w-4" />
                Price Sheet Status: {SITE_CONFIG.startingPriceDisplay}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-medium text-limestone sm:text-3xl">
                Get Notified on Official Price Sheet Release
              </h2>
              <p className="mt-1 text-xs text-limestone/80">
                Cross-check live filings anytime on{" "}
                <WbreraLink
                  label="rera.wb.gov.in"
                  className="inline-flex items-center gap-1 underline decoration-champagne/70 underline-offset-2 hover:text-champagne-light"
                />
                .
              </p>
            </div>
            <OpenLeadButton
              intent="Official Price Sheet Release Alert"
              source="Updates Page Alert CTA"
              className="inline-flex shrink-0 items-center gap-2 border border-champagne bg-champagne px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep hover:bg-champagne-light"
            >
              Subscribe to Alert
              <ArrowRight className="h-4 w-4" />
            </OpenLeadButton>
          </div>

          <UpdatesTimeline />
        </div>
      </section>

      <RelatedPagesStrip currentPath="/updates" />
    </>
  );
}
