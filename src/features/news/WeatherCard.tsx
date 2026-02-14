import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Droplets, Wind, Thermometer, MapPin, Loader2 } from "lucide-react";
import { fetchWeather, type WeatherData } from "@/lib/api/weatherService";
import { useUser } from "@/contexts/UserContext";

export const WeatherCard = () => {
    const { user } = useUser();
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isLiveData, setIsLiveData] = useState(true);

    useEffect(() => {
        const loadWeather = async () => {
            try {
                setLoading(true);
                const data = await fetchWeather(user?.location || "Coimbatore");
                setWeather(data);

                // Check if this is mock data by looking for the exact values
                if (data.temp === 28 && data.humidity === 45 && data.windSpeed === 5.2) {
                    setIsLiveData(false);
                } else {
                    setIsLiveData(true);
                }
                setError(null);
            } finally {
                setLoading(false);
            }
        };

        loadWeather();
    }, [user?.location]);

    if (loading) {
        return (
            <Card className="flex items-center justify-center p-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </Card>
        );
    }

    if (error || !weather) {
        return (
            <Card className="p-8 text-center">
                <p className="text-red-600 mb-2">⚠️ Failed to load weather</p>
                <p className="text-sm text-muted-foreground">{error}</p>
            </Card>
        );
    }

    const cardClassName = isLiveData
        ? "bg-gradient-to-br from-green-50 to-white overflow-hidden"
        : "bg-gradient-to-br from-green-50 to-white overflow-hidden border-2 border-dashed border-amber-300";

    return (
        <Card className={cardClassName}>
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-green-600" />
                        <span className="font-medium text-gray-700">{weather.city}</span>
                    </div>
                    <CardTitle className="text-sm font-normal text-muted-foreground">
                        {isLiveData ? "Today's Weather" : "Demo Weather"}
                    </CardTitle>
                </div>
                {!isLiveData && (
                    <p className="text-xs text-amber-600 mt-1">⚠️ Using demo data - Check API key</p>
                )}
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                            <Thermometer className="h-10 w-10 text-orange-500" />
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-gray-900">{weather.temp}°C</div>
                            <div className="text-sm text-muted-foreground capitalize">{weather.description}</div>
                        </div>
                    </div>
                    <Cloud className="h-16 w-16 text-gray-400 opacity-20" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-white/50 rounded-xl">
                        <Droplets className="h-5 w-5 text-blue-500" />
                        <div>
                            <div className="text-sm font-semibold text-gray-900">{weather.humidity}%</div>
                            <div className="text-xs text-muted-foreground">Humidity</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/50 rounded-xl">
                        <Wind className="h-5 w-5 text-gray-600" />
                        <div>
                            <div className="text-sm font-semibold text-gray-900">{weather.windSpeed} km/h</div>
                            <div className="text-xs text-muted-foreground">Wind Speed</div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
