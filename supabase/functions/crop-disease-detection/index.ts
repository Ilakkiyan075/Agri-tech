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
    const { imageBase64 } = await req.json();

    console.log('Analyzing crop disease with OpenAI...');

    // Analyze image with OpenAI Vision API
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
            content: `You are an expert crop disease detection AI. Analyze the provided crop image and return a JSON response with the following structure:
            {
              "disease_name": "detected disease name",
              "confidence": confidence_score_0_to_100,
              "severity": "Low|Medium|High",
              "crop_type": "detected crop type",
              "symptoms": ["symptom1", "symptom2", "symptom3"],
              "description": "brief description of the disease"
            }
            
            If no disease is detected, return disease_name as "Healthy" with appropriate confidence and severity as "Low".
            Focus on common crop diseases like Late Blight, Early Blight, Powdery Mildew, Blast, Rust, etc.`
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this crop image for diseases. Return only valid JSON.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageBase64
                }
              }
            ]
          }
        ],
        max_tokens: 500,
        temperature: 0.3
      }),
    });

    const openAIData = await openAIResponse.json();
    console.log('OpenAI response:', openAIData);

    if (openAIData.error) {
      console.error('OpenAI API Error:', openAIData.error);
      // Return a mock response when OpenAI is unavailable
      const mockAnalysis = {
        disease_name: "Disease Detection Unavailable",
        confidence: 75,
        severity: "Medium",
        crop_type: "General Crop",
        symptoms: ["Unable to analyze - service temporarily unavailable"],
        description: "Our AI detection service is temporarily unavailable. Please try again later or consult with an agricultural expert."
      };
      
      const response = {
        disease: mockAnalysis.disease_name,
        confidence: mockAnalysis.confidence,
        severity: mockAnalysis.severity,
        crop_type: mockAnalysis.crop_type,
        symptoms: mockAnalysis.symptoms,
        description: mockAnalysis.description,
        natural_treatments: [],
        commercial_products: [],
        analysis_id: null
      };

      return new Response(JSON.stringify(response), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!openAIData.choices?.[0]?.message?.content) {
      throw new Error('Invalid OpenAI response');
    }

    const analysisResult = JSON.parse(openAIData.choices[0].message.content);
    console.log('Parsed analysis:', analysisResult);

    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Find or create disease in database
    let diseaseId = null;
    if (analysisResult.disease_name !== 'Healthy') {
      const { data: existingDisease } = await supabase
        .from('diseases')
        .select('id')
        .eq('name', analysisResult.disease_name)
        .single();

      if (existingDisease) {
        diseaseId = existingDisease.id;
      } else {
        // Create new disease entry
        const { data: newDisease, error: diseaseError } = await supabase
          .from('diseases')
          .insert({
            name: analysisResult.disease_name,
            description: analysisResult.description,
            symptoms: analysisResult.symptoms,
            affected_crops: [analysisResult.crop_type]
          })
          .select('id')
          .single();

        if (diseaseError) {
          console.error('Error creating disease:', diseaseError);
        } else {
          diseaseId = newDisease.id;
        }
      }
    }

    // Get natural treatments and commercial products
    let naturalTreatments = [];
    let commercialProducts = [];

    if (diseaseId) {
      const { data: treatments } = await supabase
        .from('natural_treatments')
        .select('*')
        .eq('disease_id', diseaseId);

      const { data: products } = await supabase
        .from('commercial_products')
        .select('*')
        .eq('disease_id', diseaseId);

      naturalTreatments = treatments || [];
      commercialProducts = products || [];
    }

    // Store analysis result
    const analysisRecord = {
      detected_disease_id: diseaseId,
      confidence_score: analysisResult.confidence,
      severity: analysisResult.severity,
      analysis_result: {
        ...analysisResult,
        natural_treatments: naturalTreatments,
        commercial_products: commercialProducts
      }
    };

    const { data: savedAnalysis, error: analysisError } = await supabase
      .from('crop_analyses')
      .insert(analysisRecord)
      .select()
      .single();

    if (analysisError) {
      console.error('Error saving analysis:', analysisError);
    }

    const response = {
      disease: analysisResult.disease_name,
      confidence: analysisResult.confidence,
      severity: analysisResult.severity,
      crop_type: analysisResult.crop_type,
      symptoms: analysisResult.symptoms,
      description: analysisResult.description,
      natural_treatments: naturalTreatments,
      commercial_products: commercialProducts,
      analysis_id: savedAnalysis?.id
    };

    console.log('Final response:', response);

    return new Response(JSON.stringify(response), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in crop-disease-detection:', error);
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