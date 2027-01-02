import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { ACTIVE_PROJECT } from "@/config";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { project } = ACTIVE_PROJECT;
  return buildPageMetadata({
    title: `${project.name} Comparison Hub — Head-to-Head Guides`,
    description: `Compare ${project.name} (${project.wbreraNumber}, ${project.address.locality}, ${project.address.city} ${project.address.postalCode}) against peer projects using verified positioning and WBRERA prompts.`,
    path: "/compare",
    keywords: [
      `${project.name} comparison`,
      `${project.address.locality} luxury apartments compare`,
    ],
  });
}

export default function CompareHubPage() {
  const {
    project,
    headToHeadComparisons,
    nearbyMatrixSlug,
    nearbyMatrixMeta,
  } = ACTIVE_PROJECT;

  const guides = [
    ...headToHeadComparisons.map((c) => ({
      title: c.title,
      href: `/compare/${c.slug}`,
      badge: c.hubBadge,
      distance: c.hubDistance,
      takeaway: c.hubTakeaway,
      isMaster: false,
    })),
    {
      title: nearbyMatrixMeta.title,
      href: `/compare/${nearbyMatrixSlug}`,
      badge: nearbyMatrixMeta.hubBadge,
      distance: nearbyMatrixMeta.hubDistance,
      takeaway: nearbyMatrixMeta.hubTakeaway,
      isMaster: true,
    },
  ];

  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Compare", path: "/compare" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow="Low-Bias Buyer Benchmarks"
        title={`${project.name} Comparison Hub`}
        subtitle={`Side-by-side comparisons pairing verified ${project.name} (${project.wbreraNumber}, ${project.address.city} ${project.address.postalCode}) facts with honest verification prompts for nearby peers.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Compare" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex items-center gap-2 text-champagne">
            <Scale className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em]">
              {guides.length} Dedicated Comparison Guides
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className={`group flex flex-col justify-between border p-7 transition-all hover:shadow-md sm:p-8 ${
                  guide.isMaster
                    ? "border-champagne bg-forest text-limestone md:col-span-2"
                    : "hairline-forest bg-white text-charcoal hover:border-champagne"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`border px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] ${
                        guide.isMaster
                          ? "border-champagne/60 bg-forest-deep text-champagne-light"
                          : "border-champagne/40 bg-limestone text-forest"
                      }`}
                    >
                      {guide.badge}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        guide.isMaster ? "text-champagne-light" : "text-champagne"
                      }`}
                    >
                      {guide.distance}
                    </span>
                  </div>
                  <h2
                    className={`mt-4 font-serif text-3xl font-medium ${
                      guide.isMaster
                        ? "text-limestone group-hover:text-champagne-light"
                        : "text-forest group-hover:text-charcoal"
                    }`}
                  >
                    {guide.title}
                  </h2>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      guide.isMaster ? "text-limestone/80" : "text-charcoal-muted"
                    }`}
                  >
                    {guide.takeaway}
                  </p>
                </div>

                <span
                  className={`mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                    guide.isMaster ? "text-champagne-light" : "text-forest"
                  }`}
                >
                  Read Comparison
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/compare" />
    </>
  );
}
