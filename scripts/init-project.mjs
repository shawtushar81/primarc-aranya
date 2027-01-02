import fs from "node:fs";
import path from "node:path";

const slug = (process.argv[2] || "").trim();

if (!slug) {
  console.error("Usage: npm run project:new -- <project-slug>");
  process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error(
    `Invalid slug "${slug}". Use lowercase kebab-case (e.g., godrej-blue, merlin-niyasa).`
  );
  process.exit(1);
}

const templatePath = path.join(
  process.cwd(),
  "src",
  "config",
  "projects",
  "_template.ts"
);
const targetPath = path.join(
  process.cwd(),
  "src",
  "config",
  "projects",
  `${slug}.ts`
);

if (!fs.existsSync(templatePath)) {
  console.error(`Template not found at ${templatePath}`);
  process.exit(1);
}

if (fs.existsSync(targetPath)) {
  console.error(`Project config already exists: ${targetPath}`);
  process.exit(1);
}

const constName =
  slug.replace(/-/g, "_").toUpperCase() + "_CONFIG";

const template = fs
  .readFileSync(templatePath, "utf8")
  .replace(/TEMPLATE_PROJECT_CONFIG/g, constName)
  .replace(/TODO_REPLACE_SLUG/g, slug);

fs.writeFileSync(targetPath, template, "utf8");

console.log(`
Created new project config: src/config/projects/${slug}.ts

Next steps to launch "${slug}":
1. Fill every TODO_REPLACE_* field in src/config/projects/${slug}.ts with strictly verified WBRERA data.
2. Register ${constName} in src/config/index.ts:
     import { ${constName} } from "@/config/projects/${slug}";
     // Add inside PROJECT_REGISTRY:
     [${constName}.slug]: ${constName},
3. Add project images into public/images/ and update the \`images\` paths inside src/config/projects/${slug}.ts.
4. Run preflight check:
     NEXT_PUBLIC_PROJECT_SLUG=${slug} npm run preflight
5. Connect a new Vercel project to this repo and set:
     NEXT_PUBLIC_PROJECT_SLUG=${slug}
     NEXT_PUBLIC_SITE_URL=https://<your-live-domain>
     LEAD_WEBHOOK_URL=<your-apps-script-or-crm-url>
`);
