import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  console.log(`Received ${req.method} request to translate-text function`);
  
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestBody = await req.json();
    console.log('Request body:', requestBody);
    
    const { text, targetLanguage } = requestBody;
    
    console.log(`Translating text to ${targetLanguage}: ${text}`);

    // Simple translation mappings for common agricultural terms
    const translations = {
      'Tamil': {
        'Disease': 'நோய்',
        'Confidence': 'நம்பிக்கை',
        'Severity': 'தீவிரம்',
        'Symptoms': 'அறிகுறிகள்',
        'Description': 'விளக்கம்',
        'Natural Treatments': 'இயற்கை சிகிச்சைகள்',
        'Commercial Products': 'வணிக தயாரிப்புகள்',
        'Fertilizer Recommendations': 'உர பரிந்துரைகள்',
        'High': 'அதிக',
        'Medium': 'நடுத்தர',
        'Low': 'குறைந்த',
        'Northern Corn Leaf Blight': 'வடக்கு சோள இலை வீழ்ச்சி நோய்',
        'Gray Leaf Spot': 'சாம்பல் இலை புள்ளி நோய்',
        'Common Rust': 'பொதுவான துரு நோய்',
        'Corn/Maize': 'சோளம்',
        'Apply balanced NPK fertilizer': 'சமச்சீர் NPK உரம் பயன்படுத்துங்கள்',
        'Side-dress with nitrogen': 'நைட்ரஜன் உடன் பக்க ஆடை',
        'Use potassium-rich fertilizers': 'பொட்டாசியம் நிறைந்த உரங்களைப் பயன்படுத்துங்கள்'
      },
      'Hindi': {
        'Disease': 'रोग',
        'Confidence': 'विश्वास',
        'Severity': 'गंभीरता',
        'Symptoms': 'लक्षण',
        'Description': 'विवरण',
        'Natural Treatments': 'प्राकृतिक उपचार',
        'Commercial Products': 'वाणिज्यिक उत्पाद',
        'Fertilizer Recommendations': 'उर्वरक की सिफारिशें',
        'High': 'उच्च',
        'Medium': 'मध्यम',
        'Low': 'कम',
        'Northern Corn Leaf Blight': 'उत्तरी मक्का पत्ती झुलसा रोग',
        'Gray Leaf Spot': 'धूसर पत्ती धब्बा रोग',
        'Common Rust': 'सामान्य जंग रोग',
        'Corn/Maize': 'मक्का',
        'Apply balanced NPK fertilizer': 'संतुलित एनपीके उर्वरक लगाएं',
        'Side-dress with nitrogen': 'नाइट्रोजन के साथ साइड-ड्रेसिंग',
        'Use potassium-rich fertilizers': 'पोटेशियम युक्त उर्वरकों का उपयोग करें'
      }
    };

    let translatedText = text;
    
    if (translations[targetLanguage]) {
      const languageMap = translations[targetLanguage];
      
      // Apply translations
      for (const [english, translated] of Object.entries(languageMap)) {
        const regex = new RegExp(english, 'gi');
        translatedText = translatedText.replace(regex, translated);
      }
    }

    return new Response(JSON.stringify({ 
      translatedText,
      originalText: text,
      targetLanguage 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in translate-text:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Translation failed', 
        details: error.message 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});