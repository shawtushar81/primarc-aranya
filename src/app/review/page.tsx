import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { SiteProgressGallery } from "@/components/SiteProgressGallery";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Primarc Aaranya Review — Honest Pros, Risks & Buyer Audit (2026)",
    description: `Balanced editorial review of ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) in Kasba, Kolkata: strengths, construction timeline risks, peak-hour traffic considerations, and comparisons.`,
    path: "/review",
    keywords: [
      "Primarc Aaranya review",
      "Primarc Aaranya pros and cons",
      "Is Primarc Aaranya worth buying",
    ],
  });
}

export default function ReviewPage() {
  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "Article",
            article: {
              headline: "Primarc Aaranya Review: Honest Pros, Risks & Buyer Audit",
              description: `Independent editorial assessment of ${PROJECT_DATA.name} in Bosepukur, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}.`,
              path: "/review",
              datePublished: SITE_CONFIG.lastVerifiedDate,
              dateModified: SITE_CONFIG.lastVerifiedDate,
            },
          },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Honest Review", path: "/review" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`Editorial Buyer Audit · Updated ${SITE_CONFIG.lastVerifiedDate}`}
        title="Primarc Aaranya: Honest Review & Buyer Audit"
        subtitle="A balanced evaluation of location fundamentals, Salient Kolkata planning, construction horizon, traffic trade-offs, and due-diligence checkpoints."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Review" },
        ]}
      />

      <article className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="prose-like border-l-2 border-champagne bg-white p-6 text-sm leading-relaxed text-charcoal-muted shadow-sm sm:p-8">
            <p>
              <strong className="text-forest">Editorial Context:</strong>{" "}
              {PROJECT_DATA.name} (WBRERA:{" "}
              <span className="font-mono font-semibold text-forest">
                {PROJECT_DATA.wbreraNumber}
              </span>
              ) enters the Bosepukur–Kasba micro-market as a single-phase G+23
              community of {PROJECT_DATA.totalUnits} apartments across 3 BHK to 5
              BHK formats. Because it is a fresh {PROJECT_DATA.launchDate}{" "}
              launch targeting {PROJECT_DATA.expectedPossession} possession,
              serious buyers should weigh long-term liveability alongside early
              documentation checks.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <section className="border hairline-forest bg-white p-7 sm:p-8">
              <div className="flex items-center gap-3 border-b border-champagne/35 pb-4">
                <ThumbsUp className="h-5 w-5 text-forest" />
                <h2 className="font-serif text-3xl font-medium text-forest">
                  Strengths (Pros)
                </h2>
              </div>
              <ul className="mt-5 space-y-4">
                {PROJECT_DATA.honestAudit.pros.map((pro) => (
                  <li
                    key={pro}
                    className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-champagne/55 bg-limestone-dark/55 p-7 sm:p-8">
              <div className="flex items-center gap-3 border-b border-champagne/40 pb-4">
                <ThumbsDown className="h-5 w-5 text-champagne" />
                <h2 className="font-serif text-3xl font-medium text-charcoal">
                  Risks &amp; Trade-Offs
                </h2>
              </div>
              <ul className="mt-5 space-y-4">
                {PROJECT_DATA.honestAudit.consAndRisks.map((risk) => (
                  <li
                    key={risk}
                    className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-muted"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-14">
            <YouTubeFacade />
          </div>

          <div className="mt-10">
            <SiteProgressGallery />
          </div>

          <section className="mt-14 border hairline-forest bg-forest p-8 text-limestone sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne-light">
              Recommended Next Reads
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-limestone sm:text-4xl">
              Verify Before You Commit
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-limestone/80">
              Review unit-wise sizing, verify WBRERA disclosures, and compare
              Primarc Aaranya against its sister boutique launch before paying
              any EOI or booking amount.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <Link
                href="/price-list"
                className="group flex flex-col justify-between border border-limestone/20 bg-forest-deep/65 p-5 transition-colors hover:border-champagne"
              >
                <span className="font-serif text-2xl font-medium text-limestone group-hover:text-champagne-light">
                  Price List &amp; Sizes
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-champagne-light">
                  View Table <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/rera-specifications"
                className="group flex flex-col justify-between border border-limestone/20 bg-forest-deep/65 p-5 transition-colors hover:border-champagne"
              >
                <span className="font-serif text-2xl font-medium text-limestone group-hover:text-champagne-light">
                  WBRERA &amp; Caveats
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-champagne-light">
                  Verify Now <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/compare/primarc-aaranya-vs-primarc-aahana"
                className="group flex flex-col justify-between border border-limestone/20 bg-forest-deep/65 p-5 transition-colors hover:border-champagne"
              >
                <span className="font-serif text-2xl font-medium text-limestone group-hover:text-champagne-light">
                  Aaranya vs. Aahana
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-champagne-light">
                  Compare Projects <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 border-t border-limestone/15 pt-6">
              <OpenLeadButton
                source="Review Page CTA"
                className="inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light"
              >
                Request Official Brochure &amp; Cost Sheet
                <ArrowRight className="h-4 w-4" />
              </OpenLeadButton>
            </div>
          </section>
        </div>
      </article>

      <RelatedPagesStrip currentPath="/review" />
    </>
  );
}
