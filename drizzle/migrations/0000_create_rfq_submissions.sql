CREATE TABLE public.rfq_submissions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), variant text NOT NULL, language text NOT NULL DEFAULT 'de', name text NOT NULL, company text NOT NULL, email text NOT NULL, phone text NOT NULL DEFAULT '', country text NOT NULL, details jsonb NOT NULL DEFAULT '{}'::jsonb, attachments jsonb NOT NULL DEFAULT '[]'::jsonb, suspected_spam boolean NOT NULL DEFAULT false);
GRANT ALL ON public.rfq_submissions TO service_role;
REVOKE ALL ON public.rfq_submissions FROM anon, authenticated;
ALTER TABLE public.rfq_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX rfq_submissions_created_at_idx ON public.rfq_submissions (created_at DESC);