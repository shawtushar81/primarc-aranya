import fs from "node:fs";
import path from "node:path";

export function resolveProjectSlug(argv = process.argv.slice(2)) {
  const flag = argv.find((arg) => arg.startsWith("--project="));
  if (flag) return flag.split("=")[1].trim();
  return (process.env.NEXT_PUBLIC_PROJECT_SLUG || "primarc-aaranya").trim();
}

export function loadProjectConfigText(slug = resolveProjectSlug()) {
  const filePath = path.join(
    process.cwd(),
    "src",
    "config",
    "projects",
    `${slug}.ts`
  );
  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Project config file not found: ${filePath}. Check NEXT_PUBLIC_PROJECT_SLUG or run npm run project:new -- ${slug}.`
    );
  }
  return {
    slug,
    filePath,
    content: fs.readFileSync(filePath, "utf8"),
  };
}

export function extractStringField(content, key) {
  const re = new RegExp(`^\\s*${key}:\\s*"([^"]*)"`, "m");
  const match = content.match(re);
  return match ? match[1] : "";
}

export function extractBooleanField(content, key) {
  const re = new RegExp(`^\\s*${key}:\\s*(true|false)`, "m");
  const match = content.match(re);
  return match ? match[1] === "true" : false;
}
