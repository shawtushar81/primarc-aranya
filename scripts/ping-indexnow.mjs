import {
  extractStringField,
  loadProjectConfigText,
  resolveProjectSlug,
} from "./load-project-config.mjs";

const slug = resolveProjectSlug();
const { content } = loadProjectConfigText(slug);
const rawArgs = process.argv.slice(2).filter((a) => !a.startsWith("--project="));
const domain = (rawArgs[0] || extractStringField(content, "domain") || "").replace(/\/$/, "");
const indexNowKey = process.env.INDEXNOW_KEY?.trim();

console.log(`=== IndexNow Batch Ping [${slug}] ===`);

if (!indexNowKey) {
  console.warn(
    "SKIP: INDEXNOW_KEY is not set in environment. Add INDEXNOW_KEY to .env.local / Vercel before running ping:indexnow."
  );
  process.exit(0);
}

if (
  !domain ||
  domain.includes("example.com") ||
  domain.includes("TODO_REPLACE_") ||
  domain.includes("localhost")
) {
  console.warn(
    `SKIP: Domain "${domain}" is not a live public domain. Pass your live HTTPS domain or update siteConfig.domain.`
  );
  process.exit(0);
}

const host = new URL(domain).host;

async function run() {
  const sitemapUrl = `${domain}/sitemap.xml`;
  console.log(`Fetching sitemap: ${sitemapUrl}`);
  const sitemapRes = await fetch(sitemapUrl);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap (HTTP ${sitemapRes.status})`);
  }

  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
    m[1].trim()
  );

  if (urlList.length === 0) {
    console.warn("SKIP: No URLs found in sitemap.xml.");
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: indexNowKey,
      keyLocation: `${domain}/${indexNowKey}.txt`,
      urlList,
    }),
  });

  if (res.ok || res.status === 202) {
    console.log(
      `PASS: Submitted ${urlList.length} URL(s) to IndexNow (HTTP ${res.status}).`
    );
  } else {
    const body = await res.text().catch(() => "");
    console.error(
      `FAIL: IndexNow returned HTTP ${res.status} ${body.slice(0, 200)}`
    );
    process.exit(1);
  }
}

run().catch((err) => {
  console.error("IndexNow ping error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
