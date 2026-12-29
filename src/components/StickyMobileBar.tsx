"use client";

import { MessageCircle, Phone, Send } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";

export function StickyMobileBar() {
  const { openLeadModal } = useLeadModal();
  const whatsappText = encodeURIComponent(
    `Hello, I would like official brochure and pricing details for ${PROJECT_DATA.name} (${PROJECT_DATA.wbreraNumber}).`
  );

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-champagne/50 bg-forest-deep/95 text-limestone backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-limestone/15">
        <a
          href={`tel:${SITE_CONFIG.phoneHref}`}
          className="flex items-center justify-center gap-1.5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-limestone transition-colors hover:bg-forest"
        >
          <Phone className="h-3.5 w-3.5 text-champagne-light" />
          <span>Call</span>
        </a>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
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
