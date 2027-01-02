import type { Metadata } from "next";
import { Suspense } from "react";
import { ThankYouContent } from "@/components/ThankYouContent";
import { PROJECT_DATA } from "@/data/projectData";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Thank You | ${PROJECT_DATA.name}`,
    description: `Enquiry confirmation for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}).`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function ThankYouPage() {
  return (
    <section className="min-h-[70vh] bg-limestone px-6 py-20 lg:py-28">
      <Suspense
        fallback={
          <div className="mx-auto max-w-2xl border hairline-forest bg-white p-12 text-center text-sm text-charcoal-muted">
            <h1 className="font-serif text-4xl font-medium text-forest">
              Thank You for Your Interest
            </h1>
            <p className="mt-3">Loading confirmation&hellip;</p>
          </div>
        }
      >
        <ThankYouContent />
      </Suspense>
    </section>
  );
}
