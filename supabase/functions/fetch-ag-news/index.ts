import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');

// Sample sources for scraping (Simplified for demonstration)
const SOURCES = [
    { name: 'PIB Agriculture', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID= agriculture' },
    { name: 'Agri-Tech Connect', url: 'https://www.agritechconnect.in/' }
];

serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        if (!GEMINI_API_KEY) {
            throw new Error('GEMINI_API_KEY is not set');
        }

        console.log('Fetching news and preparing for Gemini processing...');

        // In a real production scenario, you would use a scraping library or a dedicated API.
        // Here we simulate the scraping by fetching raw HTML and passing snippets to Gemini.

        // For the sake of this implementation, we will fetch from a general search API or similar
        // to get live results, then use Gemini to "refine" and "categorize" them.

        // We'll use a public search or news API as a proxy for "scraping" the latest links.
        const newsResponse = await fetch(`https://gnews.io/api/v4/top-headlines?category=general&q=agriculture OR "farmer schemes"&lang=en&apikey=${Deno.env.get('GNEWS_API_KEY') || ''}`);
        const newsData = await newsResponse.json();

        const articles = newsData.articles || [];
        const context = articles.map((a: any) => `Title: ${a.title}\nDescription: ${a.description}\nURL: ${a.url}`).join('\n\n');

        // Use Gemini to process the news
        const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are an agricultural analyst. Analyze the following news items and categorize them into "Agri-Tech" and "Government Schemes". 
            Format the output as a JSON object with two arrays: "techNews" and "govSchemes".
            Each item in the arrays should have: title, description, url, source, and publishedAt.
            
            News items:
            ${context}
            
            ONLY return the JSON object. No markdown.`
                    }]
                }],
                generationConfig: {
                    response_mime_type: "application/json",
                }
            })
        });

        const geminiData = await geminiResponse.json();
        const result = JSON.parse(geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '{}');

        return new Response(JSON.stringify(result), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });

    } catch (error: any) {
        console.error('Error in fetch-ag-news:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to fetch news', details: error.message }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});
