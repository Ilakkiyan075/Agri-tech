// Quick test to verify API key is loaded
console.log('=== WEATHER API DEBUG ===');
console.log('API Key loaded:', import.meta.env.VITE_OPENWEATHER_API_KEY ? 'YES' : 'NO');
console.log('API Key (first 10 chars):', import.meta.env.VITE_OPENWEATHER_API_KEY?.substring(0, 10));
console.log('Full env check:', import.meta.env);
console.log('========================');

// Weather API Service using OpenWeatherMap
// Documentation: https://openweathermap.org/api

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

console.log('Weather Service - API_KEY status:', API_KEY ? `Loaded (${API_KEY.substring(0, 10)}...)` : 'NOT LOADED');

export interface WeatherData {
    temp: number;
    condition: string;
    description: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    city: string;
}

export const fetchWeather = async (location: string): Promise<WeatherData> => {
    console.log('[fetchWeather] Starting with location:', location);
    console.log('[fetchWeather] API_KEY exists:', !!API_KEY);

    if (!API_KEY) {
        console.warn('[fetchWeather] OpenWeather API key not found. Returning mock data.');
        return getMockWeather(location);
    }

    try {
        // Map of smaller cities to nearest major cities for fallback
        const cityFallbacks: Record<string, string> = {
            'rajapalayam': 'Madurai,IN',
            'coimbatore': 'Coimbatore,IN',
            'chennai': 'Chennai,IN',
            'bangalore': 'Bangalore,IN',
            'hyderabad': 'Hyderabad,IN',
            'mumbai': 'Mumbai,IN',
            'delhi': 'Delhi,IN',
            'pune': 'Pune,IN',
        };

        // Get the location to try, with country code for better results
        const inputLocation = (location || "Mumbai").toLowerCase().trim();
        let locationToTry = cityFallbacks[inputLocation] || location || "Mumbai,IN";

        console.log('[fetchWeather] Original location:', location);
        console.log('[fetchWeather] Trying location:', locationToTry);

        const url = `${BASE_URL}/weather?q=${encodeURIComponent(locationToTry)}&units=metric&appid=${API_KEY}`;
        console.log('[fetchWeather] Full URL (without key):', `${BASE_URL}/weather?q=${encodeURIComponent(locationToTry)}&units=metric&appid=***`);

        const response = await fetch(url);
        console.log('[fetchWeather] Response status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('[fetchWeather] Weather API error:', response.status, errorText);

            // If city not found (404), try fallback to nearest major city
            if (response.status === 404) {
                console.warn('[fetchWeather] City not found:', locationToTry);

                // Try a generic fallback to Mumbai if not already tried
                if (locationToTry !== 'Mumbai,IN') {
                    console.log('[fetchWeather] Trying fallback: Mumbai,IN');
                    const fallbackUrl = `${BASE_URL}/weather?q=Mumbai,IN&units=metric&appid=${API_KEY}`;
                    const fallbackResponse = await fetch(fallbackUrl);

                    if (fallbackResponse.ok) {
                        const fallbackData = await fallbackResponse.json();
                        console.log('[fetchWeather] ✅ Fallback successful! Using data for:', fallbackData.name);
                        return {
                            temp: Math.round(fallbackData.main.temp),
                            condition: fallbackData.weather[0].main,
                            description: fallbackData.weather[0].description,
                            icon: fallbackData.weather[0].icon,
                            humidity: fallbackData.main.humidity,
                            windSpeed: Math.round(fallbackData.wind.speed * 10) / 10,
                            city: `${fallbackData.name} (Near ${location || 'your area'})`
                        };
                    }
                }

                // If all else fails, return mock data
                console.warn('[fetchWeather] All attempts failed, using mock data');
                return getMockWeather(location);
            }

            throw new Error(`Weather API failed: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        console.log('[fetchWeather] ✅ SUCCESS! Weather data received for:', data.name);
        console.log('[fetchWeather] Temperature:', data.main.temp, 'Condition:', data.weather[0].main);

        return {
            temp: Math.round(data.main.temp),
            condition: data.weather[0].main,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed * 10) / 10,
            city: data.name
        };
    } catch (error) {
        console.error('[fetchWeather] ❌ Error fetching weather:', error);
        // Return mock data as final fallback
        console.warn('[fetchWeather] Returning mock data due to error');
        return getMockWeather(location);
    }
};

// Helper function for mock weather data
const getMockWeather = (location: string): WeatherData => {
    console.log('[getMockWeather] Returning mock data for:', location);
    return {
        temp: 28,
        condition: 'Partly Cloudy',
        description: 'partly cloudy',
        icon: '02d',
        humidity: 45,
        windSpeed: 5.2,
        city: location || 'Your Location'
    };
};
