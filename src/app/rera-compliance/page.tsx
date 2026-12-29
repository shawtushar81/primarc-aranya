import type { Metadata } from "next";
import { AlertCircle, ExternalLink, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: `WBRERA Compliance & Data Caveats — ${PROJECT_DATA.wbreraNumber}`,
    description: `Official WBRERA verification guide for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}). Transparent corrections for conflicting land area, tower counts, pin code 700042, and unrelated scraped listings.`,
    path: "/rera-compliance",
    keywords: [
      PROJECT_DATA.wbreraNumber,
      "Primarc Aaranya RERA",
      "rera.wb.gov.in verification",
    ],
  });
}

const VERIFICATION_STEPS = [
  {
    step: "01",
    title: "Visit the Official WBRERA Portal",
    detail:
      "Open rera.wb.gov.in in your browser to access the West Bengal Real Estate Regulatory Authority public project search.",
  },
  {
    step: "02",
    title: "Enter Registration Number",
    detail: `Search using the exact registration code: ${PROJECT_DATA.wbreraNumber}.`,
  },
  {
    step: "03",
    title: "Verify Sanctioned Land Area & Towers",
    detail:
      "Compare the sanctioned site area, block count, floor plans, and carpet areas against any marketing brochure or third-party portal listing.",
  },
  {
    step: "04",
    title: "Confirm Promoter & Address Details",
    detail: `Verify the promoter entity (${PROJECT_DATA.developer}), site address (PIN ${PROJECT_DATA.address.postalCode}), and declared completion schedule (${PROJECT_DATA.expectedPossession}).`,
  },
];

export default function ReraCompliancePage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            name: `${PROJECT_DATA.name} — WBRERA Compliance & Data Caveats`,
            description: `WBRERA registration details (${PROJECT_DATA.wbreraNumber}) and verified data caveats for ${PROJECT_DATA.name}, Kasba, Kolkata 700042.`,
            path: "/rera-compliance",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "WBRERA Compliance", path: "/rera-compliance" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Regulatory Disclosure"
        title="WBRERA Compliance & Data Caveats"
        subtitle={`Independent verification guide for ${PROJECT_DATA.name}, registered under ${PROJECT_DATA.wbreraNumber}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "WBRERA Compliance" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="border border-champagne/45 bg-forest p-8 text-limestone lg:col-span-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-champagne-light" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne-light">
                  Registered Project ID
                </p>
              </div>
              <p className="mt-5 font-mono text-xl font-semibold tracking-wider text-limestone sm:text-2xl">
                {PROJECT_DATA.wbreraNumber}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-limestone/80">
                Registered project name: <strong>{PROJECT_DATA.name}</strong> (also
                searched as &ldquo;{PROJECT_DATA.alternateSpelling}&rdquo;). Address:{" "}
                {PROJECT_DATA.address.fullAddress}.
              </p>
              <a
                href={PROJECT_DATA.wbreraPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
              >
                Open rera.wb.gov.in
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="mt-8 border-t border-limestone/15 pt-5">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-champagne-light">
                  Marketing Partner Agent Registration
                </p>
                <p className="mt-1 font-mono text-xs text-limestone">
                  {SITE_CONFIG.wbreraAgentId}
                </p>
                <p className="mt-2 text-xs text-limestone/70">
                  Update <code>SITE_CONFIG.wbreraAgentId</code> in{" "}
                  <code>src/data/projectData.ts</code> before live advertising.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
                How to Verify Directly on WBRERA
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {VERIFICATION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border hairline-forest bg-white p-6"
                  >
                    <p className="font-serif text-3xl font-medium text-champagne">
                      {item.step}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-medium text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h2 className="mt-16 font-serif text-3xl font-medium text-forest sm:text-4xl">
            Known Portal Data Caveats &amp; Corrections
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PROJECT_DATA.dataCaveats.map((caveat) => (
              <div
                key={caveat.title}
                className="border border-champagne/40 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-forest">
                      {caveat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {caveat.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/rera-compliance" />
    </>
  );
}
