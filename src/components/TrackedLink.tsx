"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { getStoredUtmAttribution } from "@/lib/utm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface TrackedWhatsAppLinkProps {
  context: string;
  bhk?: string;
  intent?: string;
  className?: string;
  children: ReactNode;
}

export function TrackedWhatsAppLink({
  context,
  bhk,
  intent,
  className,
  children,
}: TrackedWhatsAppLinkProps) {
  const pathname = usePathname() || "/";
  const utm =
    typeof window !== "undefined" ? getStoredUtmAttribution() : undefined;

  const href = buildWhatsAppUrl({
    pagePath: pathname,
    bhk,
    intent,
    utmSource: utm?.utm_source,
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackWhatsAppClick(context, bhk);
        // Refresh href with latest stored UTM at exact click time
        const latest = getStoredUtmAttribution();
        e.currentTarget.href = buildWhatsAppUrl({
          pagePath: pathname,
          bhk,
          intent,
          utmSource: latest.utm_source,
        });
      }}
      className={className}
    >
      {children}
    </a>
  );
}

interface TrackedPhoneLinkProps {
  href: string;
  context: string;
  className?: string;
  children: ReactNode;
}

export function TrackedPhoneLink({
  href,
  context,
  className,
  children,
}: TrackedPhoneLinkProps) {
  return (
    <a
      href={href}
      onClick={() => trackPhoneClick(context)}
      className={className}
    >
      {children}
    </a>
  );
}
