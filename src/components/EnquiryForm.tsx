"use client";

import { FormEvent, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Info } from "lucide-react";
import { PROJECT_DATA } from "@/data/projectData";
import { PORTAL_DISCLAIMER } from "@/data/siteContent";
import { suppressLeadNudgeForSession } from "@/lib/nudge";
import { getStoredUtmAttribution } from "@/lib/utm";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  configuration: string;
  message: string;
  companyWebsite: string;
  consent: boolean;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  configuration: "3 BHK",
  message: "",
  companyWebsite: "",
  consent: false,
};

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

export function EnquiryForm() {
  const pathname = usePathname();
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const cleanedPhone = form.phone.replace(/\D/g, "").slice(-10);

    if (form.fullName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!INDIAN_PHONE_REGEX.test(cleanedPhone)) {
      setError(
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      );
      return;
    }

    if (!form.consent) {
      setError(
        "Please acknowledge the independent information portal disclosure before submitting."
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.fullName.trim(),
          phone: cleanedPhone,
          bhk: form.configuration,
          intent: form.message.trim()
            ? `Enquiry: ${form.message.trim().slice(0, 80)}`
            : "Brochure & Official Cost Sheet",
          sourcePage: pathname || "/enquire",
          utm: getStoredUtmAttribution(),
          companyWebsite: form.companyWebsite,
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
        bhk: form.configuration,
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
      className="border hairline-forest bg-white p-6 sm:p-10"
    >
      <div className="mb-6 flex items-start gap-3 border-l-2 border-champagne bg-limestone p-4 text-xs leading-relaxed text-charcoal-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
        <p>
          <strong>Pricing Notice:</strong> {PROJECT_DATA.pricingStatus}. Submitting
          this form requests official brochure, floor plans, and developer
          cost-sheet details.
        </p>
      </div>

      {/* Offscreen honeypot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="enquiry-company-website">Company Website</label>
        <input
          id="enquiry-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="mt-2 w-full border hairline-forest bg-limestone/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Email Address (Optional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="mt-2 w-full border hairline-forest bg-limestone/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-forest"
          >
            10-Digit Indian Mobile *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            required
            autoComplete="tel-national"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
              })
            }
            placeholder="98XXXXXXXX"
            className="mt-2 w-full border hairline-forest bg-limestone/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="configuration"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Preferred Configuration
          </label>
          <select
            id="configuration"
            name="configuration"
            value={form.configuration}
            onChange={(e) => setForm({ ...form, configuration: e.target.value })}
            className="mt-2 w-full border hairline-forest bg-limestone/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
          >
            {PROJECT_DATA.configurations.map((config) => (
              <option key={config.id} value={config.bhk}>
                {config.bhk} &mdash; {config.priceStatus}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Specific Questions (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Ask about brochure, floor plans, or site visit scheduling..."
            className="mt-2 w-full border hairline-forest bg-limestone/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-charcoal-muted">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-0.5 h-4 w-4 accent-forest"
            />
            <span>
              I understand this website is an{" "}
              <strong>{PORTAL_DISCLAIMER.role}</strong> (not the official
              developer website) and that final sanctioned project details should
              be verified on WBRERA ({PROJECT_DATA.wbreraNumber}).
            </span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 w-full border border-forest bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-limestone transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Submitting Enquiry..." : "Request Brochure & Pricing"}
      </button>
    </form>
  );
}
