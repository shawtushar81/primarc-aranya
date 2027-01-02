"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageCircle, Play, Video } from "lucide-react";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";
import { trackWhatsAppClick, trackYouTubePlay } from "@/lib/analytics";
import { getStoredUtmAttribution } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function YouTubeFacade() {
  const pathname = usePathname() || "/";
  const [playing, setPlaying] = useState(false);
  const videoId = SITE_CONFIG.youtubeWalkthroughId.trim();

  if (!videoId) {
    const whatsappUrl = buildWhatsAppUrl({
      pagePath: pathname,
      intent: "notification when the on-site walkthrough video is live",
    });

    return (
      <section
        aria-label="On-Site Walkthrough and Sample Flat Tour"
        className="border hairline-gold bg-forest p-8 text-limestone sm:p-10"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-champagne-light">
              <Video className="h-5 w-5" />
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em]">
                Coming Soon &middot; Verified Media
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-medium text-limestone sm:text-4xl">
              On-Site Walkthrough &amp; Sample Flat Tour
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-limestone/80">
              Our unedited site-approach video around Rathtala More, Bosepukur
              and official sample-flat walkthrough will be embedded here once
              live &mdash; zero placeholder iframes or third-party clutter.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              trackWhatsAppClick(`youtube_notify:${pathname}`);
              const latest = getStoredUtmAttribution();
              e.currentTarget.href = buildWhatsAppUrl({
                pagePath: pathname,
                intent: "notification when the on-site walkthrough video is live",
                utmSource: latest.utm_source,
              });
            }}
            className="inline-flex shrink-0 items-center gap-2 border border-champagne bg-champagne px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Notify Me / Request Site Video on WhatsApp</span>
          </a>
        </div>
      </section>
    );
  }

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${PROJECT_DATA.name} — On-Site Walkthrough & Review`,
    description: `Video walkthrough of ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}) at ${PROJECT_DATA.address.fullAddress}.`,
    thumbnailUrl: [thumbnailUrl],
    uploadDate: SITE_CONFIG.lastVerifiedDate,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
  };

  return (
    <section aria-label="On-Site Walkthrough Video">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      <div className="overflow-hidden border border-champagne/55 bg-forest-deep shadow-sm">
        {playing ? (
          <div className="aspect-video w-full">
            <iframe
              src={embedUrl}
              title={`${PROJECT_DATA.name} Walkthrough Video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              trackYouTubePlay(videoId);
            }}
            aria-label={`Play ${PROJECT_DATA.name} walkthrough video`}
            className="group relative block aspect-video w-full overflow-hidden bg-forest-deep text-left"
          >
            <Image
              src={thumbnailUrl}
              alt={`${PROJECT_DATA.name} on-site walkthrough thumbnail`}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/25 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-champagne bg-forest/90 text-champagne-light shadow-lg transition-transform group-hover:scale-105">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </span>
              <span className="mt-4 font-serif text-2xl font-medium text-limestone sm:text-3xl">
                Watch On-Site Walkthrough
              </span>
              <span className="mt-1 text-xs uppercase tracking-[0.2em] text-champagne-light">
                Click to Load YouTube Video
              </span>
            </div>
          </button>
        )}
      </div>
    </section>
  );
}
