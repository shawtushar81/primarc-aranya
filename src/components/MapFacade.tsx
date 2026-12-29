"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { PROJECT_DATA } from "@/data/projectData";
import { MAPS_SEARCH_URL } from "@/data/siteContent";

const EMBED_QUERY = encodeURIComponent(
  "31/1, Narayan Chandra Chowdhury Road, Rathtala More, Kasba, Kolkata 700042"
);
const EMBED_SRC = `https://www.google.com/maps?q=${EMBED_QUERY}&output=embed`;

export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="overflow-hidden border border-champagne/50 bg-white shadow-sm">
        <div className="aspect-[16/10] w-full">
          <iframe
            title={`Google Map showing ${PROJECT_DATA.name} at ${PROJECT_DATA.address.fullAddress}`}
            src={EMBED_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t hairline-forest bg-limestone px-4 py-3 text-xs text-charcoal-muted">
          <span>{PROJECT_DATA.address.fullAddress}</span>
          <a
            href={MAPS_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-forest hover:text-champagne"
          >
            Open in Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border border-champagne/50 bg-forest text-limestone shadow-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,149,82,0.18),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(247,245,240,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,245,240,0.2)_1px,transparent_1px)] bg-[size:36px_36px]"
      />
      <div className="relative flex aspect-[16/10] flex-col items-center justify-center px-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center border border-champagne bg-forest-deep text-champagne-light">
          <MapPin className="h-6 w-6" />
        </div>
        <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
          Click-to-Load Interactive Map
        </p>
        <h3 className="mt-2 max-w-md font-serif text-2xl font-medium text-limestone sm:text-3xl">
          31/1, Narayan Chandra Chowdhury Road, Rathtala More, Kasba
        </h3>
        <p className="mt-2 text-xs text-limestone/75">
          Kolkata, West Bengal {PROJECT_DATA.address.postalCode} &middot; External
          map scripts load only on click for faster page performance.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="border border-champagne bg-champagne px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limestone"
          >
            Load Interactive Google Map
          </button>
          <a
            href={MAPS_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-limestone/35 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:border-champagne-light hover:text-champagne-light"
          >
            Directions
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
