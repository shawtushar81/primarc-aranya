"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackWbreraCopy } from "@/lib/analytics";

interface CopyReraButtonProps {
  value: string;
}

export function CopyReraButton({ value }: CopyReraButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      trackWbreraCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = value;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      trackWbreraCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limestone"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" />
          <span>Copied ID</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>Copy RERA ID</span>
        </>
      )}
    </button>
  );
}
