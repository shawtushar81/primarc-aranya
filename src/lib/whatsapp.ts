import { PROJECT_DATA, SITE_CONFIG } from "@/data/projectData";

export interface WhatsAppUrlOptions {
  pagePath?: string;
  bhk?: string;
  intent?: string;
  utmSource?: string;
}

export function buildWhatsAppMessage({
  pagePath = "/",
  bhk,
  intent,
  utmSource,
}: WhatsAppUrlOptions = {}): string {
  const bhkPart = bhk ? ` (${bhk})` : "";
  const intentPart =
    intent || "the latest carpet area sheet & availability";
  const refPart = utmSource?.trim() ? ` [Ref: ${utmSource.trim()}]` : "";

  return `Hi, I am checking ${PROJECT_DATA.name} (${PROJECT_DATA.address.locality}) on ${pagePath}${bhkPart}. Please share ${intentPart}.${refPart}`;
}

export function buildWhatsAppUrl(options: WhatsAppUrlOptions = {}): string {
  const text = encodeURIComponent(buildWhatsAppMessage(options));
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
