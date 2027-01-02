"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { trackWhatsAppClick } from "@/lib/analytics";
import { getStoredUtmAttribution } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const hasFiredRef = useRef(false);

  const bhk = searchParams.get("bhk")?.trim() || "3–5 BHK";
  const intent =
    searchParams.get("intent")?.trim() || "Brochure & Official Cost Sheet";
  const slot = searchParams.get("slot")?.trim() || "";
  const isSiteVisit = intent === "site-visit" || intent.startsWith("site-visit");

  const brochurePath = SITE_CONFIG.officialBrochurePath.trim();
  const wantsBrochureOrSheet = /brochure|floor|plan|price|cost|sheet/i.test(
    intent
  );
  const canDownloadBrochure =
    !isSiteVisit && Boolean(brochurePath) && wantsBrochureOrSheet;

  useEffect(() => {
    if (typeof window === "undefined" || hasFiredRef.current) return;
    hasFiredRef.current = true;

    if (SITE_CONFIG.ga4MeasurementId && typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "lead_capture",
        project_name: PROJECT_DATA.name,
        bhk_interest: bhk,
        intent,
      });
    }

    if (SITE_CONFIG.metaPixelId && typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: PROJECT_DATA.name,
        content_category: bhk,
        status: intent,
      });
    }
  }, [bhk, intent]);

  const storedUtm =
    typeof window !== "undefined" ? getStoredUtmAttribution() : undefined;

  const whatsappUrl = buildWhatsAppUrl({
    pagePath: "/thank-you",
    bhk,
    intent:
      isSiteVisit && slot
        ? `confirmation for my site visit (${slot})`
        : intent,
    utmSource: storedUtm?.utm_source,
  });

  return (
    <div className="mx-auto max-w-2xl border border-champagne/55 bg-white p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex h-14 w-14 items-center justify-center border border-champagne bg-forest text-champagne-light">
        <CheckCircle2 className="h-7 w-7" />
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
        {isSiteVisit
          ? "Appointment Slot Requested"
          : canDownloadBrochure
            ? "Official Brochure Ready"
            : "Priority Brochure & Cost Sheet Requested"}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
        {isSiteVisit
          ? "Site Visit Request Received"
          : "Thank You for Your Interest"}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
        {isSiteVisit ? (
          <>
            Our advisor will confirm your preferred slot for{" "}
            <strong className="text-charcoal">{bhk}</strong> residences at{" "}
            <strong className="text-charcoal">{PROJECT_DATA.name}</strong> (
            {PROJECT_DATA.siteOfficeHours}).
          </>
        ) : (
          <>
            Your request for <strong className="text-charcoal">{intent}</strong>{" "}
            on <strong className="text-charcoal">{bhk}</strong> residences at{" "}
            <strong className="text-charcoal">{PROJECT_DATA.name}</strong> has
            been logged.
          </>
        )}
      </p>

      {isSiteVisit && slot ? (
        <div className="mt-7 border border-champagne bg-forest p-6 text-left text-limestone">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne-light">
            Preferred Appointment Details
          </p>
          <p className="mt-2 font-mono text-sm font-semibold text-limestone">
            {slot}
          </p>
          <p className="mt-2 text-xs text-limestone/80">
            Venue: {PROJECT_DATA.address.fullAddress}
          </p>
        </div>
      ) : canDownloadBrochure ? (
        <div className="mt-7 border border-champagne bg-forest p-6 text-limestone">
          <div className="flex items-center justify-center gap-2 text-champagne-light">
            <FileCheck2 className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              Direct PDF Download Available
            </p>
          </div>
          <a
            href={brochurePath}
            download
            className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light sm:w-auto"
          >
            <Download className="h-4 w-4" />
            Download Official Brochure PDF
          </a>
        </div>
      ) : (
        <div className="mt-7 border hairline-forest bg-limestone/70 p-5 text-left text-xs leading-relaxed text-charcoal-muted">
          <p className="font-semibold uppercase tracking-[0.16em] text-forest">
            Priority Brochure &amp; Cost Sheet Requested
          </p>
          <p className="mt-1.5">
            The official downloadable brochure PDF will be linked here once
            released by {PROJECT_DATA.developer}. Use the instant WhatsApp
            button below to receive the latest available unit plans directly
            from our advisor.
          </p>
        </div>
      )}

      <div className="mt-6 border hairline-forest bg-limestone/45 p-5 text-left text-xs text-charcoal-muted">
        <dl className="grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="uppercase tracking-[0.16em] text-forest">
              Selected Configuration
            </dt>
            <dd className="mt-1 text-sm font-semibold text-charcoal">{bhk}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.16em] text-forest">
              Request Type
            </dt>
            <dd className="mt-1 text-sm font-semibold text-charcoal">{intent}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            trackWhatsAppClick("thank_you_page", bhk);
            const latest = getStoredUtmAttribution();
            e.currentTarget.href = buildWhatsAppUrl({
              pagePath: "/thank-you",
              bhk,
              intent:
                isSiteVisit && slot
                  ? `confirmation for my site visit (${slot})`
                  : intent,
              utmSource: latest.utm_source,
            });
          }}
          className="inline-flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" />
          {isSiteVisit
            ? "Send Appointment Reminder on WhatsApp"
            : "Chat on WhatsApp Now"}
        </a>
        <Link
          href="/"
          className="inline-flex w-full items-center justify-center gap-2 border border-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest transition-colors hover:bg-forest hover:text-limestone sm:w-auto"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <p className="mt-8 flex items-center justify-center gap-2 text-[0.7rem] text-charcoal-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
        WBRERA: {PROJECT_DATA.wbreraNumber} &middot; Agent ID:{" "}
        {SITE_CONFIG.wbreraAgentId}
      </p>
    </div>
  );
}
