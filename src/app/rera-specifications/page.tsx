import type { Metadata } from "next";
import { AlertCircle, Check, ExternalLink, Leaf, ShieldCheck } from "lucide-react";
import { CopyReraButton } from "@/components/CopyReraButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { FAQS } from "@/data/faqs";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: `Primarc Aaranya WBRERA & Specifications (${PROJECT_DATA.wbreraNumber})`,
    description: `Verify ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) on rera.wb.gov.in. Portal data discrepancy clarifier (land area, pin code 700042, scraped Mumbai RERA warning, Aahana distinction) plus Salient Kolkata amenities.`,
    path: "/rera-specifications",
    keywords: [
      PROJECT_DATA.wbreraNumber,
      "Primarc Aaranya WBRERA specifications",
      "Salient Kolkata sustainability",
      "Primarc Aaranya amenities",
    ],
  });
}

export default function ReraSpecificationsPage() {
  const reraFaqs = FAQS.filter((faq) => faq.pages.includes("rera"));

  return (
    <>
      <JsonLdSchema
        schemas={[
          { type: "ApartmentComplex" },
          { type: "FAQPage", items: reraFaqs },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "WBRERA & Specifications", path: "/rera-specifications" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow="Regulatory Verification & Specifications"
        title="WBRERA, Data Caveats & Architecture"
        subtitle={`Independent compliance guide for ${PROJECT_DATA.name}, architect ${PROJECT_DATA.architect}, and registration ${PROJECT_DATA.wbreraNumber}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "WBRERA & Specifications" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Prominent WBRERA Verification Card */}
          <div className="border-2 border-champagne bg-forest p-8 text-limestone shadow-md sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <div className="flex items-center gap-2.5 text-champagne-light">
                  <ShieldCheck className="h-6 w-6" />
                  <p className="text-xs font-semibold uppercase tracking-[0.24em]">
                    Official West Bengal RERA Registration
                  </p>
                </div>
                <p className="mt-4 font-mono text-2xl font-semibold tracking-wider text-limestone sm:text-4xl">
                  {PROJECT_DATA.wbreraNumber}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-limestone/80">
                  Registered project: <strong>{PROJECT_DATA.name}</strong> (also
                  searched as &ldquo;{PROJECT_DATA.alternateSpelling}&rdquo;) by{" "}
                  {PROJECT_DATA.developer} &middot; {PROJECT_DATA.address.fullAddress}.
                  Last verified: {SITE_CONFIG.lastVerifiedDate}.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <CopyReraButton value={PROJECT_DATA.wbreraNumber} />
                <a
                  href={PROJECT_DATA.wbreraPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-limestone/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:border-champagne-light hover:text-champagne-light"
                >
                  Open rera.wb.gov.in
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-limestone/15 pt-6 text-xs sm:grid-cols-3">
              <div>
                <p className="uppercase tracking-[0.16em] text-champagne-light">
                  Elevation &amp; Units
                </p>
                <p className="mt-1 text-sm text-limestone">
                  {PROJECT_DATA.elevation} &middot; {PROJECT_DATA.totalUnits}{" "}
                  Apartments
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.16em] text-champagne-light">
                  Launch &amp; Possession
                </p>
                <p className="mt-1 text-sm text-limestone">
                  {PROJECT_DATA.launchDate} &rarr;{" "}
                  {PROJECT_DATA.expectedPossession}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.16em] text-champagne-light">
                  Channel Partner Agent ID
                </p>
                <p className="mt-1 font-mono text-sm text-limestone">
                  {SITE_CONFIG.wbreraAgentId}
                </p>
              </div>
            </div>
          </div>

          {/* Portal Data Discrepancy Clarifier (all 4 caveats) */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
              Due-Diligence Corrections
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              Portal Data Discrepancy Clarifier
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal-muted">
              Below are the four most common aggregator errors and variances
              affecting {PROJECT_DATA.name} searches online, alongside verified
              corrections.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {PROJECT_DATA.dataCaveats.map((caveat, idx) => (
                <article
                  key={caveat.title}
                  className="border border-champagne/45 bg-white p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-champagne/50 bg-forest text-xs font-semibold text-champagne-light">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-medium leading-snug text-forest">
                        {caveat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                        {caveat.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 border-l-2 border-champagne bg-limestone-dark/65 p-5 text-xs leading-relaxed text-charcoal-muted">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
              <p>
                <strong>Land Area:</strong> {PROJECT_DATA.landAreaNote}.{" "}
                <strong>Towers / Blocks:</strong> {PROJECT_DATA.towersNote}.
              </p>
            </div>
          </div>

          {/* Salient Kolkata Sustainability & 30+ Amenities */}
          <div className="mt-20">
            <div className="flex items-center gap-2.5 text-champagne">
              <Leaf className="h-5 w-5" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em]">
                Architect &amp; Landscape: {PROJECT_DATA.architect}
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              Sustainability Vision &amp; 30+ Planned Amenities
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal-muted">
              {PROJECT_DATA.architectNote} Below is the disclosed specification
              grouping covering lifestyle, wellness, and essential utility
              infrastructure.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PROJECT_DATA.amenities.map((group) => (
                <div
                  key={group.category}
                  className="border hairline-forest bg-white p-6"
                >
                  <h3 className="border-b border-champagne/35 pb-3 font-serif text-2xl font-medium text-forest">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-charcoal-muted"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Filtered WBRERA FAQs */}
          <div className="mt-20 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
              Compliance FAQs
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              RERA &amp; Verification Questions
            </h2>
            <div className="mt-6 border hairline-forest bg-white px-6 py-2 sm:px-8">
              <FaqAccordion items={reraFaqs} />
            </div>
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/rera-specifications" />
    </>
  );
}
