"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LaunchUpdateBanner } from "@/components/LaunchUpdateBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmartLeadNudge } from "@/components/SmartLeadNudge";
import { StickyMobileBar } from "@/components/StickyMobileBar";

/**
 * Wraps page content with full navigation chrome on organic routes,
 * while stripping multi-page header/footer/banner on dedicated PPC
 * landing pages (`/lp/*`) to prevent navigation leaks.
 */
export function AppShellChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLandingPage = pathname?.startsWith("/lp");

  if (isLandingPage) {
    return (
      <main id="main-content" className="flex-1">
        {children}
      </main>
    );
  }

  return (
    <>
      <LaunchUpdateBanner />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <SmartLeadNudge />
      <StickyMobileBar />
    </>
  );
}
