import Link from "next/link";
import { AlertCircle, ExternalLink } from "lucide-react";
import { PROJECT_DATA } from "@/data/projectData";

interface DiscrepancyBannerProps {
  compact?: boolean;
}

export function DiscrepancyBanner({ compact = false }: DiscrepancyBannerProps) {
  return (
    <div className="border border-champagne/45 bg-limestone-dark/70 p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/50 bg-forest text-champagne-light">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-forest">
            Buyer Due-Diligence Notice
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
            Portal Data Discrepancies &amp; Verification Note
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
            <strong>Land Area:</strong> {PROJECT_DATA.landAreaNote}.{" "}
            <strong>Towers:</strong> {PROJECT_DATA.towersNote}. Prospective buyers are
            advised to verify all final sanctioned figures directly on the official
            WBRERA portal using{" "}
            <span className="font-mono font-semibold text-forest">
              {PROJECT_DATA.wbreraNumber}
            </span>
            .
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={PROJECT_DATA.wbreraPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-forest bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-limestone transition-colors hover:bg-forest-soft"
            >
              Verify on WBRERA
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {compact && (
              <Link
                href="/rera-compliance"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-forest underline underline-offset-4 hover:text-champagne"
              >
                Read All 4 Data Caveats
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
