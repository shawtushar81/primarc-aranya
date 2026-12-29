"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { LeadFormModal } from "@/components/LeadFormModal";
import {
  captureUtmAttribution,
  EMPTY_UTM,
  type UtmAttribution,
} from "@/lib/utm";

export type UtmParams = UtmAttribution;

interface OpenLeadOptions {
  bhk?: string;
  source?: string;
  intent?: string;
}

interface LeadModalContextValue {
  openLeadModal: (options?: OpenLeadOptions) => void;
  closeLeadModal: () => void;
  utmParams: UtmAttribution;
}

const LeadModalContext = createContext<LeadModalContextValue | null>(null);

export function LeadModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultBhk, setDefaultBhk] = useState("3 BHK");
  const [triggerSource, setTriggerSource] = useState("Website CTA");
  const [defaultIntent, setDefaultIntent] = useState("Brochure & Cost Sheet");
  const [utmParams, setUtmParams] = useState<UtmAttribution>(EMPTY_UTM);

  useEffect(() => {
    setUtmParams(captureUtmAttribution());
  }, []);

  const openLeadModal = useCallback((options?: OpenLeadOptions) => {
    if (options?.bhk) setDefaultBhk(options.bhk);
    setTriggerSource(options?.source ?? "Website CTA");
    setDefaultIntent(options?.intent ?? options?.source ?? "Brochure & Cost Sheet");
    setIsOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <LeadModalContext.Provider
      value={{ openLeadModal, closeLeadModal, utmParams }}
    >
      {children}
      <LeadFormModal
        isOpen={isOpen}
        onClose={closeLeadModal}
        defaultBhk={defaultBhk}
        triggerSource={triggerSource}
        defaultIntent={defaultIntent}
        utmParams={utmParams}
      />
    </LeadModalContext.Provider>
  );
}

export function useLeadModal() {
  const context = useContext(LeadModalContext);
  if (!context) {
    throw new Error("useLeadModal must be used inside LeadModalProvider");
  }
  return context;
}
