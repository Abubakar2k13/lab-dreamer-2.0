import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Rate limiting - 15 requests per minute per user
const RATE_LIMIT_MAX = 15;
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
const MAX_MATERIALS = 50;
const MAX_STEPS = 30;
const MAX_STRING_LENGTH = 1000;
const VALID_CATEGORIES = ['chemistry', 'physics', 'biology'];

function validateInput(data: unknown): { valid: boolean; error?: string } {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid request body' };
  }

  const { title, steps, category, materials, currentStep } = data as Record<string, unknown>;

  if (!title || typeof title !== 'string' || title.length > MAX_TITLE_LENGTH) {
    return { valid: false, error: 'Invalid title' };
  }

  if (typeof category !== 'string' || !VALID_CATEGORIES.includes(category)) {
    return { valid: false, error: 'Invalid category' };
  }

  if (!Array.isArray(steps) || steps.length > MAX_STEPS || steps.length === 0) {
    return { valid: false, error: 'Invalid steps' };
  }

  for (const step of steps) {
    if (typeof step !== 'string' || step.length > MAX_STRING_LENGTH) {
      return { valid: false, error: 'Invalid step item' };
    }
  }

  if (!Array.isArray(materials) || materials.length > MAX_MATERIALS) {
    return { valid: false, error: 'Invalid materials' };
  }

  for (const material of materials) {
    if (typeof material !== 'string' || material.length > MAX_STRING_LENGTH) {
      return { valid: false, error: 'Invalid material item' };
    }
  }

  if (!currentStep || typeof currentStep !== 'number' || currentStep < 1 || currentStep > steps.length) {
    return { valid: false, error: 'Invalid current step' };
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

    const { title, steps, category, materials, currentStep } = requestData;
    
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('API key not configured');
      return new Response(
        JSON.stringify({ error: 'Service configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create a detailed prompt for the current step visualization
    const stepsText = steps.map((step: string, idx: number) => 
      `${idx + 1}. ${step}`
    ).join('\n');

    const prompt = `Create a professional scientific laboratory demonstration image for this ${category} experiment titled "${title}".

Showing Step ${currentStep}: ${steps[currentStep - 1]}

Full experiment steps for context:
${stepsText}

Materials: ${materials.join(', ')}

Requirements:
- Professional laboratory setting
- Demonstrate step ${currentStep} clearly and realistically
- Show relevant scientific equipment and materials for this specific step
- Realistic, photographic quality
- Educational and professional presentation
- Clear focus on the action being performed in step ${currentStep}

Style: Photorealistic, professional educational science demonstration, well-lit laboratory environment`;

    // Use Lovable AI Gateway for image generation
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-image',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        modalities: ['image', 'text']
      }),
    });

    if (!response.ok) {
      console.error('AI Gateway error:', response.status);
      return new Response(
        JSON.stringify({ error: 'Image generation service unavailable' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();

    // Extract the image URL from the response
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    
    if (!imageUrl) {
      console.error('No image in response');
      return new Response(
        JSON.stringify({ error: 'Failed to generate image' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ imageUrl }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error('Error in generate-experiment-video:', error);
    return new Response(
      JSON.stringify({ error: 'An unexpected error occurred' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});
