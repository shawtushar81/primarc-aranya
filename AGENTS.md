# Project Guardrails: Primarc Aaranya Website

## Verified Facts (STRICT — NEVER HALLUCINATE)
- Project Name: Primarc Aaranya (also searched as "Primarc Aranya")
- Developer: Primarc Projects (Primarc Group)
- WBRERA Registration: WBRERA/P/KOL/2026/005105
- Site Address: 31/1, Narayan Chandra Chowdhury Road, Rathtala More, Bosepukur, Ward No. 91, Kasba, Kolkata, West Bengal 700042
- Status: New Launch (December 2026) | Possession: November 2032
- Scale: G+23 Storeys, 275 Apartments, 1 Phase
- Configurations: 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, 5 BHK
- Pricing: "Price on Request" (NEVER invent rupee figures unless explicitly added to `src/data/projectData.ts`)
- Discrepancy Handling: Note transparently that portals list 5.25–9.26 acres and 2–4 towers; advise verifying final sanctioned figures on WBRERA.
- NEVER mix data from Primarc Aahana (WBRERA/P/KOL/2026/004104, 30 units) or scraped Mumbai listings (P52000054344, Byculla/BKC) or wrong pin code 713403.

## Design & Technical Standards
- Stack: Next.js App Router, TypeScript, Tailwind CSS, SSG-first.
- Palette: Forest Green (#133128), Limestone (#F7F5F0), Champagne Gold (#B89552), Charcoal (#1C1C1C).
- Typography: Cormorant Garamond (headings) + Plus Jakarta Sans (body).
- Compliance: Every page footer must include an "Authorized Marketing Partner / Independent Information Portal" disclaimer and placeholder for WBRERA Agent ID.
- SEO: Every page must export unique `generateMetadata()`, semantic H1–H3 hierarchy, internal links to sibling pages, and JSON-LD schema.
