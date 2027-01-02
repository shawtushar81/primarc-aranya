import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Scale } from "lucide-react";
import {
  ComparisonTable,
  type ComparisonRow,
} from "@/components/ComparisonTable";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { TrackedWhatsAppLink } from "@/components/TrackedLink";
import { PROJECT_DATA } from "@/data/projectData";

export interface HeadToHeadFaq {
  question: string;
  answer: string;
}

interface HeadToHeadComparisonProps {
  path: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  articleHeadline: string;
  articleDescription: string;
  competitorName: string;
  framingTitle: string;
  framingParagraphs: string[];
  tableCaption: string;
  rows: ComparisonRow[];
  chooseAaranyaPoints: string[];
  chooseCompetitorPoints: string[];
  faqs: HeadToHeadFaq[];
}

export function HeadToHeadComparison({
  path,
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  articleHeadline,
  articleDescription,
  competitorName,
  framingTitle,
  framingParagraphs,
  tableCaption,
  rows,
  chooseAaranyaPoints,
  chooseCompetitorPoints,
  faqs,
}: HeadToHeadComparisonProps) {
  const columns = [
    { key: "attribute", label: "Parameter" },
    { key: "aaranya", label: PROJECT_DATA.name },
    { key: "competitor", label: competitorName },
  ];

  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "Article",
            article: {
              headline: articleHeadline,
              description: articleDescription,
              path,
            },
          },
          { type: "FAQPage", items: faqs },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Compare", path: "/compare" },
              { name: breadcrumbLabel, path },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Compare", href: "/compare" },
          { label: breadcrumbLabel },
        ]}
      />

      <article className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 max-w-4xl border-l-2 border-champagne bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
              {framingTitle}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-charcoal-muted">
              {framingParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mb-5 flex items-center gap-2 text-champagne">
            <Scale className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em]">
              Verified Side-by-Side Comparison
            </p>
          </div>

          <ComparisonTable
            caption={tableCaption}
            columns={columns}
            rows={rows}
            minWidthClass="min-w-[700px]"
          />

          <p className="mt-4 text-xs leading-relaxed text-charcoal-muted">
            Transparency Note: Unverified competitor carpet areas, pricing,
            possession timelines, and WBRERA IDs are intentionally marked with
            their exact verification prompt rather than estimated. Confirm all
            active filings on{" "}
            <a
              href={PROJECT_DATA.wbreraPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-forest underline decoration-champagne underline-offset-4"
            >
              rera.wb.gov.in
            </a>
            .
          </p>

          {/* Decision Helper Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <section className="border-2 border-champagne bg-forest p-7 text-limestone sm:p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
                Who Should Pick Which?
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-limestone">
                Choose {PROJECT_DATA.name} if&hellip;
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-limestone/85">
                {chooseAaranyaPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border hairline-forest bg-white p-7 text-charcoal sm:p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne">
                Who Should Pick Which?
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-forest">
                Choose {competitorName} if&hellip;
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-charcoal-muted">
                {chooseCompetitorPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Combined Modal + WhatsApp CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border hairline-gold bg-forest-deep p-7 text-limestone sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
                Unbiased Side-by-Side Dossier
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-limestone sm:text-3xl">
                Get Side-by-Side Floor Plans &amp; Latest Availability
              </h2>
              <p className="mt-1.5 text-sm text-limestone/80">
                Compare official {PROJECT_DATA.name} unit sheets alongside{" "}
                {competitorName} updates directly via WhatsApp or callback.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <OpenLeadButton
                intent={`Side-by-Side Floor Plans: ${PROJECT_DATA.name} vs ${competitorName}`}
                source={`Compare CTA (${competitorName})`}
                className="inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
              >
                Request Floor Plans
                <ArrowRight className="h-4 w-4" />
              </OpenLeadButton>
              <TrackedWhatsAppLink
                context={`compare_cta:${competitorName}`}
                intent={`side-by-side floor plans comparing ${PROJECT_DATA.name} and ${competitorName}`}
                className="inline-flex items-center gap-2 border border-limestone/40 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:border-champagne-light hover:text-champagne-light"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Comparison
              </TrackedWhatsAppLink>
            </div>
          </div>

          {/* Quick Cluster Links */}
          <div className="mt-10 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.16em]">
            <Link
              href="/price-list"
              className="border hairline-forest bg-white px-4 py-2.5 text-forest hover:border-champagne"
            >
              Price List &amp; Sizes
            </Link>
            <Link
              href="/floor-plans"
              className="border hairline-forest bg-white px-4 py-2.5 text-forest hover:border-champagne"
            >
              Interactive Floor Plans
            </Link>
            <Link
              href="/compare"
              className="border hairline-forest bg-white px-4 py-2.5 text-forest hover:border-champagne"
            >
              All Comparisons Hub
            </Link>
          </div>

          {/* Tailored FAQs */}
          <section className="mt-16 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
              Tailored Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              {PROJECT_DATA.name} vs {competitorName} FAQs
            </h2>
            <div className="mt-6 border hairline-forest bg-white px-6 py-2 sm:px-8">
              <FaqAccordion items={faqs} />
            </div>
          </section>
        </div>
      </article>

      <RelatedPagesStrip currentPath={path} />
    </>
  );
}
