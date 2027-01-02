"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { PROJECT_DATA } from "@/data/projectData";
import { NAV_ITEMS } from "@/data/siteContent";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openLeadModal } = useLeadModal();

  return (
    <header className="sticky top-0 z-50 border-b hairline-gold bg-forest/95 backdrop-blur-md text-limestone">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="group flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-serif text-2xl font-medium tracking-[0.06em] text-limestone transition-colors group-hover:text-champagne-light sm:text-[1.7rem]">
            {PROJECT_DATA.name.toUpperCase()}
          </span>
          <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-champagne-light/90">
            {PROJECT_DATA.shortLocalityLabel}
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.filter((item) => item.href !== "/enquire").map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors xl:text-xs xl:tracking-[0.18em] ${
                  isActive
                    ? "text-champagne-light"
                    : "text-limestone/85 hover:text-champagne-light"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-champagne" />
                )}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => openLeadModal({ source: "Header CTA" })}
            className="whitespace-nowrap border border-champagne bg-champagne px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne xl:px-5 xl:text-xs xl:tracking-[0.18em]"
          >
            Enquire Now
          </button>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center border border-champagne/40 p-2 text-limestone transition-colors hover:border-champagne hover:text-champagne-light lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-champagne/25 bg-forest-deep px-6 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-limestone/10 py-3 text-sm uppercase tracking-[0.16em] ${
                      isActive
                        ? "font-semibold text-champagne-light"
                        : "text-limestone/90 hover:text-champagne-light"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.href === "/enquire" && (
                      <span className="border border-champagne/60 px-2 py-0.5 text-[0.65rem] text-champagne-light">
                        Price on Request
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-[0.7rem] tracking-wide text-limestone/65">
            WBRERA: {PROJECT_DATA.wbreraNumber}
          </p>
        </nav>
      )}
    </header>
  );
}
