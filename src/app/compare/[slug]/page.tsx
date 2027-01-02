import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ACTIVE_PROJECT } from "@/config";
import { ComparisonTable } from "@/components/ComparisonTable";
import { HeadToHeadComparison } from "@/components/HeadToHeadComparison";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { WbreraLink } from "@/components/WbreraLink";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  const headToHeadSlugs = ACTIVE_PROJECT.headToHeadComparisons.map((c) => ({
    slug: c.slug,
  }));
  return [...headToHeadSlugs, { slug: ACTIVE_PROJECT.nearbyMatrixSlug }];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === ACTIVE_PROJECT.nearbyMatrixSlug) {
    const meta = ACTIVE_PROJECT.nearbyMatrixMeta;
    return buildPageMetadata({
      title: meta.seoTitle,
      description: meta.seoDescription,
      path: `/compare/${slug}`,
      keywords: meta.seoKeywords,
    });
  }

  const comparison = ACTIVE_PROJECT.headToHeadComparisons.find(
    (c) => c.slug === slug
  );

  if (!comparison) {
    return { title: "Comparison Not Found" };
  }

  return buildPageMetadata({
    title: comparison.seoTitle,
    description: comparison.seoDescription,
    path: `/compare/${comparison.slug}`,
    keywords: comparison.seoKeywords,
  });
}

export default async function DynamicComparePage({ params }: PageProps) {
  const { slug } = await params;

  // Render multi-project Nearby Matrix route
  if (slug === ACTIVE_PROJECT.nearbyMatrixSlug) {
    const { project, competitors, nearbyMatrixMeta, headToHeadComparisons } =
      ACTIVE_PROJECT;
    const firstHeadToHead = headToHeadComparisons[0];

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
        id: ACTIVE_PROJECT.slug,
        isHighlighted: true,
        highlightBadge: "Featured",
        cells: {
          project: (
            <div>
              <p className="font-serif text-xl font-semibold text-forest">
                {project.name}
              </p>
              <p className="text-xs text-charcoal-muted">{project.developer}</p>
            </div>
          ),
          market: (
            <div className="text-xs">
              <p className="font-medium text-charcoal">
                {project.address.locality} ({project.address.postalCode})
              </p>
              <p className="text-charcoal-muted">{project.address.city}</p>
            </div>
          ),
          scale: (
            <span className="text-xs text-charcoal">
              {project.totalUnits} units | {project.elevation}
            </span>
          ),
          configs: (
            <span className="text-xs text-charcoal">
              {project.configurations.map((c) => c.bhk).join(", ")}
            </span>
          ),
          possession: (
            <span className="text-xs font-medium text-charcoal">
              {project.expectedPossession}
            </span>
          ),
          pricing: (
            <span className="text-xs font-semibold text-forest">
              {ACTIVE_PROJECT.siteConfig.startingPriceDisplay}
            </span>
          ),
          wbrera: (
            <WbreraLink className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne" />
          ),
        },
      },
      ...competitors.map((peer) => ({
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
            <span className="text-xs text-charcoal-muted">
              {peer.landAndScale}
            </span>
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
                headline: nearbyMatrixMeta.title,
                description: nearbyMatrixMeta.seoDescription,
                path: `/compare/${slug}`,
              },
            },
            {
              type: "BreadcrumbList",
              items: [
                { name: "Home", path: "/" },
                { name: "Compare", path: "/compare" },
                { name: "Nearby Projects Matrix", path: `/compare/${slug}` },
              ],
            },
          ]}
        />

        <PageHero
          eyebrow={`${project.address.locality} & Corridor Benchmarks`}
          title={nearbyMatrixMeta.title}
          subtitle={nearbyMatrixMeta.subtitle}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Compare", href: "/compare" },
            { label: "Nearby Projects" },
          ]}
        />

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <ComparisonTable
              caption={nearbyMatrixMeta.title}
              columns={columns}
              rows={rows}
              minWidthClass="min-w-[960px]"
            />

            <p className="mt-4 text-xs leading-relaxed text-charcoal-muted">
              Note: Unverified competitor carpet areas, unit counts, and RERA
              IDs are intentionally omitted rather than guessed. Verify every
              project&apos;s active filing on{" "}
              <WbreraLink
                label="rera.wb.gov.in"
                className="inline-flex items-center gap-1 font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne"
              />
              .
            </p>

            <h2 className="mt-16 font-serif text-3xl font-medium text-forest sm:text-4xl">
              Editorial Takeaway by Peer Project
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {competitors.map((peer) => (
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

            {firstHeadToHead && (
              <div className="mt-14 flex flex-col items-start justify-between gap-6 border hairline-gold bg-forest p-8 text-limestone sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-limestone sm:text-3xl">
                    Looking for a detailed head-to-head breakdown?
                  </h2>
                  <p className="mt-1 text-sm text-limestone/80">
                    Read {firstHeadToHead.title} with verified WBRERA IDs and
                    buyer fit.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/compare/${firstHeadToHead.slug}`}
                    className="inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
                  >
                    {firstHeadToHead.breadcrumbLabel}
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
            )}
          </div>
        </section>

        <RelatedPagesStrip currentPath={`/compare/${slug}`} />
      </>
    );
  }

  // Render head-to-head comparison route
  const comparison = ACTIVE_PROJECT.headToHeadComparisons.find(
    (c) => c.slug === slug
  );
  if (!comparison) notFound();

  const tableRows = comparison.rows.map((row) => ({
    id: row.id,
    isHighlighted: row.isHighlighted,
    highlightBadge: row.highlightBadge,
    cells: {
      attribute: (
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
          {row.parameter}
        </span>
      ),
      aaranya: row.linkBothAsWbrera ? (
        <WbreraLink
          label={row.primaryValue}
          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne"
        />
      ) : (
        <div className="text-xs text-charcoal">
          <p className={row.id === "wbrera" ? "font-mono font-semibold text-forest" : ""}>
            {row.primaryValue}
          </p>
          {row.primarySubtext && (
            <p className="mt-0.5 text-charcoal-muted">{row.primarySubtext}</p>
          )}
        </div>
      ),
      competitor: row.linkBothAsWbrera ? (
        <WbreraLink
          label={row.competitorValue}
          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-charcoal underline decoration-champagne underline-offset-2 hover:text-champagne"
        />
      ) : (
        <div className="text-xs text-charcoal-muted">
          <p>{row.competitorValue}</p>
          {row.competitorSubtext && <p className="mt-0.5">{row.competitorSubtext}</p>}
        </div>
      ),
    },
  }));

  return (
    <HeadToHeadComparison
      path={`/compare/${comparison.slug}`}
      eyebrow={comparison.eyebrow}
      title={comparison.title}
      subtitle={comparison.subtitle}
      breadcrumbLabel={comparison.breadcrumbLabel}
      articleHeadline={comparison.articleHeadline}
      articleDescription={comparison.articleDescription}
      competitorName={comparison.competitorName}
      framingTitle={comparison.framingTitle}
      framingParagraphs={comparison.framingParagraphs}
      tableCaption={comparison.tableCaption}
      rows={tableRows}
      chooseAaranyaPoints={comparison.choosePrimaryPoints}
      chooseCompetitorPoints={comparison.chooseCompetitorPoints}
      faqs={comparison.faqs}
    />
  );
}
