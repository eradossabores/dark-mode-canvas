ALTER TABLE public.ai_conversations ADD COLUMN responding boolean NOT NULL DEFAULT false;
ALTER TABLE public.ai_conversations ADD COLUMN responding_since timestamptz;
