const NUDGE_SUPPRESSED_KEY = "primarc_aaranya_nudge_suppressed_v1";

export function isLeadNudgeSuppressed(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(NUDGE_SUPPRESSED_KEY) === "1";
  } catch {
    return true;
  }
}

export function suppressLeadNudgeForSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(NUDGE_SUPPRESSED_KEY, "1");
  } catch {
    // Ignore storage quota/privacy mode restrictions
  }
}
