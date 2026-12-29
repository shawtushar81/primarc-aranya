import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Scale } from "lucide-react";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { PRIMARC_AAHANA_COMPARISON } from "@/data/competitors";
import { FAQS } from "@/data/faqs";
import { SITE_CONFIG } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Primarc Aaranya vs Primarc Aahana (Kasba, Kolkata) — 2026 Comparison",
    description:
      "Side-by-side comparison of Primarc Aaranya (WBRERA/P/KOL/2026/005105, 275 units, G+23, 3–5 BHK, Nov 2032) vs Primarc Aahana (WBRERA/P/KOL/2026/004104, 30 boutique units, 4–5.5 BHK, 2031) in Kasba, Kolkata.",
    path: "/compare/primarc-aaranya-vs-primarc-aahana",
    keywords: [
      "Primarc Aaranya vs Primarc Aahana",
      "Primarc Aahana WBRERA/P/KOL/2026/004104",
      "Primarc projects in Kasba 2026",
    ],
  });
}

export default function CompareAaranyaVsAahanaPage() {
  const { aaranya, aahana } = PRIMARC_AAHANA_COMPARISON;
  const compareFaqs = FAQS.filter((faq) => faq.pages.includes("compare"));

  const whatsappText = encodeURIComponent(
    `Hello, I would like to compare official floor plans and cost sheets for both ${aaranya.name} (${aaranya.wbrera}) and ${aahana.name} (${aahana.wbrera}) in Kasba, Kolkata.`
  );

  const columns = [
    { key: "attribute", label: "Parameter" },
    { key: "aaranya", label: aaranya.name },
    { key: "aahana", label: aahana.name },
  ];

  const rows = [
    {
      id: "wbrera",
      isHighlighted: true,
      highlightBadge: "Verify ID",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            WBRERA ID
          </span>
        ),
        aaranya: (
          <span className="font-mono text-xs font-semibold text-forest">
            {aaranya.wbrera}
          </span>
        ),
        aahana: (
          <span className="font-mono text-xs font-semibold text-charcoal">
            {aahana.wbrera}
          </span>
        ),
      },
    },
    {
      id: "location",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Location
          </span>
        ),
        aaranya: <span className="text-xs text-charcoal">{aaranya.location}</span>,
        aahana: <span className="text-xs text-charcoal-muted">{aahana.location}</span>,
      },
    },
    {
      id: "land",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Land Area
          </span>
        ),
        aaranya: <span className="text-xs text-charcoal">{aaranya.landArea}</span>,
        aahana: <span className="text-xs text-charcoal-muted">{aahana.landArea}</span>,
      },
    },
    {
      id: "scale",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Project Scale
          </span>
        ),
        aaranya: <span className="text-xs font-medium text-charcoal">{aaranya.scale}</span>,
        aahana: <span className="text-xs font-medium text-charcoal-muted">{aahana.scale}</span>,
      },
    },
    {
      id: "configs",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Configurations
          </span>
        ),
        aaranya: <span className="text-xs text-charcoal">{aaranya.configurations}</span>,
        aahana: <span className="text-xs text-charcoal-muted">{aahana.configurations}</span>,
      },
    },
    {
      id: "possession",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Expected Possession
          </span>
        ),
        aaranya: <span className="text-xs font-medium text-charcoal">{aaranya.possession}</span>,
        aahana: <span className="text-xs font-medium text-charcoal-muted">{aahana.possession}</span>,
      },
    },
    {
      id: "pricing",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Pricing Status
          </span>
        ),
        aaranya: (
          <span className="text-xs font-semibold text-forest">{aaranya.pricing}</span>
        ),
        aahana: (
          <span className="text-xs text-charcoal-muted">{aahana.pricing}</span>
        ),
      },
    },
    {
      id: "fit",
      cells: {
        attribute: (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Ideal Buyer Fit
          </span>
        ),
        aaranya: <span className="text-xs leading-relaxed text-charcoal">{aaranya.bestFor}</span>,
        aahana: <span className="text-xs leading-relaxed text-charcoal-muted">{aahana.bestFor}</span>,
      },
    },
  ];

  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "Article",
            article: {
              headline:
                "Primarc Aaranya vs Primarc Aahana (Kasba, Kolkata) — 2026 Comparison",
              description:
                "Side-by-side WBRERA, scale, configuration, and possession comparison between Primarc Aaranya (Kasba, Kolkata 700042) and Primarc Aahana.",
              path: "/compare/primarc-aaranya-vs-primarc-aahana",
            },
          },
          { type: "FAQPage", items: compareFaqs },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              {
                name: "Nearby Comparison",
                path: "/compare/primarc-aaranya-vs-nearby-projects",
              },
              {
                name: "Primarc Aaranya vs Primarc Aahana",
                path: "/compare/primarc-aaranya-vs-primarc-aahana",
              },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow="2026 Kasba Disambiguation Guide"
        title="Primarc Aaranya vs Primarc Aahana"
        subtitle="Two distinct 2026 Kasba launches by Primarc Projects with separate WBRERA registrations, unit counts, and buyer profiles. Compare them side by side before requesting brochures."
        breadcrumbs={[
          { label: "Home", href: "/" },
          {
            label: "Compare",
            href: "/compare/primarc-aaranya-vs-nearby-projects",
          },
          { label: "Aaranya vs Aahana" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 flex items-center gap-2.5 text-champagne">
            <Scale className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em]">
              Verified Side-by-Side Matrix
            </p>
          </div>

          <ComparisonTable
            caption="Side-by-side comparison of Primarc Aaranya and Primarc Aahana in Kasba, Kolkata"
            columns={columns}
            rows={rows}
            minWidthClass="min-w-[700px]"
          />

          {/* Decision Helper */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="border-2 border-champagne bg-forest p-7 text-limestone sm:p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
                Decision Helper
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-limestone">
                Choose Primarc Aaranya if&hellip;
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-limestone/85">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                  <span>
                    You want a full-scale gated high-rise ({aaranya.scale}) with
                    30+ planned clubhouse and landscape amenities.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                  <span>
                    You are comparing {aaranya.configurations} configurations,
                    especially 3 BHK or 3.5 BHK residences.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                  <span>
                    A longer construction-linked payment window through{" "}
                    {aaranya.possession} suits your cash-flow plan.
                  </span>
                </li>
              </ul>
              <OpenLeadButton
                source="Compare Aaranya Card CTA"
                className="mt-7 inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
              >
                Request Aaranya Cost Sheet
                <ArrowRight className="h-4 w-4" />
              </OpenLeadButton>
            </div>

            <div className="border hairline-forest bg-white p-7 text-charcoal sm:p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne">
                Decision Helper
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-forest">
                Choose Primarc Aahana if&hellip;
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-charcoal-muted">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>
                    You prefer ultra-low density ({aahana.scale} on{" "}
                    {aahana.landArea}) over a larger multi-hundred-unit society.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>
                    You specifically need larger boutique {aahana.configurations}{" "}
                    floorplates.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>
                    You prefer a slightly earlier completion target (
                    {aahana.possession}) and want to confirm its latest pricing
                    sheet ({aahana.pricing}).
                  </span>
                </li>
              </ul>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
              >
                <MessageCircle className="h-4 w-4" />
                Compare Both Plans on WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border hairline-forest bg-white p-6 text-sm">
            <p className="text-charcoal-muted">
              Want a broader view across EM Bypass and South Kolkata?
            </p>
            <Link
              href="/compare/primarc-aaranya-vs-nearby-projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
            >
              Compare Against 6 Nearby Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 max-w-4xl">
            <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
              Comparison FAQs
            </h2>
            <div className="mt-6 border hairline-forest bg-white px-6 py-2 sm:px-8">
              <FaqAccordion items={compareFaqs} />
            </div>
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/compare/primarc-aaranya-vs-primarc-aahana" />
    </>
  );
}
