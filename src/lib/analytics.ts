import { PROJECT_DATA } from "@/data/projectData";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function safeGtag(eventName: string, params: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        project_name: PROJECT_DATA.name,
        ...params,
      });
    }
  } catch {
    // Ignore ad-blocker or blocked analytics runtime errors
  }
}

function safeFbq(eventName: string, params: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName, {
        content_name: PROJECT_DATA.name,
        ...params,
      });
    }
  } catch {
    // Ignore ad-blocker or blocked pixel runtime errors
  }
}

export function trackWhatsAppClick(context: string, bhk?: string): void {
  safeGtag("click_whatsapp", {
    event_category: "micro_conversion",
    context,
    ...(bhk ? { bhk_interest: bhk } : {}),
  });
  safeFbq("Contact", {
    content_category: bhk || "whatsapp",
    channel: "whatsapp",
    context,
  });
}

export function trackPhoneClick(context: string): void {
  safeGtag("click_call", {
    event_category: "micro_conversion",
    context,
  });
  safeFbq("Contact", {
    content_category: "phone_call",
    channel: "phone",
    context,
  });
}

export function trackWbreraCopy(): void {
  safeGtag("copy_wbrera_id", {
    event_category: "trust_signal",
    wbrera_number: PROJECT_DATA.wbreraNumber,
  });
}

export function trackBhkTabSwitch(bhk: string): void {
  safeGtag("select_bhk_tab", {
    event_category: "engagement",
    bhk_interest: bhk,
  });
}

export function trackEmiCalculatorInteract(budgetInr: number): void {
  safeGtag("use_emi_calculator", {
    event_category: "engagement",
    value: Math.round(budgetInr),
    currency: "INR",
  });
}

export function trackYouTubePlay(videoId: string): void {
  safeGtag("play_walkthrough_video", {
    event_category: "media_engagement",
    video_id: videoId,
  });
}
