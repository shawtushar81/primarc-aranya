"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/projectData";

export function LaunchUpdateBanner() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);

  if (
    !SITE_CONFIG.officialPricingReleased ||
    dismissed ||
    pathname?.startsWith("/lp")
  ) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Official Launch Pricing Update"
      className="border-b border-champagne/60 bg-champagne text-forest-deep"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-xs sm:px-6 lg:px-10">
        <Link
          href="/price-list"
          className="flex flex-1 flex-wrap items-center justify-center gap-2 font-semibold tracking-wide hover:underline"
        >
          <span>
            Official Price Sheet &amp; Floor Plans Updated (
            {SITE_CONFIG.lastPriceUpdatedDate}) &mdash; View Unit-Wise Rates
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss pricing update banner"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-forest-deep/80 hover:bg-forest/10 hover:text-forest-deep"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
