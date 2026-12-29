import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ComparisonTable } from "@/components/ComparisonTable";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { NEARBY_COMPETITORS } from "@/data/competitors";
import { PROJECT_DATA } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title:
      "Primarc Aaranya vs Nearby Projects (Utpalaa, Niyasa, Urbana, Avidipta, Godrej Blue)",
    description:
      "Compare Primarc Aaranya (Kasba 700042) against Primarc Aahana, Ambuja Utpalaa, Merlin Niyasa, Urbana, Avidipta Phase 2, and Godrej Blue using verified positioning and WBRERA prompts.",
    path: "/compare/primarc-aaranya-vs-nearby-projects",
    keywords: [
      "Primarc Aaranya vs Ambuja Utpalaa",
      "Primarc Aaranya vs Merlin Niyasa",
      "Primarc Aaranya vs Urbana",
      "Primarc Aaranya vs Godrej Blue",
    ],
  });
}

export default function CompareNearbyProjectsPage() {
  const columns = [
    { key: "project", label: "Project & Developer" },
    { key: "market", label: "Micro-Market & Distance" },
    { key: "scale", label: "Scale & Land" },
    { key: "configs", label: "Configurations" },
    { key: "possession", label: "Possession" },
    { key: "pricing", label: "Indicative Pricing" },
    { key: "wbrera", label: "WBRERA Verification" },
  ];

  const rows = [
    {
      id: "primarc-aaranya",
      isHighlighted: true,
      highlightBadge: "Featured",
      cells: {
        project: (
          <div>
            <p className="font-serif text-xl font-semibold text-forest">
              {PROJECT_DATA.name}
            </p>
            <p className="text-xs text-charcoal-muted">
              {PROJECT_DATA.developer}
            </p>
          </div>
        ),
        market: (
          <div className="text-xs">
            <p className="font-medium text-charcoal">
              Kasba / Bosepukur ({PROJECT_DATA.address.postalCode})
            </p>
            <p className="text-charcoal-muted">Rathtala More</p>
          </div>
        ),
        scale: (
          <span className="text-xs text-charcoal">
            {PROJECT_DATA.totalUnits} units | {PROJECT_DATA.elevation}
          </span>
        ),
        configs: (
          <span className="text-xs text-charcoal">
            3, 3.5, 4, 4.5 &amp; 5 BHK
          </span>
        ),
        possession: (
          <span className="text-xs font-medium text-charcoal">
            {PROJECT_DATA.expectedPossession}
          </span>
        ),
        pricing: (
          <span className="text-xs font-semibold text-forest">
            Price on Request
          </span>
        ),
        wbrera: (
          <span className="font-mono text-xs font-semibold text-forest">
            {PROJECT_DATA.wbreraNumber}
          </span>
        ),
      },
    },
    ...NEARBY_COMPETITORS.map((peer) => ({
      id: peer.slug,
      cells: {
        project: (
          <div>
            <p className="font-serif text-xl font-medium text-charcoal">
              {peer.name}
            </p>
            <p className="text-xs text-charcoal-muted">{peer.developer}</p>
          </div>
        ),
        market: (
          <div className="text-xs">
            <p className="font-medium text-charcoal">{peer.microMarket}</p>
            <p className="text-charcoal-muted">{peer.distanceFromAaranya}</p>
          </div>
        ),
        scale: (
          <span className="text-xs text-charcoal-muted">{peer.landAndScale}</span>
        ),
        configs: (
          <span className="text-xs text-charcoal">{peer.configurations}</span>
        ),
        possession: (
          <span className="text-xs text-charcoal-muted">
            {peer.possessionTimeline}
          </span>
        ),
        pricing: (
          <span className="text-xs text-charcoal-muted">
            {peer.indicativePricing}
          </span>
        ),
        wbrera: (
          <span className="font-mono text-xs text-forest">{peer.wbreraId}</span>
        ),
      },
    })),
  ];

  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "Article",
            article: {
              headline:
                "Primarc Aaranya vs Nearby Luxury Projects in Kasba & EM Bypass",
              description:
                "Multi-project comparison matrix benchmarking Primarc Aaranya (Kasba, Kolkata 700042) against six South Kolkata and EM Bypass peer developments.",
              path: "/compare/primarc-aaranya-vs-nearby-projects",
            },
          },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              {
                name: "Primarc Aaranya vs Nearby Projects",
                path: "/compare/primarc-aaranya-vs-nearby-projects",
              },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow="South Kolkata & EM Bypass Benchmarks"
        title="Primarc Aaranya vs Nearby Projects"
        subtitle="Compare verified positioning, micro-market proximity, and configuration overlap without unverified third-party pricing estimates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Compare Nearby Projects" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ComparisonTable
            caption="Multi-project comparison of Primarc Aaranya against nearby Kasba and EM Bypass competitors"
            columns={columns}
            rows={rows}
            minWidthClass="min-w-[960px]"
          />

          <p className="mt-4 text-xs leading-relaxed text-charcoal-muted">
            Note: Unverified competitor carpet areas, unit counts, and RERA IDs
            are intentionally omitted rather than guessed. Verify every
            project&apos;s active filing on rera.wb.gov.in.
          </p>

          <h2 className="mt-16 font-serif text-3xl font-medium text-forest sm:text-4xl">
            Editorial Takeaway by Peer Project
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {NEARBY_COMPETITORS.map((peer) => (
              <article
                key={peer.slug}
                className="flex flex-col justify-between border hairline-forest bg-white p-6"
              >
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-champagne">
                    {peer.developer} &middot; {peer.distanceFromAaranya}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-forest">
                    {peer.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {peer.positioningSummary}
                  </p>
                </div>
                <div className="mt-5 border-t border-forest/10 pt-3 text-xs text-charcoal-muted">
                  <strong className="text-charcoal">Configs:</strong>{" "}
                  {peer.configurations}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border hairline-gold bg-forest p-8 text-limestone sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium text-limestone sm:text-3xl">
                Comparing Primarc Aaranya and Primarc Aahana specifically?
              </h2>
              <p className="mt-1 text-sm text-limestone/80">
                Read the dedicated side-by-side disambiguation guide with WBRERA
                IDs and buyer fit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/compare/primarc-aaranya-vs-primarc-aahana"
                className="inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
              >
                Aaranya vs Aahana
                <ArrowRight className="h-4 w-4" />
              </Link>
              <OpenLeadButton
                source="Compare Nearby Projects CTA"
                className="inline-flex items-center gap-2 border border-limestone/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:border-champagne-light"
              >
                Request Cost Sheet
              </OpenLeadButton>
            </div>
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/compare/primarc-aaranya-vs-nearby-projects" />
    </>
  );
}
