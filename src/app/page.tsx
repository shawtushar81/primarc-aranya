import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Bus,
  Calendar,
  Check,
  Compass,
  GraduationCap,
  HeartPulse,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  ThumbsDown,
  ThumbsUp,
  TrainFront,
} from "lucide-react";
import { ArtisticImpression } from "@/components/ArtisticImpression";
import { DiscrepancyBanner } from "@/components/DiscrepancyBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { WbreraLink } from "@/components/WbreraLink";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import {
  NEARBY_COMPETITORS,
  PRIMARC_AAHANA_COMPARISON,
} from "@/data/competitors";
import { FAQS } from "@/data/faqs";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { MAPS_SEARCH_URL, PROJECT_IMAGES } from "@/data/siteContent";
import {
  buildPageMetadata,
  getApartmentComplexSchema,
  getFaqSchema,
  getWebPageSchema,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Primarc Aaranya | New Launch 3–5 BHK Residences in Kasba, Kolkata",
    description: `Verified guide to ${PROJECT_DATA.name} (also searched as ${PROJECT_DATA.alternateSpelling}) by ${PROJECT_DATA.developer} at ${PROJECT_DATA.address.fullAddress}. ${PROJECT_DATA.elevation}, ${PROJECT_DATA.totalUnits} apartments, 3–5 BHK. ${PROJECT_DATA.wbreraNumber}.`,
    path: "/",
  });
}

function getConnectivityIcon(category: string) {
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
    default:
      return <MapPin className="h-4 w-4 text-champagne" />;
  }
}

export default function HomePage() {
  const homeFaqs = FAQS.filter((faq) => faq.pages.includes("home"));

  return (
    <>
      <JsonLd
        data={[
          getApartmentComplexSchema(),
          getWebPageSchema({
            name: `${PROJECT_DATA.name} — Home`,
            description: `${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) at Bosepukur, Kasba, Kolkata ${PROJECT_DATA.address.postalCode}.`,
            path: "/",
          }),
          getFaqSchema(homeFaqs),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-forest text-limestone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(184,149,82,0.18),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 border border-champagne/45 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-champagne-light">
                {PROJECT_DATA.status} &middot; {PROJECT_DATA.launchDate}
              </p>
              <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.04] tracking-tight text-limestone sm:text-6xl lg:text-[4.25rem]">
                {PROJECT_DATA.name}
              </h1>
              <p className="mt-2 font-serif text-xl italic text-champagne-light sm:text-2xl">
                Sustainability-Led G+23 Living at Rathtala More, Kasba
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-limestone/85">
                Also searched as &ldquo;{PROJECT_DATA.alternateSpelling}&rdquo;. Developed
                by {PROJECT_DATA.developer} with architectural &amp; landscape planning by{" "}
                <strong>{PROJECT_DATA.architect}</strong> &mdash; {PROJECT_DATA.totalUnits}{" "}
                apartments in {PROJECT_DATA.phases} at Bosepukur, Ward No. 91, Kasba,
                Kolkata {PROJECT_DATA.address.postalCode}.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <OpenLeadButton
                  source="Homepage Hero Primary"
                  className="inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light"
                >
                  Request Brochure &amp; Price
                  <ArrowRight className="h-4 w-4" />
                </OpenLeadButton>
                <Link
                  href="/rera-specifications"
                  className="inline-flex items-center gap-2 border border-limestone/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-limestone transition-colors hover:border-champagne-light hover:text-champagne-light"
                >
                  WBRERA &amp; Caveats
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-limestone/15 pt-5 text-xs text-limestone/80">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-champagne-light" />
                  WBRERA:{" "}
                  <strong className="font-mono font-semibold text-limestone">
                    <WbreraLink className="inline-flex items-center gap-1.5 underline decoration-champagne/70 underline-offset-4 hover:text-champagne-light" />
                  </strong>
                </span>
                <span className="text-limestone/50">
                  Verified: {SITE_CONFIG.lastVerifiedDate}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArtisticImpression
                src={PROJECT_IMAGES.hero.src}
                alt={PROJECT_IMAGES.hero.alt}
                caption={PROJECT_IMAGES.hero.caption}
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Verified Fact Strip */}
      <section aria-label="Verified Project Highlights" className="border-b hairline-forest bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-forest/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-6 lg:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne">
              Development Scale
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-forest">
              G+23 Storeys
            </p>
            <p className="mt-1 text-xs text-charcoal-muted">
              {PROJECT_DATA.totalUnits} Apartments &middot; {PROJECT_DATA.phases}
            </p>
          </div>
          <div className="p-6 lg:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne">
              Configurations
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-forest">
              3 to 5 BHK
            </p>
            <p className="mt-1 text-xs text-charcoal-muted">
              3, 3.5, 4, 4.5 &amp; 5 BHK Residences
            </p>
          </div>
          <div className="p-6 lg:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne">
              Possession Timeline
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-forest">
              {PROJECT_DATA.expectedPossession}
            </p>
            <p className="mt-1 text-xs text-charcoal-muted">
              Launched {PROJECT_DATA.launchDate}
            </p>
          </div>
          <div className="p-6 lg:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne">
              Official Pricing
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-forest">
              Price on Request
            </p>
            <p className="mt-1 text-xs text-charcoal-muted">
              Cost sheet not yet publicly published
            </p>
          </div>
        </div>
      </section>

      {/* Architectural Overview */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ArtisticImpression
                src={PROJECT_IMAGES.courtyard.src}
                alt={PROJECT_IMAGES.courtyard.alt}
                caption={PROJECT_IMAGES.courtyard.caption}
                aspectClass="aspect-[16/9]"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                Architect: {PROJECT_DATA.architect}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-forest sm:text-5xl">
                A Single-Phase Address in Established South Kolkata
              </h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-muted">
                {PROJECT_DATA.architectNote}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="border hairline-forest bg-white p-4">
                  <Building2 className="h-5 w-5 text-champagne" />
                  <h3 className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    {PROJECT_DATA.phases}
                  </h3>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    {PROJECT_DATA.totalUnits} total apartments
                  </p>
                </div>
                <div className="border hairline-forest bg-white p-4">
                  <Calendar className="h-5 w-5 text-champagne" />
                  <h3 className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    Nov 2032
                  </h3>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Expected possession
                  </p>
                </div>
                <div className="border hairline-forest bg-white p-4">
                  <Compass className="h-5 w-5 text-champagne" />
                  <h3 className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    PIN {PROJECT_DATA.address.postalCode}
                  </h3>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Bosepukur, Kasba
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/overview"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest underline decoration-champagne underline-offset-8 transition-colors hover:text-champagne"
                >
                  Explore Full Overview &amp; Honest Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <DiscrepancyBanner compact />
          </div>
        </div>
      </section>

      {/* Residences & RERA Carpet / SBUA Table */}
      <section className="border-y hairline-forest bg-forest py-20 text-limestone lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne-light">
                Verified &amp; Portal-Listed Sizes
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-limestone sm:text-5xl">
                3 BHK to 5 BHK Floor-Plan Portfolio
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-limestone/80">
                {PROJECT_DATA.pricingStatus}. Published RERA carpet ranges are shown
                separately from portal-listed areas and super built-up spreads.
              </p>
            </div>
            <Link
              href="/price-list"
              className="inline-flex items-center gap-2 border border-champagne/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-light transition-colors hover:bg-champagne hover:text-forest-deep"
            >
              Full Price List &amp; Sizes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 overflow-x-auto border border-limestone/15 bg-forest-deep/60">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-champagne/40 text-champagne-light">
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    BHK
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    RERA Carpet (sq. m. / sq. ft.)
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Portal Listed Area
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Super Built-Up Area
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Price
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-[0.16em]">
                    Floor Plan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-limestone/10">
                {PROJECT_DATA.configurations.map((config) => (
                  <tr
                    key={config.id}
                    className="transition-colors hover:bg-forest/50"
                  >
                    <td className="px-5 py-5 font-serif text-2xl font-medium text-limestone">
                      {config.bhk}
                    </td>
                    <td className="px-5 py-5 text-xs text-limestone/90">
                      <p className="font-medium">{config.reraCarpetSqm}</p>
                      <p className="mt-0.5 text-limestone/65">
                        {config.reraCarpetSqft}
                      </p>
                    </td>
                    <td className="px-5 py-5 text-xs text-limestone/85">
                      {config.portalListedAreaSqft}
                    </td>
                    <td className="px-5 py-5 text-xs text-limestone/85">
                      {config.superBuiltUpSqft}
                    </td>
                    <td className="px-5 py-5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light">
                      {config.priceStatus}
                    </td>
                    <td className="px-5 py-5 text-right">
                      <OpenLeadButton
                        bhk={config.bhk}
                        source={`Residences Table (${config.bhk})`}
                        className="inline-flex items-center gap-1.5 border border-champagne/60 px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-champagne-light transition-colors hover:bg-champagne hover:text-forest-deep"
                      >
                        Request Plan
                      </OpenLeadButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Honest Audit: Pros & Cons */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
            Balanced Buyer Assessment
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
            Honest Audit: Strengths &amp; Key Considerations
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="border hairline-forest bg-white p-7 sm:p-8">
              <div className="flex items-center gap-3 border-b border-champagne/30 pb-4">
                <ThumbsUp className="h-5 w-5 text-forest" />
                <h3 className="font-serif text-2xl font-medium text-forest">
                  Key Advantages
                </h3>
              </div>
              <ul className="mt-5 space-y-3.5">
                {PROJECT_DATA.honestAudit.pros.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-champagne/50 bg-limestone-dark/50 p-7 sm:p-8">
              <div className="flex items-center gap-3 border-b border-champagne/40 pb-4">
                <ThumbsDown className="h-5 w-5 text-champagne" />
                <h3 className="font-serif text-2xl font-medium text-charcoal">
                  Risks &amp; Trade-Offs
                </h3>
              </div>
              <ul className="mt-5 space-y-3.5">
                {PROJECT_DATA.honestAudit.consAndRisks.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-muted"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="border-t hairline-forest bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                Planned Infrastructure
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
                Key Amenities &amp; Sustainability Provisions
              </h2>
            </div>
            <OpenLeadButton
              source="Amenities Brochure CTA"
              className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
            >
              Get Official Amenity Sheet
              <ArrowRight className="h-4 w-4" />
            </OpenLeadButton>
          </div>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-charcoal-muted">
            Grouped from current project disclosures (30+ planned clubhouse &amp;
            landscape features across phases). Confirm final club inventory in the
            sanctioned WBRERA filing (
            <WbreraLink className="inline-flex items-center gap-1 font-mono font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne" />
            ).
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECT_DATA.amenities.map((group) => (
              <div
                key={group.category}
                className="border hairline-forest bg-limestone/45 p-6"
              >
                <h3 className="border-b border-champagne/35 pb-3 font-serif text-2xl font-medium text-forest">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2.5 text-sm text-charcoal-muted"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Connectivity */}
      <section className="border-t hairline-forest bg-limestone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                Kasba &middot; Bosepukur &middot; Kolkata {PROJECT_DATA.address.postalCode}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
                Location &amp; Connectivity
              </h2>
              <p className="mt-4 border-l-2 border-champagne pl-5 font-serif text-2xl leading-snug text-charcoal">
                {PROJECT_DATA.address.fullAddress}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {PROJECT_DATA.connectivity.map((item) => (
                  <div
                    key={item.landmark}
                    className="border hairline-forest bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-forest">
                        {getConnectivityIcon(item.category)}
                        {item.category}
                      </span>
                      <span className="font-mono text-[0.72rem] font-semibold text-champagne">
                        {item.distanceOrTime}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-charcoal">
                      {item.landmark}
                    </h3>
                    {item.note && (
                      <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                        {item.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
                >
                  Full Location Guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border hairline-forest bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:border-champagne"
                >
                  Search on Google Maps
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArtisticImpression
                src={PROJECT_IMAGES.interior.src}
                alt={PROJECT_IMAGES.interior.alt}
                caption={PROJECT_IMAGES.interior.caption}
              />
              <div className="mt-6 border hairline-forest bg-white p-5 text-xs leading-relaxed text-charcoal-muted">
                <p className="font-semibold uppercase tracking-[0.18em] text-forest">
                  Site Office Hours
                </p>
                <p className="mt-1 text-sm text-charcoal">
                  {PROJECT_DATA.siteOfficeHours}
                </p>
                <p className="mt-2">
                  Visit Rathtala More during weekday peak hours to verify real-world
                  commute timings toward Ballygunge and EM Bypass.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primarc Aaranya vs Primarc Aahana + Nearby Competitors */}
      <section className="border-t hairline-forest bg-limestone-dark/45 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
            Disambiguation &amp; Market Context
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
            Primarc Aaranya vs. Primarc Aahana
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal-muted">
            Both are 2026 Kasba launches by Primarc Projects, yet they are distinct
            WBRERA-registered developments with very different scale and buyer profiles.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {(
              [
                { data: PRIMARC_AAHANA_COMPARISON.primary, featured: true },
                { data: PRIMARC_AAHANA_COMPARISON.secondary, featured: false },
              ] as const
            ).map(({ data, featured }) => (
              <div
                key={data.name}
                className={`border p-6 sm:p-7 ${
                  featured
                    ? "border-champagne bg-forest text-limestone"
                    : "hairline-forest bg-white text-charcoal"
                }`}
              >
                <p
                  className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${
                    featured ? "text-champagne-light" : "text-champagne"
                  }`}
                >
                  {featured ? "Featured Project" : "Sister Boutique Launch"}
                </p>
                <h3
                  className={`mt-1.5 font-serif text-3xl font-medium ${
                    featured ? "text-limestone" : "text-forest"
                  }`}
                >
                  {data.name}
                </h3>
                <dl className="mt-5 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                    <dt className="opacity-70">WBRERA</dt>
                    <dd className="font-mono font-semibold">{data.wbrera}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                    <dt className="opacity-70">Land Area</dt>
                    <dd className="text-right">{data.landArea}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                    <dt className="opacity-70">Scale</dt>
                    <dd className="text-right">{data.scale}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                    <dt className="opacity-70">Configurations</dt>
                    <dd className="text-right">{data.configurations}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                    <dt className="opacity-70">Possession</dt>
                    <dd className="text-right">{data.possession}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                    <dt className="opacity-70">Pricing</dt>
                    <dd className="text-right font-semibold">{data.pricing}</dd>
                  </div>
                </dl>
                <p
                  className={`mt-4 text-xs leading-relaxed ${
                    featured ? "text-limestone/80" : "text-charcoal-muted"
                  }`}
                >
                  <strong>Best for:</strong> {data.bestFor}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-14 font-serif text-3xl font-medium text-forest sm:text-4xl">
            Nearby Kasba &amp; EM Bypass Peer Comparison
          </h3>
          <div className="mt-6 overflow-x-auto border hairline-forest bg-white">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b hairline-forest bg-forest text-limestone">
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Project &amp; Developer
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Micro-Market / Distance
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Configs &amp; Possession
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    Indicative Pricing
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    WBRERA Check
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {NEARBY_COMPETITORS.map((peer) => (
                  <tr key={peer.slug} className="hover:bg-limestone/45">
                    <td className="px-5 py-4">
                      <p className="font-serif text-xl font-medium text-charcoal">
                        {peer.name}
                      </p>
                      <p className="text-xs text-charcoal-muted">{peer.developer}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-muted">
                      <p className="text-charcoal">{peer.microMarket}</p>
                      <p className="mt-0.5">{peer.distanceFromAaranya}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-muted">
                      <p className="text-charcoal">{peer.configurations}</p>
                      <p className="mt-0.5">{peer.possessionTimeline}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-muted">
                      {peer.indicativePricing}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-forest">
                      {peer.wbreraId}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* On-Site Walkthrough / YouTube Facade */}
      <section className="border-t hairline-forest bg-limestone py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <YouTubeFacade />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t hairline-forest bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
            Dual-Spelling, RERA &amp; Buyer FAQs
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={homeFaqs} />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest underline decoration-champagne underline-offset-8 hover:text-champagne"
            >
              View All {FAQS.length} FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <OpenLeadButton
              source="Homepage FAQ CTA"
              className="border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
            >
              Ask a Question / Enquire
            </OpenLeadButton>
          </div>
        </div>
      </section>

      <RelatedPagesStrip currentPath="/" />
    </>
  );
}
