"use client";

import { FormEvent, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PORTAL_DISCLAIMER } from "@/data/siteContent";
import { suppressLeadNudgeForSession } from "@/lib/nudge";
import { captureUtmAttribution, getStoredUtmAttribution } from "@/lib/utm";

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
const ALLOWED_BHK = PROJECT_DATA.configurations.map((c) => c.bhk);

export function LpInlineLeadForm() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const bhkParam = searchParams.get("bhk")?.trim() ?? "";
  const matchedBhk = ALLOWED_BHK.find(
    (option) => option.toLowerCase() === bhkParam.toLowerCase()
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bhk, setBhk] = useState<string>(matchedBhk ?? "3 BHK");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    captureUtmAttribution();
  }, []);

  useEffect(() => {
    if (matchedBhk) {
      setBhk(matchedBhk);
    }
  }, [matchedBhk]);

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
        "Please acknowledge the independent information portal disclosure."
      );
      return;
    }

    setSubmitting(true);

    try {
      const utm = getStoredUtmAttribution();
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanedPhone,
          bhk,
          intent: "Brochure & Official Cost Sheet",
          sourcePage: pathname || "/lp/kasba-launch",
          utm,
          companyWebsite,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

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
        intent: "Brochure & Official Cost Sheet",
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setError("Network error while submitting your enquiry. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-2 border-champagne bg-white p-6 text-charcoal shadow-2xl sm:p-8"
    >
      <div className="border-b hairline-forest pb-4">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne">
          {PROJECT_DATA.launchDate} Launch &middot; Price on Request
        </p>
        <h2 className="mt-1 font-serif text-3xl font-medium text-forest">
          Get Brochure &amp; Cost Sheet
        </h2>
        <p className="mt-1 text-xs text-charcoal-muted">
          Official unit-wise layouts &amp; availability for {PROJECT_DATA.name}
        </p>
      </div>

      {/* Offscreen honeypot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="lp-company-website">Company Website</label>
        <input
          id="lp-company-website"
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
          className="mt-4 border border-red-800/30 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="lp-name"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Full Name *
          </label>
          <input
            id="lp-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full border hairline-forest bg-limestone/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lp-phone"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            10-Digit Indian Mobile *
          </label>
          <div className="mt-1.5 flex">
            <span className="inline-flex items-center border border-r-0 hairline-forest bg-limestone-dark px-3.5 text-sm font-medium text-forest">
              +91
            </span>
            <input
              id="lp-phone"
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
              className="w-full border hairline-forest bg-limestone/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="lp-bhk"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Preferred Configuration
          </label>
          <select
            id="lp-bhk"
            name="bhk"
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            className="mt-1.5 w-full border hairline-forest bg-limestone/45 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
          >
            {PROJECT_DATA.configurations.map((config) => (
              <option key={config.id} value={config.bhk}>
                {config.bhk} &mdash; {config.priceStatus}
              </option>
            ))}
          </select>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-[0.68rem] leading-relaxed text-charcoal-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
          />
          <span>
            I consent to receiving details from{" "}
            <strong>{SITE_CONFIG.partnerCompanyName}</strong> (
            {PORTAL_DISCLAIMER.role}). Not the official developer website.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full border border-forest bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-limestone transition-colors hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting
            ? "Submitting Enquiry..."
            : "Request Brochure & Official Cost Sheet"}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[0.68rem] text-charcoal-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
          Zero spam &middot; Instant WhatsApp handoff on next screen
        </p>
      </div>
    </form>
  );
}
