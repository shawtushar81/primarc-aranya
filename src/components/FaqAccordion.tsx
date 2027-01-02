"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqEntry[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-forest/15 border-y hairline-forest">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-forest"
              >
                <span className="font-serif text-xl font-medium text-charcoal sm:text-2xl">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-champagne transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div className="pb-6 pr-8 text-sm leading-relaxed text-charcoal-muted sm:text-[0.95rem]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
