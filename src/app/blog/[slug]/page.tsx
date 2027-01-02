import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { ACTIVE_PROJECT } from "@/config";
import { ArtisticImpression } from "@/components/ArtisticImpression";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { OpenLeadButton } from "@/components/OpenLeadButton";
import { PageHero } from "@/components/PageHero";
import { RelatedPagesStrip } from "@/components/RelatedPagesStrip";
import { WbreraLink } from "@/components/WbreraLink";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ACTIVE_PROJECT.blogPosts.map((post) => ({ slug: post.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = ACTIVE_PROJECT.blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Guide Not Found" };

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    keywords: post.seoKeywords,
  });
}

export default async function DynamicBlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = ACTIVE_PROJECT.blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const { project, images, siteConfig } = ACTIVE_PROJECT;

  return (
    <>
      <JsonLdSchema
        schemas={[
          {
            type: "Article",
            article: {
              headline: post.articleHeadline,
              description: post.articleDescription,
              path: `/blog/${post.slug}`,
              datePublished: siteConfig.lastVerifiedDate,
            },
          },
          ...(post.faqs && post.faqs.length > 0
            ? [{ type: "FAQPage" as const, items: post.faqs }]
            : []),
          {
            type: "BreadcrumbList",
            items: [
              { name: "Home", path: "/" },
              { name: post.breadcrumbLabel, path: `/blog/${post.slug}` },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow={post.eyebrow}
        title={post.title}
        subtitle={post.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: post.breadcrumbLabel },
        ]}
      />

      <article className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="text-base leading-relaxed text-charcoal-muted">
            {post.intro}
          </p>

          {post.sections.map((section) => (
            <section
              key={section.heading}
              className="mt-12 border-t hairline-forest pt-10"
            >
              <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
                {section.heading}
              </h2>
              {section.subheading && (
                <h3 className="mt-5 font-serif text-2xl font-medium text-forest">
                  {section.subheading}
                </h3>
              )}
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal-muted">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((b) => (
                    <div
                      key={b.label}
                      className="flex items-center justify-between gap-4 border hairline-forest bg-white px-4 py-3.5 text-xs"
                    >
                      <span className="font-medium text-charcoal">
                        {b.label}
                      </span>
                      <span className="shrink-0 font-mono font-semibold text-champagne">
                        {b.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Project Spotlight Card */}
          <section className="mt-14 border-2 border-champagne bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne/35 pb-4">
              <span className="border border-champagne bg-champagne/15 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest">
                Featured Launch
              </span>
              <WbreraLink className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-forest underline decoration-champagne underline-offset-2 hover:text-champagne" />
            </div>

            <h2 className="mt-5 font-serif text-3xl font-medium text-forest sm:text-4xl">
              {post.spotlightTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              {post.spotlightSummary}
            </p>

            <div className="mt-6">
              <ArtisticImpression
                src={images.hero.src}
                alt={images.hero.alt}
                caption={images.hero.caption}
                aspectClass="aspect-[16/9]"
              />
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {post.spotlightHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-charcoal"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/price-list"
                className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone hover:bg-forest-soft"
              >
                View Price List &amp; Sizes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/rera-specifications"
                className="inline-flex items-center gap-2 border hairline-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest hover:border-champagne"
              >
                WBRERA Details
              </Link>
              <OpenLeadButton
                intent={`Brochure & Plans from ${post.breadcrumbLabel}`}
                source={`Blog Guide (${post.slug})`}
                className="inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep hover:bg-champagne-light"
              >
                Request Brochure
              </OpenLeadButton>
            </div>
          </section>

          {/* Due-Diligence Checklist */}
          <section className="mt-14">
            <div className="flex items-center gap-2 text-champagne">
              <ShieldCheck className="h-4 w-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em]">
                Buyer Protection
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              {post.checklistTitle}
            </h2>
            <div className="mt-6 space-y-4">
              {post.checklist.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex gap-4 border hairline-forest bg-white p-5"
                >
                  <span className="font-serif text-2xl font-medium text-champagne">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Related Comparison Block */}
          {post.relatedComparisonSlug && (
            <div className="mt-12 flex flex-col items-start justify-between gap-5 border hairline-gold bg-forest p-7 text-limestone sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-2xl font-medium text-limestone">
                  {post.relatedComparisonLabel}
                </h2>
                <p className="mt-1 text-sm text-limestone/80">
                  {post.relatedComparisonSummary}
                </p>
              </div>
              <Link
                href={`/compare/${post.relatedComparisonSlug}`}
                className="inline-flex shrink-0 items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep hover:bg-champagne-light"
              >
                Read Comparison
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-14">
              <h2 className="font-serif text-3xl font-medium text-forest">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 border hairline-forest bg-white px-6 py-2">
                <FaqAccordion items={post.faqs} />
              </div>
            </section>
          )}

          <div className="mt-10 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.16em]">
            <Link
              href={`/compare/${ACTIVE_PROJECT.nearbyMatrixSlug}`}
              className="inline-flex items-center gap-1.5 text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
            >
              View Nearby Projects Matrix
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/location"
              className="inline-flex items-center gap-1.5 text-forest underline decoration-champagne underline-offset-4 hover:text-champagne"
            >
              <MapPin className="h-3.5 w-3.5" />
              Interactive {project.address.locality} Map
            </Link>
          </div>
        </div>
      </article>

      <RelatedPagesStrip currentPath={`/blog/${post.slug}`} />
    </>
  );
}
