import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { NAV_ITEMS, PORTAL_DISCLAIMER } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="border-t border-champagne/40 bg-forest-deep text-limestone">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-16 lg:px-10 lg:pb-16">
        <div className="grid gap-12 border-b border-limestone/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl font-medium tracking-[0.05em] text-limestone">
              {PROJECT_DATA.name}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-champagne-light">
              By {PROJECT_DATA.developer} &middot; Architect: {PROJECT_DATA.architect}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-limestone/80">
              {PROJECT_DATA.address.fullAddress}
            </p>
            <p className="mt-3 text-xs tracking-wide text-limestone/65">
              Also searched as &ldquo;{PROJECT_DATA.alternateSpelling}&rdquo; &middot;{" "}
              {PROJECT_DATA.siteOfficeHours}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-light">
              Core Sections
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-limestone/80">
              <li>
                <Link href="/" className="transition-colors hover:text-champagne-light">
                  Home
                </Link>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-champagne-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-light">
              Guides &amp; Compliance
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-limestone/80">
              <li>
                <Link
                  href="/compare/primarc-aaranya-vs-primarc-aahana"
                  className="transition-colors hover:text-champagne-light"
                >
                  Aaranya vs Primarc Aahana
                </Link>
              </li>
              <li>
                <Link
                  href="/compare/primarc-aaranya-vs-nearby-projects"
                  className="transition-colors hover:text-champagne-light"
                >
                  Compare Nearby Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/luxury-projects-near-acropolis-mall-kasba"
                  className="transition-colors hover:text-champagne-light"
                >
                  Acropolis Mall &amp; Kasba Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="transition-colors hover:text-champagne-light"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-champagne-light"
                >
                  Privacy Policy (DPDP)
                </Link>
              </li>
              <li>
                <Link
                  href="/enquire"
                  className="transition-colors hover:text-champagne-light"
                >
                  Enquire
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-light">
              Regulatory Verification
            </h2>
            <div className="mt-5 border border-champagne/35 bg-forest/70 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-champagne-light" />
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.16em] text-limestone/70">
                    Project WBRERA ID
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-limestone">
                    {PROJECT_DATA.wbreraNumber}
                  </p>
                  <a
                    href={PROJECT_DATA.wbreraPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-champagne-light underline-offset-4 hover:underline"
                  >
                    Verify on rera.wb.gov.in
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="mt-4 border-t border-limestone/15 pt-3">
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-limestone/65">
                  Channel Partner Agent ID
                </p>
                <p className="mt-1 font-mono text-xs text-champagne-light">
                  {SITE_CONFIG.wbreraAgentId}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <div className="border-l-2 border-champagne pl-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-light">
              {PORTAL_DISCLAIMER.role}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-limestone/75">
              {PORTAL_DISCLAIMER.text}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2 text-xs text-limestone/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandPortalName}
            </p>
            <p>
              Last Verified: {SITE_CONFIG.lastVerifiedDate} &middot;{" "}
              <Link href="/disclaimer" className="hover:text-champagne-light">
                Disclaimer
              </Link>{" "}
              &middot;{" "}
              <Link href="/privacy-policy" className="hover:text-champagne-light">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
