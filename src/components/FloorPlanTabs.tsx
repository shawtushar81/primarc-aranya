"use client";

import { useState } from "react";
import { Check, Lock, Maximize2, MessageCircle } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { PROJECT_DATA, type UnitConfiguration } from "@/data/projectData";
import { trackBhkTabSwitch, trackWhatsAppClick } from "@/lib/analytics";
import { getStoredUtmAttribution } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function BlueprintPreview({ config }: { config: UnitConfiguration }) {
  const { openLeadModal } = useLeadModal();

  return (
    <div className="relative overflow-hidden border border-champagne/50 bg-forest-deep">
      {/* Blurred illustrative architectural blueprint grid (not to scale) */}
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full select-none p-6 blur-[5px] sm:p-10"
      >
        <div className="grid h-full w-full grid-cols-12 grid-rows-6 gap-2 border-2 border-champagne/55 p-3">
          <div className="col-span-5 row-span-3 border border-limestone/45 bg-forest/70" />
          <div className="col-span-4 row-span-2 border border-limestone/40 bg-forest-soft/60" />
          <div className="col-span-3 row-span-3 border border-champagne/50 bg-forest/65" />
          <div className="col-span-4 row-span-4 border border-limestone/35 bg-forest/55" />
          <div className="col-span-5 row-span-3 border border-limestone/45 bg-forest-soft/50" />
          <div className="col-span-3 row-span-3 border border-champagne/40 bg-forest/75" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(184,149,82,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(184,149,82,0.12)_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* High-contrast unlock overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-forest-deep/65 px-6 text-center backdrop-blur-[2px]">
        <div className="flex h-12 w-12 items-center justify-center border border-champagne bg-forest text-champagne-light">
          <Lock className="h-5 w-5" />
        </div>
        <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
          Representative Preview &middot; Not to Scale
        </p>
        <h3 className="mt-1.5 font-serif text-3xl font-medium text-limestone">
          {config.bhk} Floor Plan PDF
        </h3>
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-limestone/80">
          Request the official sanctioned unit plan &amp; dimension sheet for{" "}
          {PROJECT_DATA.name} ({PROJECT_DATA.wbreraNumber}).
        </p>
        <button
          type="button"
          onClick={() =>
            openLeadModal({
              bhk: config.bhk,
              source: `Floor Plan Blueprint (${config.bhk})`,
            })
          }
          className="mt-6 inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep shadow-lg transition-colors hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limestone"
        >
          <Maximize2 className="h-4 w-4" />
          Unlock High-Res Floor Plan PDF
        </button>
      </div>
    </div>
  );
}

export function FloorPlanTabs() {
  const [activeId, setActiveId] = useState<string>(
    PROJECT_DATA.configurations[0].id
  );
  const { openLeadModal } = useLeadModal();

  const activeConfig =
    PROJECT_DATA.configurations.find((c) => c.id === activeId) ??
    PROJECT_DATA.configurations[0];

  return (
    <div>
      {/* Tab switcher */}
      <div
        role="tablist"
        aria-label="Apartment Configurations"
        className="flex flex-wrap gap-2 border-b hairline-forest pb-4"
      >
        {PROJECT_DATA.configurations.map((config) => {
          const isActive = config.id === activeConfig.id;
          return (
            <button
              key={config.id}
              id={`tab-${config.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${config.id}`}
              onClick={() => {
                setActiveId(config.id);
                trackBhkTabSwitch(config.bhk);
              }}
              className={`border px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                isActive
                  ? "border-forest bg-forest text-champagne-light shadow-sm"
                  : "hairline-forest bg-white text-forest hover:border-champagne hover:bg-limestone-dark/60"
              }`}
            >
              {config.bhk}
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div
        id={`panel-${activeConfig.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeConfig.id}`}
        className="mt-8 grid items-start gap-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <BlueprintPreview config={activeConfig} />
          <p className="mt-3 text-xs leading-relaxed text-charcoal-muted">
            Disclaimer: Blurred graphic above is a conceptual placeholder only and
            does not represent sanctioned measurements. Request the official PDF
            and verify final drawings on WBRERA ({PROJECT_DATA.wbreraNumber}).
          </p>
        </div>

        <div className="border hairline-forest bg-white p-7 sm:p-8 lg:col-span-5">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne">
            Configuration Specifications
          </p>
          <h2 className="mt-1.5 font-serif text-4xl font-medium text-forest">
            {activeConfig.bhk} Residence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
            {activeConfig.idealFor}
          </p>

          <dl className="mt-6 space-y-3 border-y hairline-forest py-5 text-xs">
            <div className="flex justify-between gap-4">
              <dt className="uppercase tracking-[0.14em] text-charcoal-muted">
                RERA Carpet (sq. m.)
              </dt>
              <dd className="text-right font-medium text-charcoal">
                {activeConfig.reraCarpetSqm}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="uppercase tracking-[0.14em] text-charcoal-muted">
                RERA Carpet (sq. ft.)
              </dt>
              <dd className="text-right font-medium text-charcoal">
                {activeConfig.reraCarpetSqft}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="uppercase tracking-[0.14em] text-charcoal-muted">
                Portal Listed Area
              </dt>
              <dd className="text-right font-medium text-charcoal">
                {activeConfig.portalListedAreaSqft}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="uppercase tracking-[0.14em] text-charcoal-muted">
                Super Built-Up Area
              </dt>
              <dd className="text-right font-medium text-charcoal">
                {activeConfig.superBuiltUpSqft}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="uppercase tracking-[0.14em] text-charcoal-muted">
                Pricing Status
              </dt>
              <dd className="text-right font-semibold uppercase tracking-[0.12em] text-forest">
                {activeConfig.priceStatus}
              </dd>
            </div>
          </dl>

          <h3 className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest">
            Layout Highlights
          </h3>
          <ul className="mt-3 space-y-2">
            {activeConfig.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-charcoal-muted"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() =>
              openLeadModal({
                bhk: activeConfig.bhk,
                source: `Floor Plan Panel (${activeConfig.bhk})`,
              })
            }
            className="mt-7 w-full border border-forest bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-limestone transition-colors hover:bg-forest-soft"
          >
            Request {activeConfig.bhk} Cost Sheet &amp; PDF
          </button>

          <a
            href={buildWhatsAppUrl({
              pagePath: "/floor-plans",
              bhk: activeConfig.bhk,
              intent: `the ${activeConfig.bhk} floor plan PDF & carpet details`,
            })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              trackWhatsAppClick("floor_plans_panel", activeConfig.bhk);
              const latest = getStoredUtmAttribution();
              e.currentTarget.href = buildWhatsAppUrl({
                pagePath: "/floor-plans",
                bhk: activeConfig.bhk,
                intent: `the ${activeConfig.bhk} floor plan PDF & carpet details`,
                utmSource: latest.utm_source,
              });
            }}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-champagne hover:text-forest-deep"
          >
            <MessageCircle className="h-4 w-4" />
            Get {activeConfig.bhk} Plan on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
