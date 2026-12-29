import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { ArtisticImpression } from "@/components/ArtisticImpression";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import {
  NEARBY_COMPETITORS,
  PRIMARC_AAHANA_COMPARISON,
} from "@/data/competitors";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PROJECT_IMAGES } from "@/data/siteContent";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title:
      "New Luxury Projects Near Acropolis Mall & Kasba, Kolkata (2026–2027 Guide)",
    description:
      "Buyer's guide to 3, 4 & 5 BHK luxury apartments near Acropolis Mall, Rathtala More, and Hemanta Mukhopadhyay Metro in Kasba, Kolkata — featuring Primarc Aaranya, Primarc Aahana, Ambuja Utpalaa, and Merlin Niyasa.",
    path: "/blog/luxury-projects-near-acropolis-mall-kasba",
    keywords: [
      "new luxury projects in Kasba Kolkata 2026",
      "4 BHK luxury flats near Acropolis Mall",
      "luxury apartments near Rathtala More",
      "flats near Hemanta Mukhopadhyay Metro",
    ],
  });
}

export default function LuxuryProjectsKasbaGuidePage() {
  const utpalaa = NEARBY_COMPETITORS.find((c) => c.slug === "ambuja-utpalaa");
  const niyasa = NEARBY_COMPETITORS.find((c) => c.slug === "merlin-niyasa");

  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "Article",
            article: {
              headline:
                "New Luxury Projects Near Acropolis Mall & Kasba, Kolkata (2026–2027 Buyer Guide)",
              description:
                "Comprehensive local guide covering 3–5 BHK luxury launches near Rathtala More, Acropolis Mall, and Hemanta Mukhopadhyay Metro Station in Kasba, Kolkata 700042.",
              path: "/blog/luxury-projects-near-acropolis-mall-kasba",
              datePublished: SITE_CONFIG.lastVerifiedDate,
              dateModified: SITE_CONFIG.lastVerifiedDate,
            },
          },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              {
                name: "Luxury Projects Near Acropolis Mall, Kasba",
                path: "/blog/luxury-projects-near-acropolis-mall-kasba",
              },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`Local Buyer Guide · Updated ${SITE_CONFIG.lastVerifiedDate}`}
        title="New Luxury Projects Near Acropolis Mall & Kasba (2026–2027)"
        subtitle="Evaluating gated 3, 4 & 5 BHK residences around Rathtala More, Rashbehari Connector, and Hemanta Mukhopadhyay Metro Station."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Kasba Luxury Guide" },
        ]}
      />

      <article className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="text-base leading-relaxed text-charcoal-muted">
            Homebuyers searching for{" "}
            <strong className="text-charcoal">
              new luxury projects in Kasba, Kolkata in 2026 and 2027
            </strong>{" "}
            face a classic trade-off: inner Kasba and Bosepukur offer immediate
            access to Ballygunge, Acropolis Mall, and South Point School, yet
            most legacy supply consists of older G+4 standalone buildings. Modern
            gated high-rises with clubhouse amenities and basement parking remain
            scarce along the Rathtala More&ndash;EM Bypass link.
          </p>

          <h2 className="mt-12 font-serif text-3xl font-medium text-forest sm:text-4xl">
            Why Rathtala More &amp; Hemanta Mukhopadhyay Metro Stand Out
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
            The Orange Line&apos;s{" "}
            <strong>Hemanta Mukhopadhyay Metro Station</strong> (Ruby Crossing)
            and the Rashbehari Connector have tightened east&ndash;west links
            between South Kolkata, Sector V, and the Airport corridor. Projects
            positioned between Ballygunge Junction Railway Station and Ruby
            Crossing serve both established South Kolkata families and dual-income
            households working along EM Bypass.
          </p>

          {/* #1 Spotlight: Primarc Aaranya */}
          <section className="mt-12 border-2 border-champagne bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne/35 pb-4">
              <span className="border border-champagne bg-champagne/15 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest">
                #1 Featured Kasba Launch
              </span>
              <span className="font-mono text-xs font-semibold text-forest">
                {PROJECT_DATA.wbreraNumber}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-3xl font-medium text-forest sm:text-4xl">
              1. {PROJECT_DATA.name} (Rathtala More, Bosepukur)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              For buyers specifically targeting{" "}
              <strong>4 BHK luxury flats near Acropolis Mall</strong> or rare
              3.5 / 4.5 BHK flexible floorplates, {PROJECT_DATA.name} by{" "}
              {PROJECT_DATA.developer} (architect:{" "}
              <strong>{PROJECT_DATA.architect}</strong>) is the flagship December
              2026 launch right at {PROJECT_DATA.address.fullAddress}.
            </p>

            <div className="mt-6">
              <ArtisticImpression
                src={PROJECT_IMAGES.hero.src}
                alt={PROJECT_IMAGES.hero.alt}
                caption={PROJECT_IMAGES.hero.caption}
                aspectClass="aspect-[16/9]"
              />
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              <li className="flex items-start gap-2.5 text-sm text-charcoal">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>
                  {PROJECT_DATA.elevation} &middot; {PROJECT_DATA.totalUnits}{" "}
                  apartments ({PROJECT_DATA.phases})
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-charcoal">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>3, 3.5, 4, 4.5 &amp; 5 BHK configurations</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-charcoal">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>
                  Acropolis Mall (~5 mins) &amp; Metro (~1.93 km)
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-charcoal">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>
                  Expected possession: {PROJECT_DATA.expectedPossession}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/price-list"
                className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
              >
                View Unit Sizes &amp; Cost Guide
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/review"
                className="inline-flex items-center gap-2 border hairline-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:border-champagne"
              >
                Read Honest Pros &amp; Risks
              </Link>
            </div>
          </section>

          {/* Mid-Article Lead Card */}
          <div className="my-12 border hairline-gold bg-forest p-7 text-limestone sm:p-9">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
              Price on Request &middot; Verified Brochure
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-limestone">
              Comparing 3.5 BHK, 4 BHK &amp; 5 BHK Plans in Kasba?
            </h3>
            <p className="mt-2 max-w-xl text-sm text-limestone/80">
              Get the official {PROJECT_DATA.name} floor-plan PDF and stamped
              cost sheet once released — zero spam, zero invented estimates.
            </p>
            <OpenLeadButton
              bhk="4 BHK"
              source="Kasba Blog Mid-Article Card"
              className="mt-6 inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light"
            >
              Request Brochure &amp; 4 BHK Plan
              <ArrowRight className="h-4 w-4" />
            </OpenLeadButton>
          </div>

          <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
            Notable Alternatives to Cross-Shop Near Acropolis &amp; EM Bypass
          </h2>

          <div className="mt-6 space-y-6">
            <section className="border hairline-forest bg-white p-6">
              <h3 className="font-serif text-2xl font-medium text-forest">
                2. {PRIMARC_AAHANA_COMPARISON.aahana.name} (Boutique Kasba Sister
                Launch)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                Also by Primarc Projects,{" "}
                <strong>{PRIMARC_AAHANA_COMPARISON.aahana.name}</strong> (
                <span className="font-mono text-xs text-forest">
                  {PRIMARC_AAHANA_COMPARISON.aahana.wbrera}
                </span>
                ) targets ultra-low-density buyers with{" "}
                {PRIMARC_AAHANA_COMPARISON.aahana.scale} across{" "}
                {PRIMARC_AAHANA_COMPARISON.aahana.configurations} and{" "}
                {PRIMARC_AAHANA_COMPARISON.aahana.possession} possession. Read
                our full{" "}
                <Link
                  href="/compare/primarc-aaranya-vs-primarc-aahana"
                  className="font-medium text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
                >
                  Primarc Aaranya vs Primarc Aahana comparison
                </Link>
                .
              </p>
            </section>

            {utpalaa && (
              <section className="border hairline-forest bg-white p-6">
                <h3 className="font-serif text-2xl font-medium text-forest">
                  3. {utpalaa.name} ({utpalaa.microMarket})
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  Situated {utpalaa.distanceFromAaranya} from Primarc Aaranya,{" "}
                  {utpalaa.name} by {utpalaa.developer} is a prominent EM Bypass
                  alternative. {utpalaa.positioningSummary} Always verify active
                  phase registrations directly on{" "}
                  <span className="font-medium text-forest">
                    rera.wb.gov.in
                  </span>
                  .
                </p>
              </section>
            )}

            {niyasa && (
              <section className="border hairline-forest bg-white p-6">
                <h3 className="font-serif text-2xl font-medium text-forest">
                  4. {niyasa.name} ({niyasa.microMarket})
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  Offering {niyasa.configurations} ({niyasa.distanceFromAaranya}
                  ), {niyasa.name} by {niyasa.developer} is frequently
                  shortlisted by buyers comparing half-bedroom study formats.{" "}
                  {niyasa.positioningSummary}
                </p>
              </section>
            )}
          </div>

          <div className="mt-10 flex items-start gap-3 border-l-2 border-champagne bg-limestone-dark/65 p-5 text-xs leading-relaxed text-charcoal-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <p>
              <strong>Verification Tip:</strong> Before shortlisting any{" "}
              <em>luxury apartment near Rathtala More or EM Bypass</em>, check
              pin code accuracy (<strong>700042</strong> for Kasba Ward No. 91)
              and cross-reference the WBRERA number on{" "}
              <a
                href={PROJECT_DATA.wbreraPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline"
              >
                rera.wb.gov.in
              </a>
              .
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em]">
            <Link
              href="/compare/primarc-aaranya-vs-nearby-projects"
              className="inline-flex items-center gap-1.5 text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
            >
              View Full 7-Project Comparison Table
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/location"
              className="inline-flex items-center gap-1.5 text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
            >
              <MapPin className="h-3.5 w-3.5" />
              Interactive Kasba Map &amp; Commute Matrix
            </Link>
          </div>
        </div>
      </article>

      <SiblingLinks currentPath="/blog/luxury-projects-near-acropolis-mall-kasba" />
    </>
  );
}
