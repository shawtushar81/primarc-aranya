"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, Clock, MapPin, ShieldCheck, Video } from "lucide-react";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { PORTAL_DISCLAIMER } from "@/data/siteContent";
import { suppressLeadNudgeForSession } from "@/lib/nudge";
import { captureUtmAttribution, getStoredUtmAttribution } from "@/lib/utm";

const TIME_SLOTS = [
  "9:30 AM – 11:30 AM",
  "11:30 AM – 1:30 PM",
  "1:30 PM – 3:30 PM",
  "3:30 PM – 5:00 PM",
] as const;

const VISIT_TYPES = [
  {
    id: "Guided Site & Locality Tour",
    label: "Guided Site & Locality Tour",
    icon: MapPin,
  },
  {
    id: "Online Video Walkthrough First",
    label: "Online Video Walkthrough First",
    icon: Video,
  },
] as const;

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

function buildNext14DaysIst(): Array<{ value: string; label: string }> {
  const results: Array<{ value: string; label: string }> = [];
  const now = new Date();
  const valueFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const labelFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  for (let i = 0; i < 14; i++) {
    const d = new Date(now.getTime() + i * 86_400_000);
    const value = valueFormatter.format(d);
    const label = i === 0 ? `Today (${labelFormatter.format(d)})` : labelFormatter.format(d);
    results.push({ value, label });
  }
  return results;
}

export function SiteVisitScheduler() {
  const pathname = usePathname();
  const router = useRouter();
  const dateOptions = useMemo(() => buildNext14DaysIst(), []);

  const [selectedDate, setSelectedDate] = useState(dateOptions[1]?.value ?? dateOptions[0].value);
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState<string>(VISIT_TYPES[0].id);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bhk, setBhk] = useState("4 BHK");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    captureUtmAttribution();
  }, []);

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

    const intent = `site-visit | ${selectedDate} | ${selectedSlot} | ${visitType}`;
    const slotParam = `${selectedDate} | ${selectedSlot} | ${visitType}`;

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanedPhone,
          bhk,
          intent,
          sourcePage: pathname || "/site-visit",
          utm: getStoredUtmAttribution(),
          visitDetails: {
            date: selectedDate,
            slot: selectedSlot,
            visitType,
          },
          companyWebsite,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Could not schedule your site visit right now. Please try again."
        );
        setSubmitting(false);
        return;
      }

      suppressLeadNudgeForSession();
      const params = new URLSearchParams({
        bhk,
        intent: "site-visit",
        slot: slotParam,
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setError("Network error while booking your slot. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-2 border-champagne/60 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Offscreen honeypot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="visit-company-website">Company Website</label>
        <input
          id="visit-company-website"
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
          className="mb-5 border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      {/* Visit Type Toggle */}
      <div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest">
          1. Choose Visit Format
        </p>
        <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
          {VISIT_TYPES.map(({ id, label, icon: Icon }) => {
            const active = visitType === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setVisitType(id)}
                className={`flex items-center gap-2.5 border px-4 py-3.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-forest bg-forest text-champagne-light"
                    : "hairline-forest bg-limestone/45 text-charcoal hover:border-champagne"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Date Selector (Next 14 days IST) */}
      <div className="mt-6">
        <label
          htmlFor="visit-date"
          className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
        >
          <CalendarDays className="h-3.5 w-3.5 text-champagne" />
          2. Preferred Date (IST &middot; Next 14 Days)
        </label>
        <select
          id="visit-date"
          name="visitDate"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="mt-2 w-full border hairline-forest bg-limestone/45 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
        >
          {dateOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Time Slot Chips */}
      <div className="mt-6">
        <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest">
          <Clock className="h-3.5 w-3.5 text-champagne" />
          3. Preferred Time Slot ({PROJECT_DATA.siteOfficeHours})
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {TIME_SLOTS.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSlot(slot)}
                className={`border px-3 py-2.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? "border-champagne bg-champagne text-forest-deep"
                    : "hairline-forest bg-limestone/45 text-forest hover:border-champagne"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Core 3 Fields */}
      <div className="mt-6 grid gap-4 border-t hairline-forest pt-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="visit-name"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Full Name *
          </label>
          <input
            id="visit-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full border hairline-forest bg-limestone/45 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="visit-phone"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            10-Digit Indian Mobile *
          </label>
          <div className="mt-1.5 flex">
            <span className="inline-flex items-center border border-r-0 hairline-forest bg-limestone-dark px-3 text-sm font-medium text-forest">
              +91
            </span>
            <input
              id="visit-phone"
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
              className="w-full border hairline-forest bg-limestone/45 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="visit-bhk"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Preferred BHK
          </label>
          <select
            id="visit-bhk"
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
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-[0.72rem] leading-relaxed text-charcoal-muted">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
        />
        <span>
          I agree to receive visit confirmation from{" "}
          <strong>{SITE_CONFIG.partnerCompanyName}</strong> (
          {PORTAL_DISCLAIMER.role}). Not the official developer website.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full border border-forest bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-limestone transition-colors hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Scheduling Slot..." : "Confirm Preferred Visit Slot"}
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.68rem] text-charcoal-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
        No obligation &middot; Verify exact WBRERA board on arrival
      </p>
    </form>
  );
}
