-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create saved_templates table for personal favorites
CREATE TABLE public.saved_templates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('chemistry', 'physics', 'biology')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  duration TEXT NOT NULL,
  age_range TEXT NOT NULL,
  learning_objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
  materials JSONB NOT NULL DEFAULT '[]'::jsonb,
  steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  expected_results TEXT NOT NULL,
  formulas JSONB DEFAULT '[]'::jsonb,
  safety_notes TEXT NOT NULL,
  pre_validation JSONB NOT NULL,
  is_shared BOOLEAN NOT NULL DEFAULT false,
  share_token TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.saved_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own templates"
ON public.saved_templates
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own templates"
ON public.saved_templates
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own templates"
ON public.saved_templates
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own templates"
ON public.saved_templates
FOR DELETE
USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view shared templates"
ON public.saved_templates
FOR SELECT
USING (is_shared = true);

-- Trigger for updated_at
CREATE TRIGGER update_saved_templates_updated_at
BEFORE UPDATE ON public.saved_templates
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Index for share tokens
CREATE INDEX idx_saved_templates_share_token ON public.saved_templates(share_token) WHERE share_token IS NOT NULL;

-- Index for user_id
CREATE INDEX idx_saved_templates_user_id ON public.saved_templates(user_id);