"use client";

import type { ReactNode } from "react";
import { useLeadModal } from "@/components/LeadModalContext";

interface OpenLeadButtonProps {
  bhk?: string;
  source?: string;
  intent?: string;
  className?: string;
  children: ReactNode;
}

export function OpenLeadButton({
  bhk,
  source = "Page Button",
  intent,
  className,
  children,
}: OpenLeadButtonProps) {
  const { openLeadModal } = useLeadModal();

  return (
    <button
      type="button"
      onClick={() => openLeadModal({ bhk, source, intent })}
      className={className}
    >
      {children}
    </button>
  );
}
