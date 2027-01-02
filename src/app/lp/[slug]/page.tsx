import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  Building2,
  Calendar,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { ACTIVE_PROJECT } from "@/config";
import { ArtisticImpression } from "@/components/ArtisticImpression";
import { ComparisonTable } from "@/components/ComparisonTable";
import { LpInlineLeadForm } from "@/components/LpInlineLeadForm";
import { TrackedPhoneLink } from "@/components/TrackedLink";
import { WbreraLink } from "@/components/WbreraLink";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: ACTIVE_PROJECT.paidLanding.slug }];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== ACTIVE_PROJECT.paidLanding.slug) {
    return { title: "Not Found" };
  }
  const { project } = ACTIVE_PROJECT;
  return {
    title: `${project.name} — ${project.address.locality}, ${project.address.city}`,
    description: `Dedicated launch enquiry page for ${project.name} (${project.wbreraNumber}) at ${project.address.fullAddress}. ${project.elevation}, ${project.totalUnits} Apartments, ${project.expectedPossession} Possession.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

const PILL_ICONS = [Building2, Users, ShoppingBag, Calendar];

export default async function DynamicLandingPage({ params }: PageProps) {
  const { slug } = await params;
  if (slug !== ACTIVE_PROJECT.paidLanding.slug) notFound();

  const { project, siteConfig, paidLanding, images, disclaimer } =
    ACTIVE_PROJECT;

  const columns = [
    { key: "bhk", label: "Configuration" },
    { key: "rera", label: "RERA Carpet (sq. m. / sq. ft.)" },
    { key: "sbua", label: "Super Built-Up Area" },
    { key: "price", label: "Official Price", align: "right" as const },
  ];

  const rows = project.configurations.map((config) => ({
    id: config.id,
    isHighlighted: config.bhk === "3.5 BHK" || config.bhk === "4 BHK",
    cells: {
      bhk: (
        <span className="font-serif text-xl font-medium text-forest">
          {config.bhk}
        </span>
      ),
      rera: (
        <span className="text-xs text-charcoal-muted">
          {config.reraCarpetSqm} ({config.reraCarpetSqft})
        </span>
      ),
      sbua: (
        <span className="text-xs text-charcoal-muted">
          {config.superBuiltUpSqft}
        </span>
      ),
      price: (
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
          {config.priceStatus}
        </span>
      ),
    },
  }));

  const lpConnectivity = project.connectivity.slice(
    0,
    paidLanding.connectivityCount
  );

  return (
    <div className="min-h-screen bg-limestone text-charcoal">
      {/* Minimal Conversion Header (zero multi-page nav leaks) */}
      <header className="border-b border-champagne/40 bg-forest-deep text-limestone">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 lg:px-10">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-medium tracking-[0.06em] text-limestone sm:text-2xl">
              {project.name.toUpperCase()}
            </span>
            <span className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] text-champagne-light">
              {project.shortLocalityLabel} &middot; {project.address.postalCode}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-champagne/45 bg-forest px-3 py-1.5 font-mono text-[0.68rem] text-limestone">
              <ShieldCheck className="h-3.5 w-3.5 text-champagne-light" />
              <WbreraLink className="inline-flex items-center gap-1 hover:text-champagne-light" />
            </span>

            <TrackedPhoneLink
              href={`tel:${siteConfig.phoneHref}`}
              context={`lp_${slug}_header`}
              className="inline-flex items-center gap-1.5 border border-champagne bg-champagne px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-champagne-light"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{siteConfig.phoneDisplay}</span>
            </TrackedPhoneLink>
          </div>
        </div>
      </header>

      {/* Above-the-Fold Split Hero */}
      <section className="relative overflow-hidden bg-forest py-12 text-limestone lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,149,82,0.18),transparent_48%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 border border-champagne/45 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne-light">
              {project.status} &middot; {project.launchDate}
            </p>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-limestone sm:text-5xl">
              {paidLanding.heroHeadline}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-limestone/85 sm:text-base">
              By {project.developer} &middot; Architect:{" "}
              <strong>{project.architect}</strong>.{" "}
              {project.address.fullAddress}.
            </p>

            {/* Proof Pills */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {paidLanding.proofPills.map((label, idx) => {
                const Icon = PILL_ICONS[idx % PILL_ICONS.length];
                return (
                  <div
                    key={label}
                    className="flex flex-col items-start gap-1.5 border border-limestone/20 bg-forest-deep/65 p-3.5"
                  >
                    <Icon className="h-4 w-4 text-champagne-light" />
                    <span className="text-xs font-semibold text-limestone">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <ArtisticImpression
                src={images.hero.src}
                alt={images.hero.alt}
                caption={images.hero.caption}
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>

            <p className="mt-4 text-xs text-limestone/75">
              Pricing strictly{" "}
              <strong>{siteConfig.startingPriceDisplay}</strong>. Verify
              official sanctioned specs on WBRERA.
            </p>
          </div>

          <div className="lg:col-span-5">
            <Suspense
              fallback={
                <div className="border-2 border-champagne bg-white p-8 text-center text-sm text-charcoal-muted">
                  Loading enquiry form&hellip;
                </div>
              }
            >
              <LpInlineLeadForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Compact Unit-Size Table */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
          Verified Unit Matrix
        </p>
        <h2 className="mt-1.5 font-serif text-3xl font-medium text-forest sm:text-4xl">
          Configurations &amp; Area Snapshot
        </h2>
        <div className="mt-6">
          <ComparisonTable
            caption={`${project.name} unit-wise area summary`}
            columns={columns}
            rows={rows}
            minWidthClass="min-w-[640px]"
          />
        </div>
      </section>

      {/* Connectivity Grid */}
      <section className="border-y hairline-forest bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex items-center gap-2 text-champagne">
            <MapPin className="h-4 w-4" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em]">
              {project.address.locality} &middot; {project.address.city}{" "}
              {project.address.postalCode}
            </p>
          </div>
          <h2 className="mt-1.5 font-serif text-3xl font-medium text-forest sm:text-4xl">
            Key Connectivity Highlights
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lpConnectivity.map((item) => (
              <div
                key={item.landmark}
                className="flex items-center justify-between gap-4 border hairline-forest bg-limestone/45 px-5 py-4"
              >
                <span className="font-serif text-xl font-medium text-forest">
                  {item.landmark}
                </span>
                <span className="shrink-0 font-mono text-xs font-semibold text-champagne">
                  {item.distanceOrTime}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WBRERA Verification Strip */}
      <section className="bg-forest py-8 text-limestone">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 lg:px-10">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-champagne-light" />
            <p className="text-sm">
              WBRERA Registration:{" "}
              <strong className="font-mono text-champagne-light">
                {project.wbreraNumber}
              </strong>{" "}
              &middot; Verify land area, tower layout &amp; sanctioned plans
              before booking.
            </p>
          </div>
          <a
            href={project.wbreraPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-champagne/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light hover:bg-champagne hover:text-forest-deep"
          >
            Verify on rera.wb.gov.in
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Mandatory Compliance Footer */}
      <footer className="bg-forest-deep px-5 py-10 text-limestone lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="border-l-2 border-champagne pl-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-light">
              {disclaimer.role} &middot; Marketed by{" "}
              {siteConfig.partnerCompanyName}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-limestone/75">
              {disclaimer.text}
            </p>
          </div>
          <p className="mt-5 font-mono text-xs text-champagne-light">
            Channel Partner Agent ID: {siteConfig.wbreraAgentId}
          </p>
        </div>
      </footer>
    </div>
  );
}
