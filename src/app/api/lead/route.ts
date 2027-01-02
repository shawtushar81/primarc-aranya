import { NextResponse } from "next/server";
import { ACTIVE_PROJECT } from "@/config";

interface LeadRequestBody {
  name?: unknown;
  phone?: unknown;
  bhk?: unknown;
  intent?: unknown;
  sourcePage?: unknown;
  companyWebsite?: unknown;
  utm?: Record<string, unknown>;
  visitDetails?: {
    date?: unknown;
    slot?: unknown;
    visitType?: unknown;
  };
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const ALLOWED_BHK = new Set<string>(
  ACTIVE_PROJECT.project.configurations.map((config) => config.bhk)
);
const WEBHOOK_TIMEOUT_MS = 4000;

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function cleanString(value: unknown, maxLength = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

async function persistToSupabase(
  record: Record<string, string>
): Promise<{ attempted: boolean; ok: boolean; status?: number }> {
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return { attempted: false, ok: true };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(record),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(
        `[/api/lead] Supabase insert failed with HTTP ${response.status}`
      );
      return { attempted: true, ok: false, status: response.status };
    }

    return { attempted: true, ok: true, status: response.status };
  } catch (err) {
    console.error(
      "[/api/lead] Supabase insert error:",
      err instanceof Error ? err.message : "unknown"
    );
    return { attempted: true, ok: false };
  } finally {
    clearTimeout(timeout);
  }
}

async function forwardToWebhook(
  payload: Record<string, unknown>
): Promise<{ attempted: boolean; ok: boolean; status?: number }> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    return { attempted: false, ok: true };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(
        `[/api/lead] Webhook POST failed with HTTP ${response.status}`
      );
      return { attempted: true, ok: false, status: response.status };
    }

    return { attempted: true, ok: true, status: response.status };
  } catch (err) {
    console.error(
      "[/api/lead] Webhook POST error:",
      err instanceof Error ? err.message : "unknown"
    );
    return { attempted: true, ok: false };
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: Request) {
  let body: LeadRequestBody;

  try {
    body = (await request.json()) as LeadRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Hidden offscreen honeypot check: silently acknowledge bots without persisting
  const honeypot = cleanString(body.companyWebsite, 200);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: true, projectSlug: ACTIVE_PROJECT.slug },
      { status: 200 }
    );
  }

  const name = cleanString(body.name, 120);
  const rawPhone = cleanString(body.phone, 32);
  const phone = normalizeIndianPhone(rawPhone);
  const bhk = cleanString(body.bhk, 20);
  const intent = cleanString(body.intent, 120) || "Brochure & Cost Sheet";
  const sourcePage = cleanString(body.sourcePage, 250) || "/";

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (minimum 2 characters).";
  }

  if (!INDIAN_MOBILE_REGEX.test(phone)) {
    fieldErrors.phone =
      "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
  }

  if (!ALLOWED_BHK.has(bhk)) {
    fieldErrors.bhk = `Please select a valid configuration (${Array.from(ALLOWED_BHK).join(", ")}).`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: Object.values(fieldErrors)[0],
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const utmInput = body.utm && typeof body.utm === "object" ? body.utm : {};

  const utm = {
    utm_source: cleanString(utmInput.utm_source, 200),
    utm_medium: cleanString(utmInput.utm_medium, 200),
    utm_campaign: cleanString(utmInput.utm_campaign, 200),
    utm_term: cleanString(utmInput.utm_term, 200),
    utm_content: cleanString(utmInput.utm_content, 200),
    gclid: cleanString(utmInput.gclid, 200),
    fbclid: cleanString(utmInput.fbclid, 200),
    landing_page: cleanString(utmInput.landing_page, 500),
  };

  const leadRecord = {
    project_slug: ACTIVE_PROJECT.slug,
    project_name: ACTIVE_PROJECT.project.name,
    wbrera_number: ACTIVE_PROJECT.project.wbreraNumber,
    name,
    phone,
    bhk,
    intent,
    source_page: sourcePage,
    ...utm,
  };

  const visitDetails =
    body.visitDetails && typeof body.visitDetails === "object"
      ? {
          date: cleanString(body.visitDetails.date, 60),
          slot: cleanString(body.visitDetails.slot, 60),
          visitType: cleanString(body.visitDetails.visitType, 80),
        }
      : undefined;

  const [supabaseResult, webhookResult] = await Promise.all([
    persistToSupabase(leadRecord),
    forwardToWebhook({
      projectSlug: ACTIVE_PROJECT.slug,
      projectName: ACTIVE_PROJECT.project.name,
      wbreraNumber: ACTIVE_PROJECT.project.wbreraNumber,
      name,
      phone,
      bhk,
      intent,
      sourcePage,
      utm,
      ...(visitDetails ? { visitDetails } : {}),
      submittedAt: new Date().toISOString(),
    }),
  ]);

  if (
    supabaseResult.attempted &&
    !supabaseResult.ok &&
    (!webhookResult.attempted || !webhookResult.ok)
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to save your enquiry right now. Please try again or reach out via WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      projectSlug: ACTIVE_PROJECT.slug,
      projectName: ACTIVE_PROJECT.project.name,
    },
    { status: 200 }
  );
}
