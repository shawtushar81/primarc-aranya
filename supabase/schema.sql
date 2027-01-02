-- Multi-Project Real Estate Lead Capture Table (Supabase / PostgreSQL)
-- Run this once in the Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_slug TEXT NOT NULL DEFAULT 'primarc-aaranya',
  project_name TEXT NOT NULL DEFAULT 'Primarc Aaranya',
  wbrera_number TEXT NOT NULL DEFAULT 'WBRERA/P/KOL/2026/005105',
  name TEXT NOT NULL CHECK (char_length(trim(name)) >= 2),
  phone TEXT NOT NULL CHECK (phone ~ '^[6-9][0-9]{9}$'),
  bhk TEXT NOT NULL,
  intent TEXT NOT NULL DEFAULT 'Brochure & Cost Sheet',
  source_page TEXT NOT NULL DEFAULT '/',
  utm_source TEXT DEFAULT '',
  utm_medium TEXT DEFAULT '',
  utm_campaign TEXT DEFAULT '',
  utm_term TEXT DEFAULT '',
  utm_content TEXT DEFAULT '',
  gclid TEXT DEFAULT '',
  fbclid TEXT DEFAULT '',
  landing_page TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Upgrade existing single-project installs safely:
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS project_slug TEXT NOT NULL DEFAULT 'primarc-aaranya';

-- Enable Row Level Security (no public anon read/write policies).
-- Inserts happen strictly server-side using SUPABASE_SERVICE_ROLE_KEY inside /api/lead.
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Operational indexes for multi-project querying
CREATE INDEX IF NOT EXISTS leads_project_created_idx ON public.leads (project_slug, created_at DESC);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_bhk_idx ON public.leads (bhk);
CREATE INDEX IF NOT EXISTS leads_utm_campaign_idx ON public.leads (utm_campaign) WHERE utm_campaign <> '';
