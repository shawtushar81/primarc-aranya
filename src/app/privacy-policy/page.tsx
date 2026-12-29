import type { Metadata } from "next";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { PageHero } from "@/components/PageHero";
import { SiblingLinks } from "@/components/SiblingLinks";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Privacy Policy (DPDP Act Aligned)",
    description: `Lead privacy policy for ${SITE_CONFIG.brandPortalName} aligned with India's Digital Personal Data Protection (DPDP) Act — covering phone/enquiry usage, opt-out contact, and analytics disclosure.`,
    path: "/privacy-policy",
  });
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Privacy Policy", path: "/privacy-policy" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`DPDP-Aligned Notice · Updated ${SITE_CONFIG.lastVerifiedDate}`}
        title="Privacy Policy"
        subtitle="How enquiry details, mobile numbers, and campaign attribution parameters are collected, used, and safeguarded on this portal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8 border hairline-forest bg-white p-7 text-sm leading-relaxed text-charcoal-muted sm:p-10">
          <div>
            <h2 className="font-serif text-2xl font-medium text-forest">
              1. Scope &amp; Consent (DPDP Act, 2023)
            </h2>
            <p className="mt-2">
              This privacy notice applies to{" "}
              <strong>{SITE_CONFIG.brandPortalName}</strong>, operated by{" "}
              <strong>{SITE_CONFIG.partnerCompanyName}</strong> (WBRERA Agent
              ID: <span className="font-mono">{SITE_CONFIG.wbreraAgentId}</span>
              ). By submitting an enquiry form or clicking a WhatsApp/call link,
              you voluntarily consent to the processing of your contact
              information strictly for the purpose stated at collection, in line
              with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-forest">
              2. Information We Collect
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Enquiry Details:</strong> Full name, 10-digit Indian
                mobile number, optional email address, preferred BHK
                configuration, and optional enquiry message.
              </li>
              <li>
                <strong>Attribution Metadata:</strong> Standard URL campaign
                parameters (<code>utm_source</code>, <code>utm_medium</code>,{" "}
                <code>utm_campaign</code>, <code>utm_term</code>,{" "}
                <code>utm_content</code>) temporarily held in browser{" "}
                <code>sessionStorage</code> to understand which information
                source referred your visit.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-forest">
              3. How Your Information Is Used
            </h2>
            <p className="mt-2">
              Submitted phone numbers and enquiry preferences are used solely to
              share requested official brochures, floor plans, cost sheets, or
              site-visit scheduling assistance for{" "}
              <strong>{PROJECT_DATA.name}</strong> ({PROJECT_DATA.wbreraNumber}
              ). We do not sell your personal contact details to unrelated
              marketers.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-forest">
              4. Third-Party Analytics &amp; Embedded Services
            </h2>
            <p className="mt-2">
              Where enabled by the portal administrator, aggregate analytics and
              advertising tags (such as Google Analytics 4 and Meta Pixel) may
              be configured via environment variables to measure page
              performance and campaign attribution. External interactive Google
              Maps embeds on our Location page use a click-to-load facade so
              third-party map scripts do not load until you explicitly opt in.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-forest">
              5. Your Rights, Withdrawal of Consent &amp; Opt-Out
            </h2>
            <p className="mt-2">
              You may request access, correction, or deletion of your enquiry
              data, or withdraw consent for follow-up calls/WhatsApp messages at
              any time, by emailing{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-forest underline decoration-champagne underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
              . Please mention the phone number used in your enquiry so we can
              process your request promptly.
            </p>
          </div>
        </div>
      </section>

      <SiblingLinks currentPath="/privacy-policy" />
    </>
  );
}
