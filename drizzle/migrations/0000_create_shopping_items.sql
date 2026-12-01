CREATE TABLE public.shopping_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 80),
  category text NOT NULL DEFAULT 'Other' CHECK (char_length(category) BETWEEN 1 AND 40),
  quantity text NOT NULL DEFAULT '1' CHECK (char_length(btrim(quantity)) BETWEEN 1 AND 30),
  notes text CHECK (notes IS NULL OR char_length(notes) <= 300),
  purchased boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX shopping_items_user_id_created_at_idx ON public.shopping_items (user_id, created_at);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.shopping_items TO authenticated;
GRANT ALL ON public.shopping_items TO service_role;

ALTER TABLE public.shopping_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "People can view their own shopping items" ON public.shopping_items
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "People can add their own shopping items" ON public.shopping_items
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "People can edit their own shopping items" ON public.shopping_items
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "People can delete their own shopping items" ON public.shopping_items
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER shopping_items_set_updated_at
  BEFORE UPDATE ON public.shopping_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();