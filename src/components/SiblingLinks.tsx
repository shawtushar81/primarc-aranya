import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/siteContent";

interface SiblingLinksProps {
  currentPath: string;
}

export function SiblingLinks({ currentPath }: SiblingLinksProps) {
  const pages = [
    {
      label: "Home",
      href: "/",
      description: "Return to the Primarc Aaranya verified project summary",
    },
    ...NAV_ITEMS,
  ].filter((item) => item.href !== currentPath);

  return (
    <section
      aria-labelledby="explore-more-heading"
      className="border-t hairline-forest bg-limestone-dark/50 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
          Continue Exploring
        </p>
        <h2
          id="explore-more-heading"
          className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl"
        >
          Related Primarc Aaranya Pages
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group flex flex-col justify-between border hairline-forest bg-limestone p-6 transition-all hover:border-champagne hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-medium text-forest group-hover:text-charcoal">
                    {page.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-champagne transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {page.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
