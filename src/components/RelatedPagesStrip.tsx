import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ACTIVE_PROJECT } from "@/config";

interface ClusterPage {
  label: string;
  href: string;
  summary: string;
  tag: string;
}

interface RelatedPagesStripProps {
  currentPath: string;
}

export function RelatedPagesStrip({ currentPath }: RelatedPagesStripProps) {
  const { project, headToHeadComparisons, blogPosts } = ACTIVE_PROJECT;

  const clusterPages: ClusterPage[] = [
    {
      label: "Price List & Sizes",
      href: "/price-list",
      tag: "Pricing & Sizing",
      summary:
        "Compare RERA carpet, portal-listed sizes, SBUA spreads, and plan budgets with the EMI estimator.",
    },
    {
      label: "Interactive Floor Plans",
      href: "/floor-plans",
      tag: "Layouts",
      summary:
        "Switch between configuration layout specs and request high-resolution PDF floor plans.",
    },
    {
      label: "Location & Commute Matrix",
      href: "/location",
      tag: `${project.address.locality} ${project.address.postalCode}`,
      summary: `Click-to-load map pinned to ${project.address.locality} plus categorized transit, school, and hospital access.`,
    },
    {
      label: "WBRERA & Specifications",
      href: "/rera-specifications",
      tag: "Compliance",
      summary: `Verify ${project.wbreraNumber}, read portal discrepancy clarifiers, and review planned amenities.`,
    },
    {
      label: "Honest Review & Buyer Audit",
      href: "/review",
      tag: "Editorial",
      summary: `Balanced breakdown of location strengths, ${project.expectedPossession} timeline, and key buyer risks.`,
    },
    {
      label: "Comparison Hub Index",
      href: "/compare",
      tag: "Comparisons",
      summary: `Browse all head-to-head comparison guides for ${project.name}.`,
    },
    ...headToHeadComparisons.map((comp) => ({
      label: comp.title,
      href: `/compare/${comp.slug}`,
      tag: comp.hubBadge,
      summary: comp.hubTakeaway,
    })),
    ...blogPosts.map((post) => ({
      label: post.label,
      href: `/blog/${post.slug}`,
      tag: "Buyer Guide",
      summary: post.subtitle,
    })),
    {
      label: "Book a Site Visit",
      href: "/site-visit",
      tag: "Visit Scheduler",
      summary: `Reserve a guided tour or online walkthrough within office hours (${project.siteOfficeHours}).`,
    },
    {
      label: "Project Updates Log",
      href: "/updates",
      tag: "Freshness Hub",
      summary:
        "Chronological log covering WBRERA filings, portal audit notes, and official price-sheet status.",
    },
    {
      label: "Frequently Asked Questions",
      href: "/faq",
      tag: "FAQs",
      summary: `Clear answers covering spelling variants, WBRERA checks, possession, and pin code ${project.address.postalCode}.`,
    },
  ];

  const candidates = clusterPages.filter((page) => page.href !== currentPath);

  const hash = Array.from(currentPath).reduce(
    (acc, ch) => acc + ch.charCodeAt(0),
    0
  );
  const start = candidates.length > 0 ? hash % candidates.length : 0;
  const selected: ClusterPage[] = [];
  for (let i = 0; i < Math.min(3, candidates.length); i++) {
    selected.push(candidates[(start + i) % candidates.length]);
  }

  return (
    <section
      aria-labelledby="continue-research-heading"
      className="border-t hairline-forest bg-limestone-dark/55 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
          Next Steps
        </p>
        <h2
          id="continue-research-heading"
          className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl"
        >
          Continue Your Research
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {selected.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group flex flex-col justify-between border hairline-forest bg-white p-6 transition-all hover:border-champagne hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="border border-champagne/40 bg-limestone px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-forest">
                    {page.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-champagne transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-forest group-hover:text-charcoal">
                  {page.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                  {page.summary}
                </p>
              </div>
              <span className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-champagne">
                Explore Page
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
