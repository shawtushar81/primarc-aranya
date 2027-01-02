import type { Metadata } from "next";
import {
  Bus,
  GraduationCap,
  HeartPulse,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  TrainFront,
} from "lucide-react";
import { ComparisonTable } from "@/components/ComparisonTable";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { MapFacade } from "@/components/MapFacade";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { SiteProgressGallery } from "@/components/SiteProgressGallery";
import { WbreraLink } from "@/components/WbreraLink";
import { PROJECT_DATA, type ConnectivityItem } from "@/data/projectData";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Primarc Aaranya Location, Map & Connectivity (Kasba, Kolkata 700042)",
    description: `Verified address: ${PROJECT_DATA.address.fullAddress}. Click-to-load map facade and categorized commute matrix covering Metro, Rail, Bus, Acropolis Mall, South Point, DPS Ruby Park, RN Tagore, and Fortis.`,
    path: "/location",
    keywords: [
      "Rathtala More Bosepukur",
      "Narayan Chandra Chowdhury Road Kasba",
      "Primarc Aaranya location map",
      "Ward No. 91 Kolkata 700042",
    ],
  });
}

const CATEGORY_ORDER: ConnectivityItem["category"][] = [
  "Metro & Rail",
  "Road & Bus",
  "Shopping",
  "Education",
  "Healthcare",
];

function getCategoryIcon(category: ConnectivityItem["category"]) {
  switch (category) {
    case "Metro & Rail":
      return <TrainFront className="h-4 w-4 text-champagne" />;
    case "Road & Bus":
      return <Bus className="h-4 w-4 text-champagne" />;
    case "Shopping":
      return <ShoppingBag className="h-4 w-4 text-champagne" />;
    case "Education":
      return <GraduationCap className="h-4 w-4 text-champagne" />;
    case "Healthcare":
      return <HeartPulse className="h-4 w-4 text-champagne" />;
  }
}

export default function LocationPage() {
  const columns = [
    { key: "landmark", label: "Landmark" },
    { key: "category", label: "Category" },
    { key: "distance", label: "Distance / Time" },
    { key: "note", label: "Commute Context" },
  ];

  const rows = PROJECT_DATA.connectivity.map((item) => ({
    id: item.landmark,
    isHighlighted: item.category === "Metro & Rail",
    cells: {
      landmark: (
        <span className="font-serif text-lg font-medium text-forest">
          {item.landmark}
        </span>
      ),
      category: (
        <span className="inline-flex items-center gap-1.5 text-xs text-charcoal">
          {getCategoryIcon(item.category)}
          {item.category}
        </span>
      ),
      distance: (
        <span className="font-mono text-xs font-semibold text-forest">
          {item.distanceOrTime}
        </span>
      ),
      note: (
        <span className="text-xs text-charcoal-muted">
          {item.note ?? "Verify peak-hour commute time on site visit."}
        </span>
      ),
    },
  }));

  return (
    <>
      <JsonLdSchema
        schemas={[
          { type: "ApartmentComplex" },
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: "Location", path: "/location" },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={`Ward No. 91 · Kasba · Kolkata ${PROJECT_DATA.address.postalCode}`}
        title="Location & Connectivity"
        subtitle="Click-to-load interactive map facade and categorized commute matrix for 31/1, Narayan Chandra Chowdhury Road, Rathtala More, Bosepukur."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Location" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MapFacade />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="border border-champagne/45 bg-forest p-7 text-limestone">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-champagne-light" />
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne-light">
                    Verified Site Address
                  </p>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-medium leading-snug text-limestone">
                  {PROJECT_DATA.address.fullAddress}
                </h2>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-limestone/15 pt-5 text-xs">
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-champagne-light">
                      PIN Code
                    </dt>
                    <dd className="mt-1 font-mono text-sm text-limestone">
                      {PROJECT_DATA.address.postalCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-champagne-light">
                      Site Office Hours
                    </dt>
                    <dd className="mt-1 text-sm text-limestone">
                      9:00 AM – 5:00 PM
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-start gap-3 border-l-2 border-champagne bg-white p-5 text-xs leading-relaxed text-charcoal-muted shadow-sm">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <p>
                  <strong>Pin Code Verification:</strong> Some third-party sites
                  incorrectly show 713403. The verified Kasba Ward No. 91 site
                  address carries Kolkata pin code{" "}
                  <strong>{PROJECT_DATA.address.postalCode}</strong>. Confirm on
                  WBRERA (
                  <WbreraLink className="inline-flex items-center gap-1 font-mono font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne" />
                  ).
                </p>
              </div>
            </div>
          </div>

          {/* Categorized Commute Time Matrix */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
              Categorized Commute Matrix
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              Transit, Retail, Schools &amp; Healthcare Access
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {CATEGORY_ORDER.map((category) => {
                const count = PROJECT_DATA.connectivity.filter(
                  (c) => c.category === category
                ).length;
                return (
                  <div
                    key={category}
                    className="border hairline-forest bg-white p-4"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                      {getCategoryIcon(category)}
                      <span>{category}</span>
                    </div>
                    <p className="mt-2 font-serif text-2xl font-medium text-charcoal">
                      {count} {count === 1 ? "Landmark" : "Landmarks"}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <ComparisonTable
                caption="Categorized commute time matrix for Primarc Aaranya, Kasba"
                columns={columns}
                rows={rows}
                minWidthClass="min-w-[680px]"
              />
            </div>
          </div>

          <div className="mt-16">
            <SiteProgressGallery />
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/location" />
    </>
  );
}
