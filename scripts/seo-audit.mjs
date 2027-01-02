import {
  extractStringField,
  loadProjectConfigText,
  resolveProjectSlug,
} from "./load-project-config.mjs";

const slug = resolveProjectSlug();
const { content } = loadProjectConfigText(slug);

const rawArgs = process.argv.slice(2).filter((a) => !a.startsWith("--project="));
const baseUrl = (rawArgs[0] || "http://localhost:3000").replace(/\/$/, "");
const EXPECTED_WBRERA = extractStringField(content, "wbreraNumber");
const lpSlugMatch = content.match(/paidLanding:\s*\{[\s\S]*?slug:\s*"([^"]+)"/);
const lpPath = lpSlugMatch ? `/lp/${lpSlugMatch[1]}` : "/lp/kasba-launch";

const WBRERA_REQUIRED_PATHS = new Set([
  "/",
  "/price-list",
  "/rera-specifications",
  lpPath,
]);
const NOINDEX_PATHS = new Set(["/thank-you", lpPath]);

function extractTagContent(html, regex) {
  const m = html.match(regex);
  return m ? m[1].replace(/\s+/g, " ").trim() : "";
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function pathFromUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    return u.pathname || "/";
  } catch {
    return rawUrl.startsWith("/") ? rawUrl.split("#")[0].split("?")[0] : "/";
  }
}

async function run() {
  console.log(`=== Full-Site SEO, Schema & Link Audit [${slug}] -> ${baseUrl} ===\n`);

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  if (!sitemapRes.ok) {
    console.error(`FAIL | /sitemap.xml returned HTTP ${sitemapRes.status}`);
    process.exit(1);
  }
  const sitemapXml = await sitemapRes.text();
  const locMatches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
    pathFromUrl(m[1].trim())
  );

  const uniquePaths = Array.from(
    new Set([...locMatches, "/thank-you", lpPath])
  );

  const seenTitles = new Map();
  const seenDescs = new Map();
  const internalLinksToCheck = new Set();

  let passCount = 0;
  let warnCount = 0;
  let failCount = 0;

  for (const routePath of uniquePaths) {
    const res = await fetch(`${baseUrl}${routePath}`);
    const issues = [];
    const warnings = [];

    if (res.status !== 200) {
      failCount++;
      console.log(`FAIL | ${routePath} | HTTP ${res.status}`);
      continue;
    }

    const html = await res.text();
    const isNoindexRoute = NOINDEX_PATHS.has(routePath);
    const robotsMeta = extractTagContent(
      html,
      /<meta[^>]*name="robots"[^>]*content="([^"]*)"[^>]*>/i
    );

    if (isNoindexRoute) {
      if (!/noindex/i.test(robotsMeta)) {
        issues.push(`Missing noindex meta (got "${robotsMeta}")`);
      }
    } else {
      const title = decodeHtml(
        extractTagContent(html, /<title[^>]*>([\s\S]*?)<\/title>/i)
      );
      if (!title) {
        issues.push("Missing <title>");
      } else {
        if (seenTitles.has(title)) {
          issues.push(`Duplicate title with ${seenTitles.get(title)}`);
        } else {
          seenTitles.set(title, routePath);
        }
        if (title.length < 30 || title.length > 65) {
          warnings.push(`title len=${title.length}`);
        }
      }

      const desc = decodeHtml(
        extractTagContent(
          html,
          /<meta[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/i
        )
      );
      if (!desc) {
        issues.push("Missing meta description");
      } else {
        if (seenDescs.has(desc)) {
          issues.push(`Duplicate description with ${seenDescs.get(desc)}`);
        } else {
          seenDescs.set(desc, routePath);
        }
        if (desc.length < 100 || desc.length > 165) {
          warnings.push(`desc len=${desc.length}`);
        }
      }

      const canonical = extractTagContent(
        html,
        /<link[^>]*rel="canonical"[^>]*href="([^"]*)"[^>]*>/i
      );
      if (!canonical) {
        issues.push("Missing canonical");
      } else if (pathFromUrl(canonical) !== routePath) {
        issues.push(
          `Canonical mismatch (${pathFromUrl(canonical)} != ${routePath})`
        );
      }
    }

    const h1Count = [...html.matchAll(/<h1[\s>]/gi)].length;
    if (h1Count !== 1) {
      issues.push(`Expected 1 <h1>, found ${h1Count}`);
    }

    const jsonLdMatches = [
      ...html.matchAll(
        /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
      ),
    ];
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        issues.push("Malformed JSON-LD");
      }
    }

    if (
      EXPECTED_WBRERA &&
      WBRERA_REQUIRED_PATHS.has(routePath) &&
      !html.includes(EXPECTED_WBRERA)
    ) {
      issues.push(`Missing ${EXPECTED_WBRERA}`);
    }

    for (const m of html.matchAll(/href="(\/[a-zA-Z0-9\-/]*)(?:[#?][^"]*)?"/g)) {
      const linkPath = m[1];
      if (
        linkPath &&
        !linkPath.startsWith("/_next") &&
        !linkPath.startsWith("/images") &&
        !linkPath.startsWith("/api") &&
        !linkPath.startsWith("/icon") &&
        !linkPath.startsWith("/apple-icon") &&
        !linkPath.startsWith("/opengraph-image") &&
        !linkPath.startsWith("/twitter-image") &&
        !linkPath.startsWith("/manifest")
      ) {
        internalLinksToCheck.add(linkPath);
      }
    }

    if (issues.length > 0) {
      failCount++;
      console.log(`FAIL | ${routePath} | ${issues.join("; ")}`);
    } else if (warnings.length > 0) {
      warnCount++;
      console.log(`WARN | ${routePath} | ${warnings.join(", ")}`);
    } else {
      passCount++;
      console.log(`PASS | ${routePath}`);
    }
  }

  console.log(
    `\n=== Crawled Internal Link Check (${internalLinksToCheck.size} unique hrefs) ===`
  );
  let brokenLinks = 0;
  for (const linkPath of [...internalLinksToCheck].sort()) {
    const res = await fetch(`${baseUrl}${linkPath}`);
    if (res.status >= 400) {
      brokenLinks++;
      failCount++;
      console.log(`FAIL | HTTP ${res.status} | Broken internal link: ${linkPath}`);
    }
  }
  if (brokenLinks === 0) {
    console.log("PASS | Zero broken internal links (0 404s)");
  }

  console.log(
    `\nSummary: ${passCount} passed, ${warnCount} warnings, ${failCount} failed`
  );
  if (failCount > 0) process.exit(1);
}

run().catch((err) => {
  console.error("Audit script crashed:", err);
  process.exit(1);
});
