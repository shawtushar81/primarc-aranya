import {
  extractStringField,
  loadProjectConfigText,
  resolveProjectSlug,
} from "./load-project-config.mjs";

const slug = resolveProjectSlug();
const { content } = loadProjectConfigText(slug);
const rawArgs = process.argv.slice(2).filter((a) => !a.startsWith("--project="));
const baseDomain = (rawArgs[0] || extractStringField(content, "domain")).replace(/\/$/, "");
const lpSlugMatch = content.match(/paidLanding:\s*\{[\s\S]*?slug:\s*"([^"]+)"/);
const lpPath = lpSlugMatch ? `/lp/${lpSlugMatch[1]}` : "/lp/kasba-launch";
const firstCompareMatch = content.match(/headToHeadComparisons:\s*\[\s*\{[\s\S]*?slug:\s*"([^"]+)"/);
const firstComparePath = firstCompareMatch ? `/compare/${firstCompareMatch[1]}` : "/compare";

function buildUrl(routePath, params) {
  return `${baseDomain}${routePath}?${new URLSearchParams(params).toString()}`;
}

const campaigns = [
  {
    group: "Google Search — Brand & Micro-Market",
    items: [
      {
        label: "Brand Search (All BHKs)",
        url: buildUrl(lpPath, {
          utm_source: "google",
          utm_medium: "cpc",
          utm_campaign: `${slug}_brand_search`,
          utm_content: "all_bhk",
        }),
      },
      {
        label: "4 BHK High-Intent Ad Group",
        url: buildUrl(lpPath, {
          bhk: "4 BHK",
          utm_source: "google",
          utm_medium: "cpc",
          utm_campaign: `${slug}_luxury_4bhk`,
          utm_content: "4bhk_lp",
        }),
      },
    ],
  },
  {
    group: "Meta Ads (Instagram / Facebook Reels)",
    items: [
      {
        label: "Reels Lead LP",
        url: buildUrl(lpPath, {
          utm_source: "meta",
          utm_medium: "paid_social",
          utm_campaign: `${slug}_reels_launch`,
          utm_content: "reel_hook_v1",
        }),
      },
      {
        label: "Reels — Primary Head-to-Head Comparison",
        url: buildUrl(firstComparePath, {
          utm_source: "meta",
          utm_medium: "paid_social",
          utm_campaign: `${slug}_comparison_reels`,
          utm_content: "comparison_card",
        }),
      },
    ],
  },
  {
    group: "YouTube Walkthrough & Shorts",
    items: [
      {
        label: "Video Description -> Price List",
        url: buildUrl("/price-list", {
          utm_source: "youtube",
          utm_medium: "video",
          utm_campaign: `${slug}_walkthrough_desc`,
          utm_content: "desc_cta",
        }),
      },
      {
        label: "Shorts Pinned Comment -> Comparison",
        url: buildUrl(firstComparePath, {
          utm_source: "youtube",
          utm_medium: "shorts",
          utm_campaign: `${slug}_comparison_shorts`,
          utm_content: "pinned_comment",
        }),
      },
    ],
  },
  {
    group: "Direct WhatsApp & Referral Shares",
    items: [
      {
        label: "WhatsApp Broadcast / Share -> Home",
        url: buildUrl("/", {
          utm_source: "whatsapp",
          utm_medium: "referral",
          utm_campaign: "direct_share",
          utm_content: "advisor_link",
        }),
      },
    ],
  },
];

console.log(`=== Standardized Campaign UTM Links [${slug}] (${baseDomain}) ===\n`);
for (const section of campaigns) {
  console.log(`[${section.group}]`);
  for (const item of section.items) {
    console.log(`  - ${item.label}:\n    ${item.url}`);
  }
  console.log("");
}
