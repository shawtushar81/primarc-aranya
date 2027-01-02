"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Camera, MapPin, MessageCircle, X } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { SITE_PHOTOS, type SitePhoto } from "@/data/siteMedia";
import { trackWhatsAppClick } from "@/lib/analytics";
import { getStoredUtmAttribution } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteProgressGallery() {
  const pathname = usePathname() || "/";
  const { openLeadModal } = useLeadModal();
  const [activePhoto, setActivePhoto] = useState<SitePhoto | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhoto]);

  if (SITE_PHOTOS.length === 0) {
    const whatsappUrl = buildWhatsAppUrl({
      pagePath: pathname,
      intent: "recent on-ground site photos and approach videos",
    });

    return (
      <section
        aria-labelledby="ground-check-gallery-heading"
        className="border hairline-gold bg-white p-7 shadow-sm sm:p-10"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-champagne">
              <Camera className="h-5 w-5" />
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em]">
                On-Ground Capture &middot; {PROJECT_DATA.address.locality},{" "}
                {PROJECT_DATA.address.city}
              </p>
            </div>
            <h2
              id="ground-check-gallery-heading"
              className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl"
            >
              Ground-Check Visuals &amp; Site Visit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              Original timestamped photos from {PROJECT_DATA.address.street}{" "}
              will be published in this gallery as construction progresses.
              Meanwhile, request the latest site photos or schedule a guided
              on-site walkthrough.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                openLeadModal({
                  intent: "Recent Site Photos & Visit Scheduling",
                  source: "Site Progress Gallery Card",
                })
              }
              className="border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-limestone transition-colors hover:bg-forest-soft"
            >
              Request Site Photos
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                trackWhatsAppClick(`site_gallery:${pathname}`);
                const latest = getStoredUtmAttribution();
                e.currentTarget.href = buildWhatsAppUrl({
                  pagePath: pathname,
                  intent: "recent on-ground site photos and approach videos",
                  utmSource: latest.utm_source,
                });
              }}
              className="inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Site Video
            </a>
          </div>
        </div>
      </section>
    );
  }

  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const imageSchema = SITE_PHOTOS.map((photo) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: `${baseUrl}${photo.src}`,
    name: photo.alt,
    caption: photo.caption,
    datePublished: photo.capturedDate,
    contentLocation: {
      "@type": "Place",
      name: `${photo.locationTag}, ${PROJECT_DATA.address.city} ${PROJECT_DATA.address.postalCode}`,
    },
  }));

  return (
    <section aria-labelledby="site-gallery-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageSchema) }}
      />
      <div className="flex items-center gap-2 text-champagne">
        <Camera className="h-4 w-4" />
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em]">
          On-Ground Capture &middot; {PROJECT_DATA.address.locality},{" "}
          {PROJECT_DATA.address.city}
        </p>
      </div>
      <h2
        id="site-gallery-heading"
        className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl"
      >
        Original Site Progress Photography
      </h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SITE_PHOTOS.map((photo) => (
          <figure
            key={photo.src}
            className="overflow-hidden border hairline-forest bg-white"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-forest-deep text-left"
              aria-label={`Open full view: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 border border-champagne/60 bg-forest-deep/85 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-champagne-light backdrop-blur-sm">
                On-Ground Capture &bull; {photo.capturedDate}
              </span>
            </button>
            <figcaption className="p-4">
              <p className="text-xs leading-relaxed text-charcoal">
                {photo.caption}
              </p>
              <p className="mt-2 inline-flex items-center gap-1 text-[0.68rem] text-charcoal-muted">
                <MapPin className="h-3 w-3 text-champagne" />
                {photo.locationTag}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePhoto(null);
          }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-forest-deep/90 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-4xl border border-champagne/60 bg-forest-deep p-4 sm:p-6">
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center border border-champagne bg-forest text-limestone hover:bg-champagne hover:text-forest-deep"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-limestone/85">
              <p>{activePhoto.caption}</p>
              <p className="font-mono text-champagne-light">
                {activePhoto.locationTag} &middot; {activePhoto.capturedDate}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
