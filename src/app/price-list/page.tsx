import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Info, Receipt } from "lucide-react";
import { BudgetEmiEstimator } from "@/components/BudgetEmiEstimator";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { WbreraLink } from "@/components/WbreraLink";
import { FAQS } from "@/data/faqs";
import { PROJECT_DATA } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title:
      "Primarc Aaranya Price List & 3, 3.5, 4, 4.5, 5 BHK Sizes (Kasba, Kolkata)",
    description: `Unit-wise RERA carpet areas (sq. m. & sq. ft.), portal-listed areas, and super built-up areas for 3 to 5 BHK apartments at ${PROJECT_DATA.name}, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}. Pricing strictly Price on Request.`,
    path: "/price-list",
    keywords: [
      "Primarc Aaranya price list",
      "Primarc Aaranya cost sheet",
      "Primarc Aaranya 3.5 BHK carpet area",
      "Primarc Aaranya 4 BHK size",
      "Primarc Aaranya 5 BHK Kasba",
    ],
  });
}

const WB_COST_CHECKLIST = [
  {
    item: "Base Apartment Price",
    detail:
      "Calculated on the agreed rate sheet per configuration; confirm unit-specific inclusion of balconies and utility zones.",
  },
  {
    item: "Floor Rise & Preferred Location Charges (PLC)",
    detail:
      "Higher floors across G+23 storeys and corner/courtyard-facing orientations typically attract incremental charges as per the official developer schedule.",
  },
  {
    item: "Car Parking Allocation",
    detail:
      "Covered or open parking slot allotment charges are normally itemized separately in the cost sheet — confirm EV-ready bay availability.",
  },
  {
    item: "GST on Under-Construction Homes",
    detail:
      "Applicable statutory Goods & Services Tax applies on under-construction apartment payments (possession expected November 2032); confirm the prevailing slab and ITC treatment with your tax advisor.",
  },
  {
    item: "West Bengal Stamp Duty & Registration",
    detail:
      "Payable to the Directorate of Registration and Stamp Revenue, West Bengal at the time of agreement/deed registration; verify current slab thresholds on official WB government portals before budgeting.",
  },
];

export default function PriceListPage() {
  const priceFaqs = FAQS.filter((faq) => faq.pages.includes("price"));

  const columns = [
    { key: "bhk", label: "Configuration" },
    { key: "reraSqm", label: "RERA Carpet (sq. m.)" },
    { key: "reraSqft", label: "RERA Carpet (sq. ft.)" },
    { key: "portal", label: "Portal Listed Area" },
    { key: "sbua", label: "Super Built-Up Area" },
    { key: "price", label: "Official Price" },
    { key: "action", label: "Cost Sheet", align: "right" as const },
  ];

  const rows = PROJECT_DATA.configurations.map((config) => ({
    id: config.id,
    isHighlighted: config.bhk === "3.5 BHK" || config.bhk === "4 BHK",
    highlightBadge:
      config.bhk === "3.5 BHK" || config.bhk === "4 BHK"
        ? "RERA Carpet Published"
        : undefined,
    cells: {
      bhk: (
        <span className="font-serif text-2xl font-medium text-forest">
          {config.bhk}
        </span>
      ),
      reraSqm: (
        <span className="text-xs font-medium text-charcoal">
          {config.reraCarpetSqm}
        </span>
      ),
      reraSqft: (
        <span className="text-xs text-charcoal-muted">
          {config.reraCarpetSqft}
        </span>
      ),
      portal: (
        <span className="text-xs text-charcoal-muted">
          {config.portalListedAreaSqft}
        </span>
      ),
      sbua: (
        <span className="text-xs text-charcoal-muted">
          {config.superBuiltUpSqft}
        </span>
      ),
      price: (
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
          {config.priceStatus}
        </span>
      ),
      action: (
        <OpenLeadButton
          bhk={config.bhk}
          source={`Price List Table (${config.bhk})`}
          className="inline-flex items-center gap-1.5 border border-forest bg-forest px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-limestone transition-colors hover:bg-forest-soft"
        >
          Request Unit-Wise Cost Sheet
        </OpenLeadButton>
      ),
    },
  }));

  return (
    <>
      <JsonLdSchema
        schemas={[
          { type: "ApartmentComplex" },
          { type: "FAQPage", items: priceFaqs },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Price List", path: "/price-list" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`WBRERA: ${PROJECT_DATA.wbreraNumber} · Price on Request`}
        title="Primarc Aaranya Price List & 3–5 BHK Sizes"
        subtitle={`${PROJECT_DATA.pricingStatus}. Review published RERA carpet areas alongside portal-listed and super built-up figures for every configuration.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Price List" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 flex items-start gap-3 border-l-2 border-champagne bg-white p-5 text-xs leading-relaxed text-charcoal-muted shadow-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <p>
              <strong>Strict Zero-Guesswork Policy:</strong> No estimated or
              unverified rupee figures are published on this page. Select any
              configuration below to request the official developer cost sheet,
              payment plan, and stamped allotment terms. Verify registration on{" "}
              <WbreraLink
                label="rera.wb.gov.in"
                className="inline-flex items-center gap-1 font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne"
              />
              .
            </p>
          </div>

          <ComparisonTable
            caption="Primarc Aaranya 3 to 5 BHK unit-wise area comparison and Price on Request status"
            columns={columns}
            rows={rows}
            minWidthClass="min-w-[920px]"
          />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-charcoal-muted">
            <p>
              Highlighting marks configurations where published RERA carpet
              ranges (sq. m.) are currently available.
            </p>
            <Link
              href="/floor-plans"
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
            >
              <FileText className="h-3.5 w-3.5" />
              Compare Interactive Floor Plans
            </Link>
          </div>

          <BudgetEmiEstimator />

          {/* West Bengal Homebuyer Cost Checklist */}
          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-champagne">
                <Receipt className="h-5 w-5" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em]">
                  Budget Planning Guide
                </p>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-medium text-forest sm:text-4xl">
                West Bengal Homebuyer Cost Checklist
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                When evaluating any under-construction apartment in Kolkata
                (expected possession {PROJECT_DATA.expectedPossession}), your
                final outgo goes beyond the quoted base price. Always request a
                complete itemized cost sheet before paying an EOI or booking
                amount, and confirm prevailing statutory tax slabs with the
                developer and your legal advisor.
              </p>
              <OpenLeadButton
                source="Price List Cost Checklist CTA"
                className="mt-6 inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
              >
                Request Itemized Cost Sheet
                <ArrowRight className="h-4 w-4" />
              </OpenLeadButton>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {WB_COST_CHECKLIST.map((entry, index) => (
                <div
                  key={entry.item}
                  className="flex gap-4 border hairline-forest bg-white p-5"
                >
                  <span className="font-serif text-2xl font-medium text-champagne">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-forest">
                      {entry.item}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                      {entry.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price FAQs */}
          <div className="mt-20 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
              Pricing &amp; Sizing FAQs
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              Common Questions on Sizes &amp; Pricing
            </h2>
            <div className="mt-6 border hairline-forest bg-white px-6 py-2 sm:px-8">
              <FaqAccordion items={priceFaqs} />
            </div>
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/price-list" />
    </>
  );
}
