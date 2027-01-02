import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import { ArtisticImpression } from "@/components/ArtisticImpression";
import { DiscrepancyBanner } from "@/components/DiscrepancyBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { PROJECT_DATA } from "@/data/projectData";
import { PROJECT_IMAGES } from "@/data/siteContent";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Project Overview, Architect & Honest Audit",
    description: `Verified overview of ${PROJECT_DATA.name} by ${PROJECT_DATA.developer} (Architect: ${PROJECT_DATA.architect}): ${PROJECT_DATA.elevation}, ${PROJECT_DATA.totalUnits} apartments, ${PROJECT_DATA.phases}, ${PROJECT_DATA.launchDate} launch, ${PROJECT_DATA.expectedPossession} possession.`,
    path: "/overview",
    keywords: ["Primarc Aaranya specifications", "Salient Kolkata Primarc"],
  });
}

const VERIFIED_FACTS = [
  {
    label: "Project Name",
    value: `${PROJECT_DATA.name} (also searched as "${PROJECT_DATA.alternateSpelling}")`,
  },
  { label: "Developer", value: PROJECT_DATA.developer },
  { label: "Architect & Landscape", value: PROJECT_DATA.architect },
  { label: "WBRERA Registration", value: PROJECT_DATA.wbreraNumber },
  { label: "Site Address", value: PROJECT_DATA.address.fullAddress },
  { label: "Project Status", value: PROJECT_DATA.status },
  { label: "Launch Date", value: PROJECT_DATA.launchDate },
  { label: "Expected Possession", value: PROJECT_DATA.expectedPossession },
  { label: "Elevation", value: PROJECT_DATA.elevation },
  { label: "Total Apartments", value: `${PROJECT_DATA.totalUnits} Units` },
  { label: "Phases", value: PROJECT_DATA.phases },
  { label: "Configurations", value: "3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, 5 BHK" },
  { label: "Pricing Status", value: PROJECT_DATA.pricingStatus },
  { label: "Land Area Note", value: PROJECT_DATA.landAreaNote },
  { label: "Towers / Blocks Note", value: PROJECT_DATA.towersNote },
  { label: "Site Office Hours", value: PROJECT_DATA.siteOfficeHours },
];

export default function OverviewPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            name: `${PROJECT_DATA.name} — Project Overview`,
            description: `Verified facts, Salient Kolkata vision, timeline, and honest audit for ${PROJECT_DATA.name}, Kasba, Kolkata 700042.`,
            path: "/overview",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Overview", path: "/overview" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Verified Fact Sheet"
        title="Project Overview & Specifications"
        subtitle={`A transparent summary of verified facts for ${PROJECT_DATA.name} by ${PROJECT_DATA.developer} (Architect: ${PROJECT_DATA.architect}) at Bosepukur, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Overview" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
                Verified Registration &amp; Scale Table
              </h2>
              <div className="mt-6 overflow-hidden border hairline-forest bg-white">
                <dl className="divide-y divide-forest/10">
                  {VERIFIED_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                        {fact.label}
                      </dt>
                      <dd className="text-sm text-charcoal sm:col-span-2">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <ArtisticImpression
                src={PROJECT_IMAGES.courtyard.src}
                alt={PROJECT_IMAGES.courtyard.alt}
                caption={PROJECT_IMAGES.courtyard.caption}
                aspectClass="aspect-[16/9]"
              />

              <div className="border hairline-forest bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">
                  Architectural Direction
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-forest">
                  {PROJECT_DATA.architect}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {PROJECT_DATA.architectNote}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/residences"
                    className="inline-flex items-center gap-2 border border-forest bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-limestone hover:bg-forest-soft"
                  >
                    Explore Residences
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/enquire"
                    className="inline-flex items-center gap-2 border hairline-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-champagne"
                  >
                    Request Brochure
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="border hairline-forest bg-white p-7">
              <h2 className="font-serif text-2xl font-medium text-forest">
                Pros
              </h2>
              <ul className="mt-4 space-y-3">
                {PROJECT_DATA.honestAudit.pros.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-champagne/45 bg-limestone-dark/50 p-7">
              <h2 className="font-serif text-2xl font-medium text-charcoal">
                Cons &amp; Buyer Risks
              </h2>
              <ul className="mt-4 space-y-3">
                {PROJECT_DATA.honestAudit.consAndRisks.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal-muted"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14">
            <DiscrepancyBanner compact />
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/overview" />
    </>
  );
}
