"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldCheck, X } from "lucide-react";
import { suppressLeadNudgeForSession } from "@/lib/nudge";
import type { UtmAttribution } from "@/lib/utm";
import { getStoredUtmAttribution } from "@/lib/utm";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PORTAL_DISCLAIMER } from "@/data/siteContent";

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBhk?: string;
  triggerSource?: string;
  defaultIntent?: string;
  utmParams: UtmAttribution;
}

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

export function LeadFormModal({
  isOpen,
  onClose,
  defaultBhk = "3 BHK",
  triggerSource = "Website CTA",
  defaultIntent = "Brochure & Cost Sheet",
  utmParams,
}: LeadFormModalProps) {
  const pathname = usePathname();
  const router = useRouter();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bhk, setBhk] = useState(defaultBhk);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setBhk(defaultBhk);
  }, [defaultBhk, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    // Remember triggering element to restore focus on close
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    // Move focus inside dialog cleanly
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [isOpen, onClose, submitting]);

  if (!isOpen) return null;

  function resetAndClose() {
    setError(null);
    setName("");
    setPhone("");
    setCompanyWebsite("");
    setConsent(false);
    setSubmitting(false);
    onClose();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const cleanedPhone = phone.replace(/\D/g, "").slice(-10);

    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!INDIAN_PHONE_REGEX.test(cleanedPhone)) {
      setError(
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      );
      return;
    }

    if (!consent) {
      setError(
        "Please confirm that you understand this is an Authorized Marketing Partner / Independent Information Portal."
      );
      return;
    }

    setSubmitting(true);

    try {
      const latestUtm = getStoredUtmAttribution();
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanedPhone,
          bhk,
          intent: defaultIntent,
          sourcePage: pathname || "/",
          utm: {
            ...utmParams,
            ...latestUtm,
          },
          companyWebsite,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Could not submit your enquiry right now. Please try again."
        );
        setSubmitting(false);
        return;
      }

      suppressLeadNudgeForSession();
      const params = new URLSearchParams({
        bhk,
        intent: defaultIntent,
      });

      resetAndClose();
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setError("Network error while submitting your enquiry. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg border border-champagne/60 bg-limestone text-charcoal shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          disabled={submitting}
          aria-label="Close enquiry modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border hairline-forest bg-white text-forest transition-colors hover:border-champagne hover:text-charcoal disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="border-b hairline-gold bg-forest px-6 py-6 pr-16 text-limestone sm:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
            Price on Request &middot; {PROJECT_DATA.launchDate} Launch
          </p>
          <h2
            id="lead-modal-title"
            className="mt-1.5 font-serif text-3xl font-medium text-limestone"
          >
            Request Brochure &amp; Floor Plans
          </h2>
          <p className="mt-1 text-xs text-limestone/80">
            {PROJECT_DATA.name} &middot; WBRERA: {PROJECT_DATA.wbreraNumber}
          </p>
        </div>

        <div className="px-6 py-6 sm:px-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <input type="hidden" name="utm_source" value={utmParams.utm_source} />
            <input type="hidden" name="utm_medium" value={utmParams.utm_medium} />
            <input
              type="hidden"
              name="utm_campaign"
              value={utmParams.utm_campaign}
            />
            <input type="hidden" name="utm_term" value={utmParams.utm_term} />
            <input
              type="hidden"
              name="utm_content"
              value={utmParams.utm_content}
            />
            <input type="hidden" name="gclid" value={utmParams.gclid} />
            <input type="hidden" name="fbclid" value={utmParams.fbclid} />
            <input
              type="hidden"
              name="landing_page"
              value={utmParams.landing_page}
            />
            <input type="hidden" name="lead_source" value={triggerSource} />

            {/* Offscreen honeypot field */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="modal-company-website">Company Website</label>
              <input
                id="modal-company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="border border-red-800/30 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="modal-name"
                className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
              >
                Full Name *
              </label>
              <input
                ref={nameInputRef}
                id="modal-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="mt-1.5 w-full border hairline-forest bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
              >
                10-Digit Indian Mobile Number *
              </label>
              <div className="mt-1.5 flex">
                <span className="inline-flex items-center border border-r-0 hairline-forest bg-limestone-dark px-3.5 text-sm font-medium text-forest">
                  +91
                </span>
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="98XXXXXXXX"
                  className="w-full border hairline-forest bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-bhk"
                className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
              >
                Preferred Configuration
              </label>
              <select
                id="modal-bhk"
                name="bhk"
                value={bhk}
                onChange={(e) => setBhk(e.target.value)}
                className="mt-1.5 w-full border hairline-forest bg-white px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
              >
                {PROJECT_DATA.configurations.map((config) => (
                  <option key={config.id} value={config.bhk}>
                    {config.bhk} &mdash; {config.priceStatus}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-[0.72rem] leading-relaxed text-charcoal-muted">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
              />
              <span>
                I agree to receive project details from{" "}
                <strong>{SITE_CONFIG.partnerCompanyName}</strong> (
                {PORTAL_DISCLAIMER.role}) and understand all final
                specifications should be verified on WBRERA.
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-forest bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-limestone transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Submitting Enquiry..."
                : "Get Brochure & Official Cost Sheet"}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[0.68rem] text-charcoal-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
              Zero spam &middot; Verified WBRERA info portal
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
