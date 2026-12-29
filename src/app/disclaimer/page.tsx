import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Disclaimer — Authorized Marketing Partner / Independent Information Portal",
    description: `Legal disclaimer and WBRERA compliance notice for ${SITE_CONFIG.brandPortalName}. Not the official Primarc Group website (primarc.in). Project WBRERA: ${PROJECT_DATA.wbreraNumber}.`,
    path: "/disclaimer",
  });
}

export default function DisclaimerPage() {
  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Disclaimer", path: "/disclaimer" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow="Compliance & Legal Notice"
        title="Disclaimer"
        subtitle="Authorized Marketing Partner / Independent Information Portal disclosure and WBRERA verification guidance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Disclaimer" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-6 lg:px-10">
          <div className="border-2 border-champagne bg-forest p-7 text-limestone sm:p-8">
            <div className="flex items-center gap-3 text-champagne-light">
              <ShieldCheck className="h-6 w-6" />
              <h2 className="font-serif text-2xl font-medium text-limestone">
                Not the Official Developer Website
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-limestone/85">
              This website (<strong>{SITE_CONFIG.brandPortalName}</strong>,
              operated by <strong>{SITE_CONFIG.partnerCompanyName}</strong>) is
              an{" "}
              <strong>
                Authorized Marketing Partner / Independent Information Portal
              </strong>{" "}
              and is <strong>not</strong> the official website of{" "}
              {PROJECT_DATA.developer} or Primarc Group ({" "}
              <a
                href="https://primarc.in"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-champagne-light underline-offset-4 hover:text-champagne-light"
              >
                primarc.in
              </a>
              ).
            </p>
            <dl className="mt-6 grid gap-4 border-t border-limestone/15 pt-5 text-xs sm:grid-cols-2">
              <div>
                <dt className="uppercase tracking-[0.16em] text-champagne-light">
                  Project WBRERA ID
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-limestone">
                  {PROJECT_DATA.wbreraNumber}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.16em] text-champagne-light">
                  WBRERA Channel Partner Agent ID
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-champagne-light">
                  {SITE_CONFIG.wbreraAgentId}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-6 border hairline-forest bg-white p-7 text-sm leading-relaxed text-charcoal-muted sm:p-9">
            <div>
              <h2 className="font-serif text-2xl font-medium text-forest">
                Information Accuracy &amp; Verification
              </h2>
              <p className="mt-2">
                All project specifications, portal-listed sizes, and
                connectivity distances are provided strictly for general
                informational purposes as of{" "}
                <strong>{SITE_CONFIG.lastVerifiedDate}</strong>. Pricing for{" "}
                {PROJECT_DATA.name} is strictly listed as{" "}
                <strong>Price on Request</strong>. Prospective purchasers are
                advised to independently verify sanctioned land area, tower
                counts, carpet areas, approvals, and payment schedules on the
                official WBRERA portal before entering any transaction.
              </p>
              <a
                href={PROJECT_DATA.wbreraPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
              >
                Verify on rera.wb.gov.in
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-medium text-forest">
                Artistic Impressions &amp; Visuals
              </h2>
              <p className="mt-2">
                Architectural visuals, courtyard renderings, interior concepts,
                and blurred blueprint placeholders displayed on this portal are
                artistic impressions and illustrative representations only, not
                to scale. Final apartment finishes, layouts, and common
                amenities shall be governed strictly by the official agreement
                for sale and WBRERA-sanctioned plans.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-medium text-forest">
                Related Compliance Disclosures
              </h2>
              <p className="mt-2">
                See our{" "}
                <Link
                  href="/rera-specifications"
                  className="font-medium text-forest underline decoration-champagne underline-offset-4"
                >
                  WBRERA &amp; Data Caveats
                </Link>{" "}
                page and{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-forest underline decoration-champagne underline-offset-4"
                >
                  Privacy Policy
                </Link>{" "}
                for additional disclosures.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/disclaimer" />
    </>
  );
}
