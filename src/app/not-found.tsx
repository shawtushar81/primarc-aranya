import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiblingLinks } from "@/components/SiblingLinks";
import { PROJECT_DATA } from "@/data/projectData";

export default function NotFound() {
  return (
    <>
      <section className="bg-forest py-24 text-limestone lg:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-champagne-light">
            404 &middot; Page Not Found
          </p>
          <h1 className="mt-4 font-serif text-5xl font-medium text-limestone sm:text-6xl">
            Return to {PROJECT_DATA.name}
          </h1>
          <p className="mt-5 text-base text-limestone/80">
            The page you requested could not be found. Explore the verified sections
            below or return to the homepage.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-champagne-light"
          >
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <SiblingLinks currentPath="/404" />
    </>
  );
}
