import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Rate limiting - 10 requests per minute per user
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60000;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(userId: string): { allowed: boolean; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(userId);
  
  // Cleanup old entries
  if (rateLimitStore.size > 1000) {
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetAt < now) rateLimitStore.delete(key);
    }
  }
  
  if (!entry || entry.resetAt < now) {
    rateLimitStore.set(userId, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }
  
  if (entry.count >= RATE_LIMIT_MAX) {
    return { allowed: false, resetAt: entry.resetAt };
  }
  
  entry.count++;
  return { allowed: true, resetAt: entry.resetAt };
}

// Input validation
const MAX_TITLE_LENGTH = 200;
const MAX_DESCRIPTION_LENGTH = 2000;
const MAX_MATERIALS = 50;
const MAX_STEPS = 30;
const MAX_STRING_LENGTH = 1000;
const VALID_CATEGORIES = ['chemistry', 'physics', 'biology'];

function validateInput(data: unknown): { valid: boolean; error?: string } {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid request body' };
  }

  const { title, category, description, materials, steps, expectedResults, formulas } = data as Record<string, unknown>;

  if (!title || typeof title !== 'string' || title.length > MAX_TITLE_LENGTH) {
    return { valid: false, error: 'Invalid title' };
  }

  if (typeof category !== 'string' || !VALID_CATEGORIES.includes(category)) {
    return { valid: false, error: 'Invalid category' };
  }

  if (description && (typeof description !== 'string' || description.length > MAX_DESCRIPTION_LENGTH)) {
    return { valid: false, error: 'Invalid description' };
  }

  if (!Array.isArray(materials) || materials.length > MAX_MATERIALS) {
    return { valid: false, error: 'Invalid materials' };
  }

  for (const material of materials) {
    if (typeof material !== 'string' || material.length > MAX_STRING_LENGTH) {
      return { valid: false, error: 'Invalid material item' };
    }
  }

  if (!Array.isArray(steps) || steps.length > MAX_STEPS) {
    return { valid: false, error: 'Invalid steps' };
  }

  for (const step of steps) {
    if (typeof step !== 'string' || step.length > MAX_STRING_LENGTH) {
      return { valid: false, error: 'Invalid step item' };
    }
  }

  if (expectedResults && (typeof expectedResults !== 'string' || expectedResults.length > MAX_DESCRIPTION_LENGTH)) {
    return { valid: false, error: 'Invalid expected results' };
  }

  if (formulas && (!Array.isArray(formulas) || formulas.length > 20)) {
    return { valid: false, error: 'Invalid formulas' };
  }

  return { valid: true };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Authentication required' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid authentication' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check rate limit
    const rateLimit = checkRateLimit(user.id);
    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil((rateLimit.resetAt - Date.now()) / 1000);
      console.log(`Rate limit exceeded for user ${user.id}`);
      return new Response(
        JSON.stringify({ error: 'Too many requests. Please try again later.', retryAfter }),
        { 
          status: 429, 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json',
            'Retry-After': String(retryAfter)
          } 
        }
      );
    }

    const requestData = await req.json();
    
    // Validate input
    const validation = validateInput(requestData);
    if (!validation.valid) {
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { title, category, description, materials, steps, expectedResults, formulas } = requestData;
    
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('API key not configured');
      return new Response(
        JSON.stringify({ error: 'Service configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Construct detailed prompt for AI validation
    const prompt = `You are an expert scientist specializing in ${category} experiments. Analyze this experiment thoroughly:

Title: ${title}
Category: ${category}
Description: ${description}
Materials: ${materials.join(', ')}
Steps: ${steps.map((step: string, i: number) => `${i + 1}. ${step}`).join('\n')}
Expected Results: ${expectedResults}
${formulas && formulas.length > 0 ? `Formulas: ${formulas.join(', ')}` : ''}

Provide a comprehensive analysis in JSON format with the following structure:
{
  "isFeasible": boolean (true if experiment is scientifically possible),
  "safetyLevel": "safe" | "caution" | "dangerous",
  "scientificAccuracy": number (0-100, how scientifically accurate the experiment design is),
  "actualOutcome": "detailed description of what will actually happen when this experiment is performed",
  "comparedToExpected": "comparison between expected results and actual scientific outcome",
  "stepByStepPredictions": [
    "prediction for step 1",
    "prediction for step 2",
    ...
  ],
  "corrections": [
    "correction 1 if needed",
    "correction 2 if needed"
  ],
  "safetyWarnings": [
    "safety warning 1",
    "safety warning 2"
  ],
  "improvements": [
    "improvement suggestion 1",
    "improvement suggestion 2"
  ],
  "materialAnalysis": "analysis of whether materials are appropriate and available",
  "formulaValidation": "validation of formulas if provided, or suggest formulas if missing"
}

Be detailed, scientific, and educational in your analysis.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: 'You are an expert scientist who validates experimental designs and provides detailed scientific analysis. Always respond with valid JSON only, no markdown formatting.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      console.error('AI Gateway error:', response.status);
      return new Response(
        JSON.stringify({ error: 'Validation service unavailable' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    // Parse AI response (remove markdown if present)
    let validationResult;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      validationResult = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);
    } catch (e) {
      console.error('Failed to parse AI response');
      return new Response(
        JSON.stringify({ error: 'Failed to process validation' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ validation: validationResult }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in validate-experiment:', error);
    return new Response(
      JSON.stringify({ error: 'An unexpected error occurred' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
