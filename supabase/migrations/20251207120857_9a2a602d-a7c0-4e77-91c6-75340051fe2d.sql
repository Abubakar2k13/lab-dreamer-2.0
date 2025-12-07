-- Drop the old view and recreate with SECURITY INVOKER
DROP VIEW IF EXISTS public.shared_templates_public;

CREATE VIEW public.shared_templates_public 
WITH (security_invoker = true) AS
SELECT 
  id,
  title,
  description,
  category,
  difficulty,
  duration,
  age_range,
  materials,
  steps,
  learning_objectives,
  expected_results,
  safety_notes,
  formulas,
  pre_validation,
  share_token,
  is_shared,
  created_at,
  updated_at
FROM public.saved_templates
WHERE is_shared = true;

-- Grant access to the view
GRANT SELECT ON public.shared_templates_public TO anon, authenticated;