// Price API Service using e-NAM API for real-time agricultural commodity prices

// API Documentation: https://enam.gov.in/web/guest/apis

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

export const fetchCropPrices = async (): Promise<CropPrice[]> => {
  try {
    // Get current date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    // Fetch data from e-NAM API
    const response = await fetch(
      `https://enam.gov.in/web/guest/price-and-arrivals?p_p_id=priceandarrivals_WAR_eNAMReplicaPortlet&p_p_lifecycle=2&p_p_state=normal&p_p_mode=view&p_p_resource_id=fetchCropPrices&p_p_cacheability=cacheLevelPage&p_p_col_id=column-1&p_p_col_pos=1&p_p_col_count=2&_priceandarrivals_WAR_eNAMPortlet_date=${today}`,
      {
        headers: {
          'Accept': 'application/json',
          'Referer': 'https://enam.gov.in/web/guest/price-and-arrivals'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data: ENamResponse = await response.json();

    if (!data.data || !Array.isArray(data.data)) {
      throw new Error('Invalid API response format');
    }

    // Process the API response
    return data.data.map((item, index) => {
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
    console.error('Error fetching crop prices:', error);
    throw new Error('Failed to fetch crop prices. Please try again later.');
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
