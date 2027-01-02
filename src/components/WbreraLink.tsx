import { ExternalLink } from "lucide-react";
import { PROJECT_DATA } from "@/data/projectData";

interface WbreraLinkProps {
  label?: string;
  className?: string;
  showIcon?: boolean;
}

export function WbreraLink({
  label = PROJECT_DATA.wbreraNumber,
  className = "inline-flex items-center gap-1 underline decoration-champagne underline-offset-4 transition-colors hover:text-champagne",
  showIcon = true,
}: WbreraLinkProps) {
  return (
    <a
      href={PROJECT_DATA.wbreraPortalUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Verify registration on the official West Bengal RERA portal (rera.wb.gov.in)"
      className={className}
    >
      <span>{label}</span>
      {showIcon && <ExternalLink className="h-3 w-3 shrink-0" />}
    </a>
  );
}
