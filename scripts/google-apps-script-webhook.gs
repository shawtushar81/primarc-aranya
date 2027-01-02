// Multi-Project Google Sheets Tab Router + Email Alert Webhook (/api/lead)
// Automatically routes incoming leads into a separate tab per `projectSlug`.
//
// Setup:
// 1. Open a Google Sheet -> Extensions -> Apps Script
// 2. Paste this code and replace ALERT_EMAIL below
// 3. Click Deploy -> New deployment -> Web app (Execute as: Me, Access: Anyone)
// 4. Copy the /exec URL into LEAD_WEBHOOK_URL in .env.local / Vercel

const ALERT_EMAIL = "your-sales-email@example.com"; // Replace with your alert email

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const data = JSON.parse(e.postData.contents || "{}");

    // Sanitize tab name for Google Sheets rules (max 100 chars, no forbidden chars)
    const rawSlug = (data.projectSlug || "general-leads").toString();
    const tabName = rawSlug.replace(/[\\\/\?\*\[\]\:]/g, "-").slice(0, 100);
    let sheet = ss.getSheetByName(tabName);

    if (!sheet) {
      sheet = ss.insertSheet(tabName);
      sheet.appendRow([
        "Timestamp (IST)",
        "Project",
        "Name",
        "Phone",
        "BHK Interest",
        "Intent",
        "Source Page",
        "UTM Source",
        "UTM Medium",
        "UTM Campaign",
        "UTM Term",
        "Landing Page",
      ]);
    }

    const istTime = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
    const utm = data.utm || {};

    sheet.appendRow([
      istTime,
      data.projectName || rawSlug,
      data.name || "",
      "'" + (data.phone || ""),
      data.bhk || "",
      data.intent || "",
      data.sourcePage || "",
      utm.utm_source || "",
      utm.utm_medium || "",
      utm.utm_campaign || "",
      utm.utm_term || "",
      utm.landing_page || "",
    ]);

    if (ALERT_EMAIL && !ALERT_EMAIL.includes("example.com")) {
      MailApp.sendEmail({
        to: ALERT_EMAIL,
        subject: `New ${data.projectName || rawSlug} Lead: ${data.name} (${data.bhk || "Inquiry"})`,
        body:
          `Time (IST): ${istTime}\n` +
          `Project: ${data.projectName || rawSlug}\n` +
          `Name: ${data.name}\n` +
          `Phone: ${data.phone}\n` +
          `BHK: ${data.bhk}\n` +
          `Intent: ${data.intent}\n` +
          `Page: ${data.sourcePage}\n` +
          `UTM Source/Campaign: ${utm.utm_source || "Direct"} / ${utm.utm_campaign || "-"}`,
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, tab: tabName }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
