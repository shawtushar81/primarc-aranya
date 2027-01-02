import fs from "node:fs";
import path from "node:path";
import {
  extractBooleanField,
  extractStringField,
  loadProjectConfigText,
  resolveProjectSlug,
} from "./load-project-config.mjs";

const slug = resolveProjectSlug();
const { filePath, content } = loadProjectConfigText(slug);
const lines = content.split(/\r?\n/);

const PLACEHOLDERS = [
  { token: "TODO_REPLACE_", label: "Template placeholder requiring verified data" },
  { token: "98XXX", label: "Placeholder phone/WhatsApp number" },
  { token: "yourdomain.com", label: "Placeholder contact email domain" },
  { token: "202X/XXXXXX", label: "Placeholder WBRERA Channel Partner Agent ID" },
  { token: "primarcaaranyakasba.com", label: "Unverified/default site domain URL" },
  { token: "Your Marketing Partner Name", label: "Placeholder partner company name" },
];

const findings = [];
for (const item of PLACEHOLDERS) {
  lines.forEach((line, idx) => {
    if (line.includes(item.token) && !line.trim().startsWith("//")) {
      findings.push({
        line: idx + 1,
        token: item.token,
        label: item.label,
        snippet: line.trim(),
      });
    }
  });
}

const warnings = [];
const officialPricingReleased = extractBooleanField(content, "officialPricingReleased");
const startingPriceDisplay = extractStringField(content, "startingPriceDisplay");
const brochurePath = extractStringField(content, "officialBrochurePath");

if (officialPricingReleased && startingPriceDisplay === "Price on Request") {
  warnings.push(
    'officialPricingReleased is true, but startingPriceDisplay still reads "Price on Request".'
  );
}

if (brochurePath && !brochurePath.includes("TODO_REPLACE_")) {
  const diskPath = path.join(process.cwd(), "public", brochurePath.replace(/^\/+/, ""));
  if (!fs.existsSync(diskPath)) {
    warnings.push(
      `officialBrochurePath="${brochurePath}" not found at ${diskPath}.`
    );
  }
}

console.log(`=== Pre-Launch Preflight Check [${slug}] ===`);
console.log(`Config: ${path.relative(process.cwd(), filePath)}`);

if (findings.length === 0 && warnings.length === 0) {
  console.log("PASS: No launch placeholders or consistency warnings detected.");
} else {
  if (findings.length > 0) {
    console.warn(
      `WARNING: Found ${findings.length} placeholder occurrence(s) — replace before production deploy:`
    );
    for (const f of findings) {
      console.warn(`  [Line ${f.line}] ${f.label} (${f.token}): ${f.snippet}`);
    }
  }
  if (warnings.length > 0) {
    console.warn("WARNING: Launch configuration checks:");
    for (const w of warnings) {
      console.warn(`  - ${w}`);
    }
  }
}
