// Mock historical trend data for crop prices and yields
// In production, this would be replaced with real historical data from APIs or databases

export interface PriceTrendPoint {
    date: string;
    price: number;
    crop: string;
}

export interface YieldData {
    crop: string;
    yield: number; // in quintals per hectare
    unit: string;
    region: string;
    season: string;
}

// Generate realistic price trend data for the last 6 months
export const generatePriceTrends = (cropName: string, currentPrice: number): PriceTrendPoint[] => {
    const trends: PriceTrendPoint[] = [];
    const months = 6;
    const today = new Date();

    // Create somewhat realistic price fluctuations
    let basePrice = currentPrice * 0.85; // Start from 85% of current price

    for (let i = months; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);

        // Add some randomness to simulate market fluctuations
        const fluctuation = (Math.random() - 0.5) * 0.15; // ±7.5%
        const seasonalFactor = Math.sin((i / months) * Math.PI) * 0.1; // Seasonal variation

        const price = Math.round(basePrice * (1 + fluctuation + seasonalFactor));

        trends.push({
            date: date.toISOString().split('T')[0],
            price,
            crop: cropName
        });

        // Gradually increase base price to reach current price
        basePrice += (currentPrice - basePrice) / (i + 1);
    }

    return trends;
};

// Mock yield data for various crops
export const MOCK_YIELD_DATA: YieldData[] = [
    // Cereals
    { crop: "Rice", yield: 25, unit: "quintals/hectare", region: "Punjab", season: "Kharif" },
    { crop: "Wheat", yield: 32, unit: "quintals/hectare", region: "Punjab", season: "Rabi" },
    { crop: "Maize", yield: 28, unit: "quintals/hectare", region: "Karnataka", season: "Kharif" },
    { crop: "Bajra", yield: 15, unit: "quintals/hectare", region: "Rajasthan", season: "Kharif" },

    // Vegetables
    { crop: "Tomato", yield: 250, unit: "quintals/hectare", region: "Maharashtra", season: "All Year" },
    { crop: "Onion", yield: 200, unit: "quintals/hectare", region: "Maharashtra", season: "Rabi" },
    { crop: "Potato", yield: 220, unit: "quintals/hectare", region: "Uttar Pradesh", season: "Rabi" },
    { crop: "Cabbage", yield: 300, unit: "quintals/hectare", region: "West Bengal", season: "Winter" },
    { crop: "Cauliflower", yield: 180, unit: "quintals/hectare", region: "West Bengal", season: "Winter" },

    // Fruits
    { crop: "Mango", yield: 120, unit: "quintals/hectare", region: "Andhra Pradesh", season: "Summer" },
    { crop: "Banana", yield: 400, unit: "quintals/hectare", region: "Tamil Nadu", season: "All Year" },
    { crop: "Grapes", yield: 160, unit: "quintals/hectare", region: "Maharashtra", season: "Winter" },
    { crop: "Apple", yield: 100, unit: "quintals/hectare", region: "Himachal Pradesh", season: "Autumn" },

    // Pulses
    { crop: "Arhar", yield: 12, unit: "quintals/hectare", region: "Madhya Pradesh", season: "Kharif" },
    { crop: "Moong", yield: 8, unit: "quintals/hectare", region: "Rajasthan", season: "Kharif" },
    { crop: "Chana", yield: 14, unit: "quintals/hectare", region: "Madhya Pradesh", season: "Rabi" }
];

export const getYieldDataForCrop = (cropName: string): YieldData | undefined => {
    return MOCK_YIELD_DATA.find(
        data => data.crop.toLowerCase() === cropName.toLowerCase()
    );
};

export const getYieldDataByCategory = (crops: string[]): YieldData[] => {
    return crops
        .map(crop => getYieldDataForCrop(crop))
        .filter((data): data is YieldData => data !== undefined);
};

// Generate comparison data for multiple crops
export interface ComparisonData {
    crop: string;
    currentPrice: number;
    avgPrice: number;
    minPrice: number;
    maxPrice: number;
    priceChange: number;
    unit: string;
}

export const generateComparisonData = (
    crops: Array<{ name: string; price: number; unit: string; minPrice: number; maxPrice: number; change: number }>
): ComparisonData[] => {
    return crops.map(crop => ({
        crop: crop.name,
        currentPrice: crop.price,
        avgPrice: Math.round((crop.minPrice + crop.maxPrice) / 2),
        minPrice: crop.minPrice,
        maxPrice: crop.maxPrice,
        priceChange: crop.change,
        unit: crop.unit
    }));
};
