import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FloorPlanTabs } from "@/components/FloorPlanTabs";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { PROJECT_DATA } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Primarc Aaranya Floor Plans — 3, 3.5, 4, 4.5 & 5 BHK Layouts",
    description: `Explore interactive layout specs for 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, and 5 BHK apartments at ${PROJECT_DATA.name}, Rathtala More, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}. Request official PDF floor plans.`,
    path: "/floor-plans",
    keywords: [
      "Primarc Aaranya floor plans",
      "Primarc Aaranya 3 BHK layout",
      "Primarc Aaranya 4 BHK floor plan PDF",
      "Primarc Aaranya 5 BHK blueprint",
    ],
  });
}

export default function FloorPlansPage() {
  return (
    <>
      <JsonLdSchema
        schemas={[
          { type: "ApartmentComplex" },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Floor Plans", path: "/floor-plans" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`${PROJECT_DATA.elevation} · ${PROJECT_DATA.totalUnits} Apartments`}
        title="Floor Plans & Unit Layouts"
        subtitle="Switch between all five configurations to review exact size disclosures, ideal buyer profiles, and layout highlights, or request the high-resolution PDF dossier."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Floor Plans" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <FloorPlanTabs />

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border hairline-gold bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                Compare All Five Configurations Side by Side
              </h2>
              <p className="mt-1 text-sm text-charcoal-muted">
                Review RERA carpet areas (sq. m. &amp; sq. ft.), portal-listed
                areas, SBUA ranges, and the West Bengal buyer cost checklist.
              </p>
            </div>
            <Link
              href="/price-list"
              className="inline-flex shrink-0 items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
            >
              View Price List &amp; Table
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/floor-plans" />
    </>
  );
}
