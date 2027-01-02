import type { Metadata } from "next";
import { MapPin, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { WbreraLink } from "@/components/WbreraLink";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  SITE_URL,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Enquire — Request Brochure, Floor Plans & Price on Request",
    description: `Submit an enquiry for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) in Bosepukur, Kasba, Kolkata ${PROJECT_DATA.address.postalCode} to request brochure, floor plans, and official cost sheet.`,
    path: "/enquire",
    keywords: ["Primarc Aaranya brochure", "Primarc Aaranya price on request"],
  });
}

export default function EnquirePage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Enquire — ${PROJECT_DATA.name}`,
    url: `${SITE_URL}/enquire`,
    description: `Enquiry page for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) at Kasba, Kolkata 700042, Price on Request.`,
  };

  return (
    <>
      <JsonLd
        data={[
          contactPageSchema,
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Enquire", path: "/enquire" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Price on Request"
        title="Register Your Interest"
        subtitle="Request the official brochure, sanctioned unit plans, and current cost sheet for 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, and 5 BHK residences at Primarc Aaranya."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Enquire" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
                Enquiry Form
              </h2>
              <p className="mb-6 mt-2 text-sm text-charcoal-muted">
                All fields marked with an asterisk (*) are required to validate your
                enquiry request.
              </p>
              <EnquiryForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="border hairline-forest bg-forest p-7 text-limestone">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-champagne-light" />
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-light">
                    Site Address
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-limestone/85">
                  {PROJECT_DATA.address.fullAddress}
                </p>
                <p className="mt-3 text-xs text-limestone/65">
                  {PROJECT_DATA.siteOfficeHours}
                </p>
              </div>

              <div className="border hairline-forest bg-white p-7">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-champagne" />
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                    Verified Summary
                  </h2>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-charcoal-muted">
                      WBRERA Number
                    </dt>
                    <dd className="font-mono font-semibold text-forest">
                      <WbreraLink className="inline-flex items-center gap-1 underline decoration-champagne underline-offset-2 hover:text-champagne" />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-charcoal-muted">
                      Developer &amp; Architect
                    </dt>
                    <dd className="text-charcoal">
                      {PROJECT_DATA.developer} &middot; {PROJECT_DATA.architect}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-charcoal-muted">
                      Scale &amp; Timeline
                    </dt>
                    <dd className="text-charcoal">
                      {PROJECT_DATA.elevation}, {PROJECT_DATA.totalUnits} Apartments (
                      {PROJECT_DATA.phases}) &middot; Possession:{" "}
                      {PROJECT_DATA.expectedPossession}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-charcoal-muted">
                      Channel Partner Agent ID
                    </dt>
                    <dd className="font-mono text-xs text-forest">
                      {SITE_CONFIG.wbreraAgentId}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/enquire" />
    </>
  );
}
