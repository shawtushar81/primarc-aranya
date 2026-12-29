export interface UtmAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  landing_page: string;
}

export const EMPTY_UTM: UtmAttribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  gclid: "",
  fbclid: "",
  landing_page: "",
};

const STORAGE_KEY = "primarc_aaranya_utm_v1";

const TRACKED_KEYS: Array<Exclude<keyof UtmAttribution, "landing_page">> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
];

function readFromStorage(): UtmAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UtmAttribution>;
    return {
      utm_source: typeof parsed.utm_source === "string" ? parsed.utm_source : "",
      utm_medium: typeof parsed.utm_medium === "string" ? parsed.utm_medium : "",
      utm_campaign:
        typeof parsed.utm_campaign === "string" ? parsed.utm_campaign : "",
      utm_term: typeof parsed.utm_term === "string" ? parsed.utm_term : "",
      utm_content:
        typeof parsed.utm_content === "string" ? parsed.utm_content : "",
      gclid: typeof parsed.gclid === "string" ? parsed.gclid : "",
      fbclid: typeof parsed.fbclid === "string" ? parsed.fbclid : "",
      landing_page:
        typeof parsed.landing_page === "string" ? parsed.landing_page : "",
    };
  } catch {
    return null;
  }
}

function writeToStorage(data: UtmAttribution): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore sessionStorage restrictions (e.g. private browsing quotas)
  }
}

/**
 * Captures UTM parameters, click IDs (gclid, fbclid), and the initial landing page
 * on first load, persisting them in sessionStorage across multi-page browsing.
 */
export function captureUtmAttribution(): UtmAttribution {
  if (typeof window === "undefined") return EMPTY_UTM;

  const existing = readFromStorage();
  const params = new URLSearchParams(window.location.search);

  const incoming: Partial<UtmAttribution> = {};
  let hasIncomingParam = false;

  for (const key of TRACKED_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      incoming[key] = value.slice(0, 200);
      hasIncomingParam = true;
    }
  }

  const currentLanding = `${window.location.pathname}${window.location.search}`.slice(
    0,
    500
  );

  // Preserve original landing_page and previously stored params unless new query params arrive
  const merged: UtmAttribution = {
    utm_source: incoming.utm_source ?? existing?.utm_source ?? "",
    utm_medium: incoming.utm_medium ?? existing?.utm_medium ?? "",
    utm_campaign: incoming.utm_campaign ?? existing?.utm_campaign ?? "",
    utm_term: incoming.utm_term ?? existing?.utm_term ?? "",
    utm_content: incoming.utm_content ?? existing?.utm_content ?? "",
    gclid: incoming.gclid ?? existing?.gclid ?? "",
    fbclid: incoming.fbclid ?? existing?.fbclid ?? "",
    landing_page: existing?.landing_page || currentLanding,
  };

  if (!existing || hasIncomingParam) {
    writeToStorage(merged);
  }

  return merged;
}

export function getStoredUtmAttribution(): UtmAttribution {
  return readFromStorage() ?? captureUtmAttribution();
}
