import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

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

    const { title, category, description, materials, steps, expectedResults, formulas } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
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
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    // Parse AI response (remove markdown if present)
    let validation;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      validation = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);
    } catch (e) {
      console.error('Failed to parse AI response:', aiResponse);
      throw new Error('Failed to parse AI validation response');
    }

    return new Response(
      JSON.stringify({ validation }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in validate-experiment:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
