import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { ArtisticImpression } from "@/components/ArtisticImpression";
import { JsonLd } from "@/components/JsonLd";
import { OpenLeadButton } from "@/components/OpenLeadButton";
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
    title: "Residences & Configurations — 3 to 5 BHK Sizes",
    description:
      "Detailed RERA carpet areas, portal-listed sizes, and super built-up areas for 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, and 5 BHK apartments at Primarc Aaranya, Kasba, Kolkata 700042. Pricing: Price on Request.",
    path: "/residences",
    keywords: [
      "Primarc Aaranya 3 BHK",
      "Primarc Aaranya 3.5 BHK",
      "Primarc Aaranya 4 BHK",
      "Primarc Aaranya 4.5 BHK",
      "Primarc Aaranya 5 BHK",
    ],
  });
}

export default function ResidencesPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            name: `${PROJECT_DATA.name} — Residences & Configurations`,
            description:
              "Verified RERA carpet ranges and portal-listed sizes for 3 BHK to 5 BHK apartments at Primarc Aaranya, Kasba, Kolkata 700042. All pricing strictly Price on Request.",
            path: "/residences",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Residences", path: "/residences" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="3 BHK · 3.5 BHK · 4 BHK · 4.5 BHK · 5 BHK"
        title="Residences & Configurations"
        subtitle={`${PROJECT_DATA.totalUnits} apartments across ${PROJECT_DATA.elevation}. Published RERA carpet areas are presented separately from portal-listed and super built-up figures.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Residences" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ArtisticImpression
                src={PROJECT_IMAGES.interior.src}
                alt={PROJECT_IMAGES.interior.alt}
                caption={PROJECT_IMAGES.interior.caption}
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                Pricing Policy
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
                Price on Request
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                {PROJECT_DATA.pricingStatus}. No estimated or invented rupee figures
                are published on this portal.
              </p>
              <OpenLeadButton
                source="Residences Hero CTA"
                className="mt-6 inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
              >
                Request Official Cost Sheet
                <ArrowRight className="h-4 w-4" />
              </OpenLeadButton>
            </div>
          </div>

          <div className="space-y-6">
            {PROJECT_DATA.configurations.map((config) => (
              <article
                id={config.id}
                key={config.id}
                className="scroll-mt-24 grid gap-6 border hairline-forest bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <h2 className="font-serif text-4xl font-medium text-forest">
                    {config.bhk}
                  </h2>
                  <dl className="mt-3 space-y-1 text-xs text-charcoal-muted">
                    <div>
                      <dt className="inline font-semibold text-charcoal">
                        RERA Carpet:{" "}
                      </dt>
                      <dd className="inline">{config.reraCarpetSqm}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-charcoal">
                        Sq. ft. equiv.:{" "}
                      </dt>
                      <dd className="inline">{config.reraCarpetSqft}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-charcoal">
                        Portal Area:{" "}
                      </dt>
                      <dd className="inline">{config.portalListedAreaSqft}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-charcoal">SBUA: </dt>
                      <dd className="inline">{config.superBuiltUpSqft}</dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-charcoal-muted">
                    {config.idealFor}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {config.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-charcoal"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-start border-t border-forest/10 pt-5 lg:col-span-3 lg:items-end lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
                    Official Price
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-forest">
                    {config.priceStatus}
                  </p>
                  <OpenLeadButton
                    bhk={config.bhk}
                    source={`Residences Card (${config.bhk})`}
                    className="mt-4 inline-flex items-center gap-2 border border-champagne px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-champagne hover:text-forest-deep"
                  >
                    Request Plan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </OpenLeadButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/residences" />
    </>
  );
}
