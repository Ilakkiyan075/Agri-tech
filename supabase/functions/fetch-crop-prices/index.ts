import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ENamApiResponse {
    data: Array<{
        commodity: string;
        modal_price: string;
        unit: string;
        market: string;
        state: string;
        district: string;
        arrival_date: string;
        min_price: string;
        max_price: string;
    }>;
}

serve(async (req) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        console.log('Fetching crop prices from e-NAM API...');

        // Get current date in YYYY-MM-DD format
        const today = new Date().toISOString().split('T')[0];

        // Construct e-NAM API URL
        const eNamUrl = `https://enam.gov.in/web/guest/price-and-arrivals?p_p_id=priceandarrivals_WAR_eNAMReplicaPortlet&p_p_lifecycle=2&p_p_state=normal&p_p_mode=view&p_p_resource_id=fetchCropPrices&p_p_cacheability=cacheLevelPage&p_p_col_id=column-1&p_p_col_pos=1&p_p_col_count=2&_priceandarrivals_WAR_eNAMPortlet_date=${today}`;

        console.log('Fetching from e-NAM for date:', today);

        // Fetch data from e-NAM API
        const response = await fetch(eNamUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            }
        });

        if (!response.ok) {
            console.error('e-NAM API returned error:', response.status, response.statusText);
            throw new Error(`e-NAM API returned ${response.status}: ${response.statusText}`);
        }

        const data: ENamApiResponse = await response.json();

        console.log('Successfully fetched data from e-NAM');
        console.log('Number of price records:', data.data?.length || 0);

        // Validate response structure
        if (!data.data || !Array.isArray(data.data)) {
            console.error('Invalid response structure from e-NAM');
            throw new Error('Invalid API response format from e-NAM');
        }

        // Return the data with CORS headers
        return new Response(
            JSON.stringify(data),
            {
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json',
                },
                status: 200,
            }
        );

    } catch (error: any) {
        console.error('Error fetching crop prices:', error);

        return new Response(
            JSON.stringify({
                error: 'Failed to fetch crop prices from e-NAM',
                details: error.message,
                timestamp: new Date().toISOString()
            }),
            {
                status: 500,
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );
    }
});
