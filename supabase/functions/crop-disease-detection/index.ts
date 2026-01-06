import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64, imageBase64List, cropHint } = await req.json();

    // Initialize Supabase client early
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log('Analyzing crop disease with OpenAI gpt-4o...');

    if (!openAIApiKey) {
      throw new Error('OPENAI_API_KEY is not set');
    }

    // Build image inputs (support multi-image)
    const imageInputs: any[] = Array.isArray(imageBase64List) && imageBase64List.length > 0
      ? imageBase64List.map((img: string) => ({
        type: 'image_url',
        image_url: { url: img }
      }))
      : [{ type: 'image_url', image_url: { url: imageBase64 } }];

    // Analyze image(s) with OpenAI Vision API
    const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `You are an advanced agricultural AI specialist with PhD-level expertise in plant pathology.
            
            YOUR TASK:
            Analyze the provided image(s) of a plant/crop to identify potential diseases, pests, or deficiencies.
            
            OUTPUT FORMAT (JSON ONLY):
            {
              "disease": "Name of the disease or 'Healthy' or 'Unknown'",
              "confidence": 0-100 (integer),
              "severity": "Low" | "Medium" | "High",
              "crop_type": "Identified crop name (e.g., Tomato, Wheat)",
              "symptoms": ["List", "of", "visible", "symptoms"],
              "description": "Brief description of the diagnosis.",
              "fertilizer_recommendations": ["Recommendation 1", "Recommendation 2"],
              "natural_treatments": [
                 {
                    "treatment_name": "Name",
                    "ingredients": ["x", "y"],
                    "instructions": "How to apply",
                    "effectiveness_rating": 1-5,
                    "application_frequency": "e.g., Weekly"
                 }
              ],
              "commercial_products": [
                  {
                      "product_name": "Name",
                      "brand": "Brand",
                      "price_inr": 100,
                      "volume_size": "500ml",
                      "effectiveness_rating": 1-5,
                      "amazon_link": "#",
                      "flipkart_link": "#",
                      "bigbasket_link": "#"
                  }
              ]
            }
            
            IMPORTANT:
            - If the image is unclear or not a plant, set disease to 'Unknown' and confidence to low.
            - Provide actionable natural treatments and real commercial products available in India if possible.
            - Be strictly JSON. No markdown fencing if possible, but I will parse it out.
            `
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Analyze this crop. ${cropHint ? 'User hint: ' + cropHint : ''}`
              },
              ...imageInputs
            ]
          }
        ],
        max_tokens: 1500,
        temperature: 0.2, // Low temperature for consistent output
        response_format: { type: "json_object" } // Enforce JSON mode
      }),
    });

    const openAIData = await openAIResponse.json();

    if (openAIData.error) {
      console.error("OpenAI Error:", openAIData.error);
      throw new Error(`OpenAI API Error: ${openAIData.error.message}`);
    }

    const content = openAIData.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error("No content received from OpenAI");
    }

    let analysisResult;
    try {
      analysisResult = JSON.parse(content);
    } catch (e) {
      console.error("Failed to parse JSON", content);
      throw new Error("Invalid JSON response from model");
    }

    // Normalize result
    analysisResult.confidence = analysisResult.confidence || 0;
    analysisResult.symptoms = analysisResult.symptoms || [];
    analysisResult.natural_treatments = analysisResult.natural_treatments || [];
    analysisResult.commercial_products = analysisResult.commercial_products || [];

    // Store in DB (Best effort, don't fail request if DB write fails)
    try {
      const { data: savedAnalysis } = await supabase
        .from('crop_analyses')
        .insert({
          image_url: 'base64_placeholder', // Ideally we upload to storage, but skipping for now
          confidence_score: analysisResult.confidence,
          severity: analysisResult.severity,
          analysis_result: analysisResult
        })
        .select()
        .single();

      if (savedAnalysis) {
        analysisResult.analysis_id = savedAnalysis.id;
      }
    } catch (dbError) {
      console.error("DB Save Error:", dbError);
    }

    return new Response(JSON.stringify(analysisResult), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error('Error in crop-disease-detection:', error);

    // Construct a fallback/error response structure that the frontend expects
    // But mark it as an error so frontend can handle it gracefully if needed
    // Or just return 500

    return new Response(
      JSON.stringify({
        error: 'Analysis failed',
        details: error.message
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});