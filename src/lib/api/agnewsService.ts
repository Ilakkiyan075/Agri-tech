import { supabase } from "@/integrations/supabase/client";

export interface NewsItem {
    title: string;
    description: string;
    url: string;
    source: string;
    publishedAt: string;
    image?: string;
}

export interface AgnewsData {
    techNews: NewsItem[];
    govSchemes: NewsItem[];
}

const GNEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY || '';

/**
 * Generate fallback agriculture & technology news
 */
const getFallbackTechNews = (): NewsItem[] => [
    {
        title: "AI-Powered Precision Farming Transforms Indian Agriculture",
        description: "Farmers across India are adopting AI-driven tools for crop monitoring, pest detection, and yield prediction. These technologies are leading to 30% improvements in productivity while reducing water usage by 25%.",
        url: "https://www.thebetterindia.com/agriculture/",
        source: "AgriTech India",
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop"
    },
    {
        title: "Drone Technology Revolutionizes Crop Spraying Across Rural India",
        description: "Agricultural drones are reducing pesticide costs by 30% while improving coverage and reducing environmental impact. Over 50,000 farmers have adopted drone technology in the past year.",
        url: "https://krishijagran.com/agripedia/",
        source: "Modern Farmer Magazine",
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop"
    },
    {
        title: "IoT Sensors Transform Irrigation Management for Small Farmers",
        description: "Smart sensors monitor soil moisture levels in real-time, optimizing water usage and conserving precious resources. Farmers report 40% reduction in water consumption with IoT-enabled irrigation systems.",
        url: "https://www.agriwelfare.gov.in/",
        source: "Farm Tech Weekly",
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop"
    },
    {
        title: "Organic Farming Sees 35% Growth in India This Year",
        description: "Sustainable and organic farming practices are gaining popularity as consumers demand chemical-free produce. Organic farmers are achieving 20% better margins compared to conventional farming.",
        url: "https://www.thebetterindia.com/agriculture/",
        source: "Agriculture Today",
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop"
    },
    {
        title: "Climate-Resilient Crop Varieties Help Farmers Combat Climate Change",
        description: "New drought and flood-resistant crop varieties developed by ICAR are helping farmers adapt to changing climate patterns. These varieties show 25% better yields under stress conditions.",
        url: "https://www.agriwelfare.gov.in/",
        source: "Indian Agriculture Research",
        publishedAt: new Date(Date.now() - 18000000).toISOString(),
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop"
    },
    {
        title: "Vertical Farming Gains Traction in Urban India",
        description: "Indoor vertical farms are producing fresh vegetables year-round using 95% less water and no pesticides. Urban farming startups have raised over ₹500 crore in funding this year.",
        url: "https://www.thebetterindia.com/agriculture/",
        source: "Urban Agriculture Magazine",
        publishedAt: new Date(Date.now() - 21600000).toISOString(),
        image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop"
    },
    {
        title: "Blockchain Technology Ensures Fair Prices for Farmers",
        description: "Blockchain-based supply chain platforms are connecting farmers directly with buyers, eliminating middlemen and ensuring transparent pricing. Farmers report 15% increase in income.",
        url: "https://krishijagran.com/agripedia/",
        source: "Digital Agriculture",
        publishedAt: new Date(Date.now() - 25200000).toISOString(),
        image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop"
    },
    {
        title: "Solar-Powered Irrigation Pumps Transform Rural Farming",
        description: "Government subsidies for solar pumps have led to installation of over 2 lakh units. Farmers save ₹30,000 annually on electricity costs while ensuring reliable irrigation.",
        url: "https://www.agriwelfare.gov.in/",
        source: "Renewable Agriculture",
        publishedAt: new Date(Date.now() - 28800000).toISOString(),
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop"
    },
    {
        title: "Mobile Apps Provide Real-Time Market Prices to Farmers",
        description: "Agricultural apps are empowering farmers with real-time market information, weather forecasts, and expert advice. Over 10 million farmers now use mobile apps for farming decisions.",
        url: "https://krishijagran.com/agripedia/",
        source: "AgriTech News",
        publishedAt: new Date(Date.now() - 32400000).toISOString(),
        image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&h=600&fit=crop"
    },
    {
        title: "Hydroponics Farming Emerges as Sustainable Alternative",
        description: "Soil-less farming using hydroponics is gaining popularity in water-scarce regions. Hydroponic farms use 90% less water and produce crops 30% faster than traditional methods.",
        url: "https://www.thebetterindia.com/agriculture/",
        source: "Sustainable Farming Today",
        publishedAt: new Date(Date.now() - 36000000).toISOString(),
        image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop"
    }
];

/**
 * Generate fallback government schemes news
 */
const getFallbackGovSchemes = (): NewsItem[] => [
    {
        title: "PM-KISAN: Direct Income Support Reaches 11 Crore Farmers",
        description: "The Pradhan Mantri Kisan Samman Nidhi provides ₹6,000 per year in three equal installments to all landholding farmer families. Over ₹2.8 lakh crore has been disbursed since launch.",
        url: "https://pmkisan.gov.in/",
        source: "Ministry of Agriculture",
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop"
    },
    {
        title: "Pradhan Mantri Fasal Bima Yojana Covers 5.5 Crore Farmers",
        description: "Comprehensive crop insurance coverage against natural calamities, pests, and diseases at subsidized premium rates. Claims worth ₹1.3 lakh crore paid to farmers.",
        url: "https://pmfby.gov.in/",
        source: "Government of India",
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop"
    },
    {
        title: "Kisan Credit Card Scheme Provides Easy Agricultural Credit",
        description: "KCC offers farmers easy access to credit for agricultural needs with minimal interest rates. Over 7 crore active KCC holders with credit limit up to ₹3 lakh without collateral.",
        url: "https://www.nabard.org/",
        source: "NABARD",
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop"
    },
    {
        title: "Soil Health Card Scheme Benefits 22 Crore Farmers",
        description: "Free soil testing and nutrient management advice to optimize fertilizer use and improve crop yields. Farmers report 10% increase in productivity with soil health cards.",
        url: "https://soilhealth.dac.gov.in/",
        source: "Department of Agriculture",
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&h=600&fit=crop"
    },
    {
        title: "PM Kusum Scheme: Solar Pumps for Sustainable Irrigation",
        description: "Government provides 60% subsidy for solar pumps and grid-connected solar power plants. Target to install 30 lakh solar pumps by 2026, benefiting farmers with free daytime power.",
        url: "https://mnre.gov.in/",
        source: "Ministry of New & Renewable Energy",
        publishedAt: new Date(Date.now() - 18000000).toISOString(),
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop"
    },
    {
        title: "National Agriculture Market (e-NAM) Connects 1.77 Crore Farmers",
        description: "Online trading platform integrates 1,361 mandis across India, ensuring transparent price discovery and better market access for farmers. Trade volume exceeds ₹2.5 lakh crore.",
        url: "https://www.enam.gov.in/",
        source: "Ministry of Agriculture",
        publishedAt: new Date(Date.now() - 21600000).toISOString(),
        image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&h=600&fit=crop"
    },
    {
        title: "Paramparagat Krishi Vikas Yojana Promotes Organic Farming",
        description: "PKVY provides ₹50,000 per hectare for 3 years to farmers adopting organic farming. Over 10 lakh hectares brought under organic cultivation through this scheme.",
        url: "https://www.agriwelfare.gov.in/",
        source: "Department of Agriculture",
        publishedAt: new Date(Date.now() - 25200000).toISOString(),
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop"
    },
    {
        title: "Rashtriya Krishi Vikas Yojana Strengthens Agriculture Infrastructure",
        description: "RKVY provides financial assistance to states for agriculture development projects. ₹1 lakh crore allocated for improving irrigation, mechanization, and post-harvest infrastructure.",
        url: "https://rkvy.nic.in/",
        source: "Ministry of Agriculture",
        publishedAt: new Date(Date.now() - 28800000).toISOString(),
        image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop"
    },
    {
        title: "Pradhan Mantri Krishi Sinchai Yojana Expands Irrigation Coverage",
        description: "PMKSY aims to provide irrigation access to every farm. Micro-irrigation subsidy up to 55% for small farmers. Target to cover additional 2 crore hectares under irrigation.",
        url: "https://pmksy.gov.in/",
        source: "Department of Water Resources",
        publishedAt: new Date(Date.now() - 32400000).toISOString(),
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop"
    },
    {
        title: "Sub-Mission on Agricultural Mechanization Boosts Farm Productivity",
        description: "SMAM provides 40-50% subsidy on farm machinery and equipment. Custom Hiring Centers established to provide affordable access to modern agricultural machinery for small farmers.",
        url: "https://agrimachinery.nic.in/",
        source: "Ministry of Agriculture",
        publishedAt: new Date(Date.now() - 36000000).toISOString(),
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop"
    }
];

/**
 * Fetch real-time agricultural news from GNews API with fallback
 */
export const fetchLiveAgnews = async (): Promise<AgnewsData> => {
    console.log('[Agnews] 🚀 Starting news fetch...');
    console.log('[Agnews] API key exists:', !!GNEWS_API_KEY);

    try {
        if (!GNEWS_API_KEY) {
            console.warn('[Agnews] ⚠️  No API key, using fallback data');
            return {
                techNews: getFallbackTechNews(),
                govSchemes: getFallbackGovSchemes()
            };
        }

        console.log('[Agnews] Fetching from GNews API...');

        const [agriTechResp, schemesResp, generalAgriResp] = await Promise.all([
            fetch(`https://gnews.io/api/v4/search?q=(agriculture OR farming) AND (technology OR innovation OR AI OR drone OR IoT OR digital) india&lang=en&max=10&apikey=${GNEWS_API_KEY}`),
            fetch(`https://gnews.io/api/v4/search?q="farmer schemes" india OR "PM-KISAN" OR "agricultural subsidy" OR "crop insurance" OR "government scheme"&lang=en&max=10&apikey=${GNEWS_API_KEY}`),
            fetch(`https://gnews.io/api/v4/search?q=(agriculture OR farming OR crop) AND (market OR price OR organic OR sustainable OR climate OR harvest OR technique) india&lang=en&max=10&apikey=${GNEWS_API_KEY}`)
        ]);

        console.log('[Agnews] Response statuses:', {
            agriTech: agriTechResp.status,
            schemes: schemesResp.status,
            general: generalAgriResp.status
        });

        // If any request fails (403, 429, etc.), use fallback
        if (!agriTechResp.ok || !schemesResp.ok || !generalAgriResp.ok) {
            console.warn('[Agnews] ⚠️  API request failed, using fallback data');
            return {
                techNews: getFallbackTechNews(),
                govSchemes: getFallbackGovSchemes()
            };
        }

        const [agriTechData, schemesData, generalAgriData] = await Promise.all([
            agriTechResp.json(),
            schemesResp.json(),
            generalAgriResp.json()
        ]);

        console.log('[Agnews] Raw API counts:', {
            agriTech: agriTechData.articles?.length || 0,
            schemes: schemesData.articles?.length || 0,
            general: generalAgriData.articles?.length || 0
        });

        // Combine tech + general news
        const techNewsArticles = [
            ...(agriTechData.articles || []),
            ...(generalAgriData.articles || [])
        ];

        const techNews: NewsItem[] = techNewsArticles.map((article: any) => ({
            title: article.title,
            description: article.description || article.content?.substring(0, 150) + '...',
            url: article.url,
            source: article.source.name,
            publishedAt: article.publishedAt,
            image: article.image
        }));

        const govSchemes: NewsItem[] = (schemesData.articles || []).map((article: any) => ({
            title: article.title,
            description: article.description || article.content?.substring(0, 150) + '...',
            url: article.url,
            source: article.source.name,
            publishedAt: article.publishedAt,
            image: article.image
        }));

        // If we got data from API, use it; otherwise use fallback
        const finalTechNews = techNews.length > 0 ? techNews : getFallbackTechNews();
        const finalGovSchemes = govSchemes.length > 0 ? govSchemes : getFallbackGovSchemes();

        console.log('[Agnews] ✅ Returning:', {
            techNews: finalTechNews.length,
            govSchemes: finalGovSchemes.length,
            total: finalTechNews.length + finalGovSchemes.length
        });

        return {
            techNews: finalTechNews,
            govSchemes: finalGovSchemes
        };

    } catch (error) {
        console.error('[Agnews] ❌ Error:', error);
        console.log('[Agnews] Using fallback data due to error');

        return {
            techNews: getFallbackTechNews(),
            govSchemes: getFallbackGovSchemes()
        };
    }
};
