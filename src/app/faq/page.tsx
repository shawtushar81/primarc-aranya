import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { FAQS } from "@/data/faqs";
import { PROJECT_DATA } from "@/data/projectData";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getWebPageSchema,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Frequently Asked Questions (FAQ)",
    description: `Verified answers to common questions about ${PROJECT_DATA.name} (${PROJECT_DATA.alternateSpelling}) in Kasba, Kolkata: WBRERA ID, carpet areas, possession date, Aahana differences, and portal discrepancies.`,
    path: "/faq",
    keywords: ["Primarc Aaranya FAQ", "Primarc Aranya vs Aaranya"],
  });
}

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          getFaqSchema(FAQS),
          getWebPageSchema({
            name: `${PROJECT_DATA.name} — Frequently Asked Questions`,
            description: `Verified buyer FAQs for ${PROJECT_DATA.name} at Bosepukur, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}.`,
            path: "/faq",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Verified Answers"
        title="Frequently Asked Questions"
        subtitle="Clear responses covering dual spelling, WBRERA registration, unit sizes, possession timeline, Primarc Aahana differences, and aggregator data discrepancies."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
            Key Project &amp; Compliance Questions
          </h2>
          <div className="mt-8 border hairline-forest bg-white px-6 py-2 sm:px-8">
            <FaqAccordion items={FAQS} />
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border hairline-gold bg-forest p-8 text-limestone sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-2xl font-medium text-limestone">
                Need official floor plans or cost sheets?
              </h3>
              <p className="mt-1 text-sm text-limestone/80">
                {PROJECT_DATA.pricingStatus}
              </p>
            </div>
            <OpenLeadButton
              source="FAQ Footer CTA"
              className="inline-flex shrink-0 items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" />
            </OpenLeadButton>
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/faq" />
    </>
  );
}
