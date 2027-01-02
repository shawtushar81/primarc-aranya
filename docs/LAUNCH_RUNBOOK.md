# Primarc Aaranya Portal — Production Launch Runbook (Vercel)

## 1. Replace Pre-Launch Placeholders First
Run `npm run preflight` locally and replace every flagged entry inside `SITE_CONFIG` in `src/data/projectData.ts`:
- `domain` — your live HTTPS production domain (e.g., `https://your-live-domain.com`)
- `partnerCompanyName` — your registered marketing agency / brokerage name
- `wbreraAgentId` — your valid WBRERA Real Estate Agent registration ID
- `phoneDisplay` & `phoneHref` — active enquiry line
- `whatsappNumber` — country code + 10 digits, no `+` or spaces (e.g., `9198XXXXXXXX`)
- `email` — active DPDP opt-out & enquiry email address
- `youtubeWalkthroughId` — optional YouTube video ID once your on-site walkthrough is live
- Verify `PROJECT_DATA.address.geo` (`latitude`, `longitude`) against the exact Google Maps pin for `31/1, Narayan Chandra Chowdhury Road, Rathtala More, Kasba, Kolkata 700042`

Re-run `npm run preflight` until it prints `PASS`.

## 2. Database / Google Sheets Setup

### Option A: Google Sheets + Email Alerts (Zero-Cost Apps Script)
1. Create a Google Sheet and open **Extensions → Apps Script**.
2. Paste `scripts/google-apps-script-webhook.gs` and replace `ALERT_EMAIL` with your real sales inbox.
3. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Copy the generated `https://script.google.com/macros/s/.../exec` URL and set it as `LEAD_WEBHOOK_URL` in `.env.local` and Vercel.
   *(Note: `/api/lead` sends camelCase `sourcePage` and a nested `utm` object matching this script verbatim.)*

### Option B: Supabase (PostgreSQL)
1. Create a new Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql` once.
3. Confirm `public.leads` exists with **Row Level Security (RLS)** enabled and no public `anon` read/write policies.
4. Copy the project URL (`SUPABASE_URL`) and server-only `SUPABASE_SERVICE_ROLE_KEY` from **Settings → API**.

## 3. Vercel Environment Variables
Import the repository into Vercel and add the following variables under **Project Settings → Environment Variables** (Production & Preview as needed):

| Variable | Required? | Scope | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public | Canonical domain used for metadata & URLs |
| `NEXT_PUBLIC_GA4_ID` | Optional | Public | GA4 Measurement ID (`G-XXXXXXXXXX`) for `generate_lead` events |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional | Public | Meta Pixel ID for `PageView` and `Lead` events |
| `SUPABASE_URL` | Optional* | Server-only | Supabase project URL for `/api/lead` REST insert |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional* | Server-only | Never prefix with `NEXT_PUBLIC_`; never commit |
| `LEAD_WEBHOOK_URL` | Optional* | Server-only | CRM / Make / Zapier / Google Sheets Apps Script POST endpoint (4s timeout) |

\* Configure at least one persistence destination (`SUPABASE_*` or `LEAD_WEBHOOK_URL`) before running paid ad campaigns.

## 4. Custom Domain & Security Verification
1. In Vercel **Settings → Domains**, attach your apex domain and `www` redirect.
2. Confirm HTTPS certificate issuance and `NEXT_PUBLIC_SITE_URL` matches the primary domain exactly (no trailing slash).
3. After deploy, verify live endpoints:
   - `https://<your-domain>/sitemap.xml` returns `200` and excludes `/thank-you`
   - `https://<your-domain>/robots.txt` returns `200` and references your live sitemap URL
   - `https://<your-domain>/manifest.webmanifest`, `/icon`, `/apple-icon`, `/opengraph-image`, `/twitter-image` return `200`
   - Run `npm run test:lead -- https://<your-domain>` (delete the `[TEST] QA Lead` row from Supabase/CRM afterward)

## 5. Google Search Console & Indexing Checklist
1. Verify domain ownership in **Google Search Console** via DNS TXT record.
2. Submit `https://<your-domain>/sitemap.xml`.
3. Use **URL Inspection → Request Indexing** on priority URLs:
   - `/`
   - `/price-list`
   - `/floor-plans`
   - `/rera-specifications`
   - `/location`
   - `/review`
   - `/compare/primarc-aaranya-vs-primarc-aahana`
   - `/blog/luxury-projects-near-acropolis-mall-kasba`
4. Validate structured data on `/` and `/price-list` using **Google Rich Results Test** (`ApartmentComplex`, `FAQPage`, `BreadcrumbList`).
5. Confirm `/thank-you` reports `noindex, nofollow` (never index conversion confirmation pages).

## 6. Clone & Launch a New Kolkata Project
This repository is a multi-project white-label template driven by `src/config/`.

1. Scaffold a blank config file:
   ```bash
   npm run project:new -- <new-project-slug>
   ```
2. Fill every `TODO_REPLACE_*` entry inside `src/config/projects/<new-project-slug>.ts` using strictly verified WBRERA filings and developer documents.
3. Import and register it inside `PROJECT_REGISTRY` in `src/config/index.ts`.
4. Add project renders to `public/images/` and point `images.*` in the new config file to them.
5. Run the config-aware preflight check:
   ```bash
   NEXT_PUBLIC_PROJECT_SLUG=<new-project-slug> npm run preflight
   ```
6. Create a new Vercel project connected to this same repo and set:
   - `NEXT_PUBLIC_PROJECT_SLUG=<new-project-slug>`
   - `NEXT_PUBLIC_SITE_URL=https://<new-project-domain>`
   - `LEAD_WEBHOOK_URL` (the same multi-project Google Sheets webhook automatically creates a dedicated tab named `<new-project-slug>`!)
   - Optional `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (same `leads` table filters cleanly by `project_slug`)
   - Optional `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `INDEXNOW_KEY`
