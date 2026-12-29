"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";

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

  const whatsappText = encodeURIComponent(
    `Hello, I just submitted an enquiry on ${SITE_CONFIG.brandPortalName} for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}). Configuration: ${bhk}. Request: ${intent}.`
  );

  return (
    <div className="mx-auto max-w-2xl border border-champagne/55 bg-white p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex h-14 w-14 items-center justify-center border border-champagne bg-forest text-champagne-light">
        <CheckCircle2 className="h-7 w-7" />
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
        Enquiry Received
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
        Thank You for Your Interest
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
        Your request for <strong className="text-charcoal">{intent}</strong> on{" "}
        <strong className="text-charcoal">{bhk}</strong> residences at{" "}
        <strong className="text-charcoal">{PROJECT_DATA.name}</strong> has been
        logged.
      </p>

      <div className="mt-8 border hairline-forest bg-limestone/60 p-5 text-left text-xs text-charcoal-muted">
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
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" />
          Continue on WhatsApp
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
