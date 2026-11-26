CREATE TABLE public.ai_conversations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL,
 factory_id uuid NOT NULL REFERENCES public.factories(id) ON DELETE CASCADE,
 messages jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(messages) = 'array'),
 revision integer NOT NULL DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 deleted_at timestamptz,
 UNIQUE(user_id, factory_id)
);
GRANT SELECT ON public.ai_conversations TO authenticated;
GRANT ALL ON public.ai_conversations TO service_role;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
CREATE POLICY ai_conversation_owner_read ON public.ai_conversations FOR SELECT TO authenticated USING (
 user_id = auth.uid() AND deleted_at IS NULL AND (
 public.is_super_admin(auth.uid()) OR EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id=auth.uid() AND r.factory_id=ai_conversations.factory_id AND r.role IN ('admin','factory_owner'))
 )
);
CREATE INDEX ai_conversations_factory_idx ON public.ai_conversations(factory_id);
CREATE TABLE public.ai_access_blocks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 factory_id uuid NOT NULL REFERENCES public.factories(id) ON DELETE CASCADE,
 kind text NOT NULL CHECK (kind IN ('provider_denial','workspace_pause')),
 message text NOT NULL,
 status_code integer NOT NULL CHECK (status_code IN (402,403)),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 deleted_at timestamptz,
 UNIQUE(factory_id,kind)
);
GRANT ALL ON public.ai_access_blocks TO service_role;
ALTER TABLE public.ai_access_blocks ENABLE ROW LEVEL SECURITY;
CREATE INDEX ai_access_blocks_factory_idx ON public.ai_access_blocks(factory_id);
