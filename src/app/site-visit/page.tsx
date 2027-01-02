import type { Metadata } from "next";
import { Check, Clock, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { MapFacade } from "@/components/MapFacade";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { SiteVisitScheduler } from "@/components/SiteVisitScheduler";
import { WbreraLink } from "@/components/WbreraLink";
import { PROJECT_DATA } from "@/data/projectData";
import { MAPS_SEARCH_URL } from "@/data/siteContent";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title:
      "Book Primarc Aaranya Site Visit — Rathtala More, Kasba, Kolkata (Timing & Directions)",
    description: `Schedule a guided site visit or online video walkthrough for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) at ${PROJECT_DATA.address.fullAddress}. Office hours: ${PROJECT_DATA.siteOfficeHours}.`,
    path: "/site-visit",
    keywords: [
      "Primarc Aaranya site visit",
      "Primarc Aaranya site office timing",
      "Rathtala More Kasba directions",
    ],
  });
}

const VISIT_CHECKLIST = [
  {
    title: "Test Peak-Hour Approach Traffic",
    detail:
      "Drive the approach from Bijon Setu and Acropolis Mall (~5 mins off-peak) during weekday rush hours to evaluate real-world daily commute timings at Rathtala More.",
  },
  {
    title: "Check the WBRERA Display Board",
    detail: `Verify the sanctioned registration number (${PROJECT_DATA.wbreraNumber}), sanctioned land area (resolving the 5.25 vs 9.26 acres portal variance), and final block/tower count on site.`,
  },
  {
    title: "Review Sample Floor-Plan Orientation",
    detail:
      "Confirm natural light, cross-ventilation, balcony exposure, and exact RERA carpet dimensions across 3 BHK to 5 BHK stacks before shortlisting a unit.",
  },
];

export default function SiteVisitPage() {
  return (
    <>
      <JsonLdSchema
        schemas={[
          { type: "ApartmentComplex" },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Book Site Visit", path: "/site-visit" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`${PROJECT_DATA.siteOfficeHours} · Kolkata ${PROJECT_DATA.address.postalCode}`}
        title="Book a Guided Site Visit"
        subtitle={`Pick a preferred date and time slot for ${PROJECT_DATA.name} at Rathtala More, Bosepukur, Kasba — or start with an online video walkthrough.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Site Visit" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SiteVisitScheduler />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="border border-champagne/45 bg-forest p-7 text-limestone">
                <div className="flex items-center gap-2 text-champagne-light">
                  <MapPin className="h-5 w-5" />
                  <p className="text-xs font-semibold uppercase tracking-[0.22em]">
                    Verified Site Office
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-limestone">
                  {PROJECT_DATA.address.fullAddress}
                </h2>
                <p className="mt-4 inline-flex items-center gap-2 text-xs text-champagne-light">
                  <Clock className="h-4 w-4" />
                  <span>{PROJECT_DATA.siteOfficeHours}</span>
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs text-limestone/85">
                  <ShieldCheck className="h-4 w-4 text-champagne-light" />
                  <WbreraLink className="inline-flex items-center gap-1 font-mono underline decoration-champagne/70 underline-offset-2 hover:text-champagne-light" />
                </p>
                <a
                  href={MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border border-champagne bg-champagne px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-deep hover:bg-champagne-light"
                >
                  Open Directions in Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="border hairline-forest bg-white p-6">
                <h2 className="font-serif text-2xl font-medium text-forest">
                  What to Verify During Your Rathtala More Visit
                </h2>
                <ul className="mt-4 space-y-4">
                  {VISIT_CHECKLIST.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-charcoal-muted">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-16">
            <h2 className="mb-5 font-serif text-3xl font-medium text-forest">
              Directions &amp; Interactive Map
            </h2>
            <MapFacade />
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/site-visit" />
    </>
  );
}
