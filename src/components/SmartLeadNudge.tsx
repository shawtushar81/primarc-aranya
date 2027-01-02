"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { ACTIVE_PROJECT } from "@/config";
import { useLeadModal } from "@/components/LeadModalContext";
import {
  isLeadNudgeSuppressed,
  suppressLeadNudgeForSession,
} from "@/lib/nudge";

function isEligiblePath(pathname: string | null): boolean {
  if (!pathname) return false;
  if (
    pathname.startsWith("/lp") ||
    pathname.startsWith("/thank-you") ||
    pathname.startsWith("/site-visit") ||
    pathname.startsWith("/disclaimer")
  ) {
    return false;
  }

  return (
    pathname === "/price-list" ||
    pathname === "/floor-plans" ||
    pathname === "/review" ||
    pathname === "/compare" ||
    pathname.startsWith("/compare/")
  );
}

export function SmartLeadNudge() {
  const pathname = usePathname();
  const { openLeadModal } = useLeadModal();
  const [visible, setVisible] = useState(false);

  const eligible = isEligiblePath(pathname);

  useEffect(() => {
    setVisible(false);
    if (!eligible || isLeadNudgeSuppressed()) {
      return;
    }

    function handleScroll() {
      if (isLeadNudgeSuppressed()) {
        setVisible(false);
        return;
      }

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const ratio = window.scrollY / scrollable;
      if (ratio >= 0.6) {
        suppressLeadNudgeForSession();
        setVisible(true);
        window.removeEventListener("scroll", handleScroll);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [eligible, pathname]);

  if (!visible || !eligible) return null;

  function dismiss() {
    suppressLeadNudgeForSession();
    setVisible(false);
  }

  return (
    <aside
      aria-label="Carpet Area Sheet Quick Prompt"
      className="fixed bottom-16 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm border-2 border-champagne bg-forest p-5 text-limestone shadow-2xl transition-all duration-300 motion-reduce:transition-none lg:bottom-6 lg:right-6"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss quick prompt"
        className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center text-limestone/70 hover:text-champagne-light"
      >
        <X className="h-4 w-4" />
      </button>

      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-champagne-light">
        Verified Sheet Alert
      </p>
      <p className="mt-2 pr-6 text-sm leading-relaxed text-limestone/90">
        Comparing layouts in {ACTIVE_PROJECT.project.address.locality}? Get the
        verified {ACTIVE_PROJECT.project.name} carpet-area sheet &amp;
        availability on WhatsApp.
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => {
            dismiss();
            openLeadModal({
              intent: "scroll-nudge",
              source: "Scroll Nudge",
            });
          }}
          className="inline-flex items-center gap-1.5 border border-champagne bg-champagne px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-champagne-light"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Get Verified Sheet
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="border border-limestone/25 px-3 py-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-limestone/80 hover:border-champagne-light hover:text-champagne-light"
        >
          Not Now
        </button>
      </div>
    </aside>
  );
}
