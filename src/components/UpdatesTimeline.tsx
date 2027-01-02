"use client";

import { useState } from "react";
import { Calendar, FileCheck2 } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import {
  PROJECT_UPDATES,
  UPDATE_CATEGORIES,
  type UpdateCategory,
} from "@/data/updates";

export function UpdatesTimeline() {
  const { openLeadModal } = useLeadModal();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | UpdateCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECT_UPDATES
      : PROJECT_UPDATES.filter((entry) => entry.category === selectedCategory);

  return (
    <div>
      {/* Filter chips */}
      <div
        role="group"
        aria-label="Filter updates by category"
        className="flex flex-wrap gap-2"
      >
        {(["All", ...UPDATE_CATEGORIES] as const).map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={isActive}
              className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                isActive
                  ? "border-forest bg-forest text-champagne-light"
                  : "hairline-forest bg-white text-forest hover:border-champagne"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Vertical Timeline */}
      {filtered.length === 0 ? (
        <div className="mt-8 border hairline-forest bg-white p-8 text-sm text-charcoal-muted">
          <p className="font-serif text-2xl font-medium text-forest">
            No verified &ldquo;{selectedCategory}&rdquo; updates published yet
          </p>
          <p className="mt-2">
            We strictly publish verified disclosures only and never fabricate
            construction milestones. Subscribe below to be notified as official
            filings and site updates release.
          </p>
          <button
            type="button"
            onClick={() =>
              openLeadModal({
                intent: `Alert Subscription: ${selectedCategory}`,
                source: "Updates Empty State CTA",
              })
            }
            className="mt-5 border border-forest bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-limestone hover:bg-forest-soft"
          >
            Notify Me When Published
          </button>
        </div>
      ) : (
        <ol className="relative mt-10 space-y-6 border-l-2 border-champagne/45 pl-6 sm:pl-8">
          {filtered.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-champagne bg-forest sm:-left-[41px]"
              />
              <article className="border hairline-forest bg-white p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-champagne">
                    <Calendar className="h-3.5 w-3.5" />
                    {entry.date}
                  </span>
                  <span className="border border-champagne/45 bg-limestone px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-forest">
                    {entry.category}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-medium text-forest sm:text-3xl">
                  {entry.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  {entry.summary}
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-medium text-charcoal-muted">
                  <FileCheck2 className="h-3.5 w-3.5 text-champagne" />
                  Source: {entry.sourceNote}
                </p>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
