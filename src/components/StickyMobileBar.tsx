"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Send } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { SITE_CONFIG } from "@/data/projectData";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { getStoredUtmAttribution } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function StickyMobileBar() {
  const pathname = usePathname() || "/";
  const { openLeadModal, utmParams } = useLeadModal();

  const whatsappUrl = buildWhatsAppUrl({
    pagePath: pathname,
    intent: "the latest carpet area sheet & availability",
    utmSource: utmParams.utm_source,
  });

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-champagne/50 bg-forest-deep/95 text-limestone backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-limestone/15">
        <a
          href={`tel:${SITE_CONFIG.phoneHref}`}
          onClick={() => trackPhoneClick(`sticky_mobile_bar:${pathname}`)}
          className="flex items-center justify-center gap-1.5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-limestone transition-colors hover:bg-forest"
        >
          <Phone className="h-3.5 w-3.5 text-champagne-light" />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            trackWhatsAppClick(`sticky_mobile_bar:${pathname}`);
            const latest = getStoredUtmAttribution();
            e.currentTarget.href = buildWhatsAppUrl({
              pagePath: pathname,
              intent: "the latest carpet area sheet & availability",
              utmSource: latest.utm_source,
            });
          }}
          className="flex items-center justify-center gap-1.5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-limestone transition-colors hover:bg-forest"
        >
          <MessageCircle className="h-3.5 w-3.5 text-champagne-light" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openLeadModal({ source: "Sticky Mobile Bar" })}
          className="flex items-center justify-center gap-1.5 bg-champagne py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:bg-champagne-light"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Enquire</span>
        </button>
      </div>
    </div>
  );
}
