import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-champagne/30 bg-forest text-limestone">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,149,82,0.14),transparent_48%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-limestone/70">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-champagne" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-champagne-light"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-champagne-light">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-champagne-light">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-limestone sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-limestone/85 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
