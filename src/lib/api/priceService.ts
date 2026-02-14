// Price API Service using e-NAM API via Supabase Edge Function proxy for real-time data
// With fallback data for API errors

// API Documentation: https://enam.gov.in/web/guest/apis

import { supabase } from "@/integrations/supabase/client";

interface ENamResponse {
  data: {
    commodity: string;
    modal_price: string;
    unit: string;
    market: string;
    state: string;
    district: string;
    arrival_date: string;
    min_price: string;
    max_price: string;
  }[];
}

export interface CropPrice {
  id: string;
  name: string;
  unit: string;
  price: number;
  change: number;
  market: string;
  state: string;
  district: string;
  lastUpdated: string;
  minPrice: number;
  maxPrice: number;
  arrivalDate: string;
}

// Cache for storing previous prices to calculate change percentage
const priceCache = new Map<string, { price: number; timestamp: number }>();
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// Fallback data when API is unavailable (network error, Edge Function down, etc.)
const FALLBACK_CROP_PRICES: CropPrice[] = [
  // Cereals
  { id: '1', name: 'Rice', unit: 'Quintal', price: 2800, change: 2.5, market: 'Amritsar', state: 'Punjab', district: 'Amritsar', lastUpdated: new Date().toISOString(), minPrice: 2650, maxPrice: 2950, arrivalDate: new Date().toISOString() },
  { id: '2', name: 'Wheat', unit: 'Quintal', price: 2400, change: -1.2, market: 'Ludhiana', state: 'Punjab', district: 'Ludhiana', lastUpdated: new Date().toISOString(), minPrice: 2300, maxPrice: 2550, arrivalDate: new Date().toISOString() },
  { id: '3', name: 'Maize', unit: 'Quintal', price: 2100, change: 3.8, market: 'Bangalore', state: 'Karnataka', district: 'Bangalore Rural', lastUpdated: new Date().toISOString(), minPrice: 1950, maxPrice: 2250, arrivalDate: new Date().toISOString() },
  { id: '4', name: 'Bajra', unit: 'Quintal', price: 2200, change: 1.5, market: 'Jaipur', state: 'Rajasthan', district: 'Jaipur', lastUpdated: new Date().toISOString(), minPrice: 2050, maxPrice: 2350, arrivalDate: new Date().toISOString() },

  // Vegetables
  { id: '5', name: 'Tomato', unit: 'Quintal', price: 1200, change: -5.5, market: 'Pune', state: 'Maharashtra', district: 'Pune', lastUpdated: new Date().toISOString(), minPrice: 1000, maxPrice: 1400, arrivalDate: new Date().toISOString() },
  { id: '6', name: 'Onion', unit: 'Quintal', price: 1800, change: 8.2, market: 'Nashik', state: 'Maharashtra', district: 'Nashik', lastUpdated: new Date().toISOString(), minPrice: 1600, maxPrice: 2000, arrivalDate: new Date().toISOString() },
  { id: '7', name: 'Potato', unit: 'Quintal', price: 1500, change: -2.1, market: 'Agra', state: 'Uttar Pradesh', district: 'Agra', lastUpdated: new Date().toISOString(), minPrice: 1350, maxPrice: 1700, arrivalDate: new Date().toISOString() },
  { id: '8', name: 'Cabbage', unit: 'Quintal', price: 800, change: 4.3, market: 'Kolkata', state: 'West Bengal', district: 'Kolkata', lastUpdated: new Date().toISOString(), minPrice: 700, maxPrice: 950, arrivalDate: new Date().toISOString() },
  { id: '9', name: 'Cauliflower', unit: 'Quintal', price: 1100, change: -3.2, market: 'Kolkata', state: 'West Bengal', district: 'Kolkata', lastUpdated: new Date().toISOString(), minPrice: 950, maxPrice: 1250, arrivalDate: new Date().toISOString() },
  { id: '10', name: 'Brinjal', unit: 'Quintal', price: 900, change: 2.8, market: 'Hyderabad', state: 'Telangana', district: 'Hyderabad', lastUpdated: new Date().toISOString(), minPrice: 800, maxPrice: 1050, arrivalDate: new Date().toISOString() },
  { id: '11', name: 'Okra', unit: 'Quintal', price: 1300, change: 6.5, market: 'Mumbai', state: 'Maharashtra', district: 'Mumbai', lastUpdated: new Date().toISOString(), minPrice: 1150, maxPrice: 1450, arrivalDate: new Date().toISOString() },
  { id: '12', name: 'Carrot', unit: 'Quintal', price: 1400, change: -1.8, market: 'Delhi', state: 'Delhi', district: 'Central Delhi', lastUpdated: new Date().toISOString(), minPrice: 1250, maxPrice: 1600, arrivalDate: new Date().toISOString() },

  // Fruits
  { id: '13', name: 'Mango', unit: 'Quintal', price: 3500, change: 12.5, market: 'Ratnagiri', state: 'Maharashtra', district: 'Ratnagiri', lastUpdated: new Date().toISOString(), minPrice: 3200, maxPrice: 3850, arrivalDate: new Date().toISOString() },
  { id: '14', name: 'Banana', unit: 'Quintal', price: 2200, change: 3.2, market: 'Madurai', state: 'Tamil Nadu', district: 'Madurai', lastUpdated: new Date().toISOString(), minPrice: 2000, maxPrice: 2400, arrivalDate: new Date().toISOString() },
  { id: '15', name: 'Grapes', unit: 'Quintal', price: 4500, change: -4.5, market: 'Nashik', state: 'Maharashtra', district: 'Nashik', lastUpdated: new Date().toISOString(), minPrice: 4200, maxPrice: 4900, arrivalDate: new Date().toISOString() },
  { id: '16', name: 'Apple', unit: 'Quintal', price: 6000, change: 2.1, market: 'Shimla', state: 'Himachal Pradesh', district: 'Shimla', lastUpdated: new Date().toISOString(), minPrice: 5500, maxPrice: 6500, arrivalDate: new Date().toISOString() },

  // Pulses
  { id: '17', name: 'Arhar', unit: 'Quintal', price: 7500, change: 5.8, market: 'Indore', state: 'Madhya Pradesh', district: 'Indore', lastUpdated: new Date().toISOString(), minPrice: 7200, maxPrice: 7850, arrivalDate: new Date().toISOString() },
  { id: '18', name: 'Moong', unit: 'Quintal', price: 8200, change: -2.3, market: 'Jaipur', state: 'Rajasthan', district: 'Jaipur', lastUpdated: new Date().toISOString(), minPrice: 7900, maxPrice: 8550, arrivalDate: new Date().toISOString() },
  { id: '19', name: 'Chana', unit: 'Quintal', price: 5500, change: 4.2, market: 'Bhopal', state: 'Madhya Pradesh', district: 'Bhopal', lastUpdated: new Date().toISOString(), minPrice: 5200, maxPrice: 5850, arrivalDate: new Date().toISOString() },

  // Spices
  { id: '20', name: 'Turmeric', unit: 'Quintal', price: 9500, change: 7.3, market: 'Erode', state: 'Tamil Nadu', district: 'Erode', lastUpdated: new Date().toISOString(), minPrice: 9000, maxPrice: 10200, arrivalDate: new Date().toISOString() },
  { id: '21', name: 'Red Chilli', unit: 'Quintal', price: 12000, change: -3.5, market: 'Guntur', state: 'Andhra Pradesh', district: 'Guntur', lastUpdated: new Date().toISOString(), minPrice: 11500, maxPrice: 13000, arrivalDate: new Date().toISOString() },
];

export const fetchCropPrices = async (): Promise<CropPrice[]> => {
  try {
    console.log('[CropPrices] 🚀 Fetching via Supabase Edge Function proxy...');

    // Call Supabase Edge Function instead of direct e-NAM API (bypasses CORS)
    const { data, error } = await supabase.functions.invoke('fetch-crop-prices', {
      method: 'GET'
    });

    if (error) {
      console.error('[CropPrices] ❌ Edge Function error:', error);
      throw new Error(`Edge Function failed: ${error.message}`);
    }

    if (!data || !data.data || !Array.isArray(data.data) || data.data.length === 0) {
      console.warn('[CropPrices] ⚠️  Invalid or empty response from Edge Function');
      throw new Error('Invalid API response format');
    }

    console.log(`[CropPrices] ✅ Received ${data.data.length} REAL-TIME price records from e-NAM!`);

    // Process the API response
    return data.data.map((item: any, index: number) => {
      const price = parseFloat(item.modal_price) || 0;
      const minPrice = parseFloat(item.min_price) || price * 0.95;
      const maxPrice = parseFloat(item.max_price) || price * 1.05;

      const cacheKey = `${item.commodity}-${item.market}`;
      const cachedPrice = priceCache.get(cacheKey);

      // Calculate price change if we have previous data
      let change = 0;
      if (cachedPrice && (Date.now() - cachedPrice.timestamp) < CACHE_DURATION) {
        change = ((price - cachedPrice.price) / cachedPrice.price) * 100;
        change = parseFloat(change.toFixed(2)); // Round to 2 decimal places
      }

      // Update cache
      priceCache.set(cacheKey, { price, timestamp: Date.now() });

      return {
        id: `price-${index}-${Date.now()}`,
        name: item.commodity,
        unit: item.unit || 'Quintal',
        price,
        change,
        market: item.market,
        state: item.state,
        district: item.district,
        lastUpdated: new Date().toISOString(),
        minPrice,
        maxPrice,
        arrivalDate: item.arrival_date
      };
    });
  } catch (error) {
    console.error('[CropPrices] ❌ Error fetching crop prices:', error);
    console.warn('[CropPrices] 📊 Using fallback crop price data');
    // Return fallback data instead of throwing error
    return FALLBACK_CROP_PRICES;
  }
};

export const getMarkets = (prices: CropPrice[]): string[] => {
  const markets = new Set<string>();
  prices.forEach(price => {
    markets.add(price.market);
  });
  return Array.from(markets);
};

export const getCrops = (prices: CropPrice[]): string[] => {
  const crops = new Set<string>();
  prices.forEach(price => {
    crops.add(price.name);
  });
  return Array.from(crops);
};
