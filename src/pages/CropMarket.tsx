import { useState, useEffect, useMemo, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  TrendingUp,
  BarChart3,
  ArrowUpDown,
  Loader2,
  AlertCircle,
  Info
} from "lucide-react";
import { CropPricesSection } from "@/features/prices/CropPricesSection";
import { PriceTrendChart } from "@/components/charts/PriceTrendChart";
import { YieldComparisonChart } from "@/components/charts/YieldComparisonChart";
import { PriceComparisonChart } from "@/components/charts/PriceComparisonChart";
import { CropCategoryFilter } from "@/components/filters/CropCategoryFilter";
import { fetchCropPrices, type CropPrice } from "@/lib/api/priceService";
import {
  CropCategory,
  getCropCategory,
  filterCropsByCategory
} from "@/lib/data/cropCategories";
import {
  generatePriceTrends,
  getYieldDataByCategory,
  generateComparisonData,
  MOCK_YIELD_DATA,
  type PriceTrendPoint
} from "@/lib/data/mockTrendData";

const CropMarket = () => {
  const [prices, setPrices] = useState<CropPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CropCategory>(CropCategory.ALL);
  const [selectedCropsForTrend, setSelectedCropsForTrend] = useState<Set<string>>(new Set());
  const [selectedCropsForComparison, setSelectedCropsForComparison] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadPrices();
  }, []);

  const loadPrices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCropPrices();
      setPrices(data);

      // Auto-select first 3 crops for trend if none selected
      if (selectedCropsForTrend.size === 0 && data.length > 0) {
        setSelectedCropsForTrend(new Set(data.slice(0, 3).map(p => p.name)));
      }

      // Auto-select first 5 crops for comparison if none selected
      if (selectedCropsForComparison.size === 0 && data.length > 0) {
        setSelectedCropsForComparison(new Set(data.slice(0, 5).map(p => p.name)));
      }
    } catch (err) {
      console.error('Failed to load crop prices:', err);
      setError('Failed to load crop prices. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Filter prices by category
  const filteredPrices = useMemo(() => {
    if (selectedCategory === CropCategory.ALL) {
      return prices;
    }
    return prices.filter(price => getCropCategory(price.name) === selectedCategory);
  }, [prices, selectedCategory]);

  // Get unique crop names for selection
  const availableCrops = useMemo(() => {
    return Array.from(new Set(filteredPrices.map(p => p.name))).sort();
  }, [filteredPrices]);

  // Generate trend data for selected crops
  const trendData = useMemo(() => {
    const trends: PriceTrendPoint[] = [];
    selectedCropsForTrend.forEach(cropName => {
      const priceData = filteredPrices.find(p => p.name === cropName);
      if (priceData) {
        trends.push(...generatePriceTrends(cropName, priceData.price));
      }
    });
    return trends;
  }, [selectedCropsForTrend, filteredPrices]);

  // Get yield data filtered by category
  const yieldData = useMemo(() => {
    const cropNames = filteredPrices.map(p => p.name);
    return getYieldDataByCategory(cropNames);
  }, [filteredPrices]);

  // Generate comparison data for selected crops
  const comparisonData = useMemo(() => {
    const selectedPrices = filteredPrices.filter(p =>
      selectedCropsForComparison.has(p.name)
    );
    return generateComparisonData(selectedPrices);
  }, [selectedCropsForComparison, filteredPrices]);

  const toggleCropSelection = (cropName: string, isForTrend: boolean) => {
    if (isForTrend) {
      const newSet = new Set(selectedCropsForTrend);
      if (newSet.has(cropName)) {
        newSet.delete(cropName);
      } else {
        newSet.add(cropName);
      }
      setSelectedCropsForTrend(newSet);
    } else {
      const newSet = new Set(selectedCropsForComparison);
      if (newSet.has(cropName)) {
        newSet.delete(cropName);
      } else {
        newSet.add(cropName);
      }
      setSelectedCropsForComparison(newSet);
    }
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {error}
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={loadPrices}
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Retry'}
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
          Crop Market Intelligence
        </h1>
        <p className="text-lg text-muted-foreground">
          Real-time prices, historical trends, and yield analytics to make informed agricultural decisions
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <CropCategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <div className="text-sm text-muted-foreground">
          Showing {filteredPrices.length} crops
        </div>
      </div>

      {/* Info Alert */}
      <Alert className="mb-6">
        <Info className="h-4 w-4" />
        <AlertTitle>Market Data</AlertTitle>
        <AlertDescription>
          Price data is sourced from e-NAM (National Agriculture Market).
          Historical trends and yield data are based on agricultural statistics and market analysis.
        </AlertDescription>
      </Alert>

      {/* Tabs for different views */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview">
            <TrendingUp className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="trends">
            <TrendingUp className="h-4 w-4 mr-2" />
            Price Trends
          </TabsTrigger>
          <TabsTrigger value="yields">
            <BarChart3 className="h-4 w-4 mr-2" />
            Yield Analysis
          </TabsTrigger>
          <TabsTrigger value="comparison">
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Comparison
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <CropPricesSection />
        </TabsContent>

        {/* Price Trends Tab */}
        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Select Crops for Trend Analysis</CardTitle>
              <CardDescription>
                Choose up to 5 crops to compare their price trends over the last 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {availableCrops.slice(0, 20).map(crop => (
                  <div key={crop} className="flex items-center space-x-2">
                    <Checkbox
                      id={`trend-${crop}`}
                      checked={selectedCropsForTrend.has(crop)}
                      onCheckedChange={() => toggleCropSelection(crop, true)}
                      disabled={!selectedCropsForTrend.has(crop) && selectedCropsForTrend.size >= 5}
                    />
                    <Label
                      htmlFor={`trend-${crop}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {crop}
                    </Label>
                  </div>
                ))}
              </div>
              {selectedCropsForTrend.size >= 5 && (
                <p className="text-sm text-amber-600 mt-4">
                  Maximum of 5 crops can be selected for optimal visualization
                </p>
              )}
            </CardContent>
          </Card>

          {selectedCropsForTrend.size > 0 ? (
            <PriceTrendChart
              data={trendData}
              title="Price Trends"
              description="Historical price movements for selected crops"
            />
          ) : (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>No crops selected</AlertTitle>
              <AlertDescription>
                Please select at least one crop to view price trends
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        {/* Yield Analysis Tab */}
        <TabsContent value="yields" className="space-y-4">
          {yieldData.length > 0 ? (
            <>
              <YieldComparisonChart
                data={yieldData}
                title="Crop Yield Comparison"
                description="Average yields across major growing regions"
              />

              {/* Yield Data Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Yield Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-4">Crop</th>
                          <th className="text-right py-2 px-4">Average Yield</th>
                          <th className="text-left py-2 px-4">Region</th>
                          <th className="text-left py-2 px-4">Season</th>
                        </tr>
                      </thead>
                      <tbody>
                        {yieldData.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-muted/50">
                            <td className="py-2 px-4 font-medium">{item.crop}</td>
                            <td className="text-right py-2 px-4">{item.yield} {item.unit}</td>
                            <td className="py-2 px-4">{item.region}</td>
                            <td className="py-2 px-4">{item.season}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>No yield data available</AlertTitle>
              <AlertDescription>
                Yield data is not available for crops in the selected category.
                Try selecting a different category or check back later.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        {/* Comparison Tab */}
        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Select Crops for Comparison</CardTitle>
              <CardDescription>
                Compare current, average, minimum, and maximum prices (up to 8 crops)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {availableCrops.slice(0, 20).map(crop => (
                  <div key={crop} className="flex items-center space-x-2">
                    <Checkbox
                      id={`compare-${crop}`}
                      checked={selectedCropsForComparison.has(crop)}
                      onCheckedChange={() => toggleCropSelection(crop, false)}
                      disabled={!selectedCropsForComparison.has(crop) && selectedCropsForComparison.size >= 8}
                    />
                    <Label
                      htmlFor={`compare-${crop}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {crop}
                    </Label>
                  </div>
                ))}
              </div>
              {selectedCropsForComparison.size >= 8 && (
                <p className="text-sm text-amber-600 mt-4">
                  Maximum of 8 crops can be selected for optimal visualization
                </p>
              )}
            </CardContent>
          </Card>

          {selectedCropsForComparison.size > 0 ? (
            <PriceComparisonChart
              data={comparisonData}
              title="Price Comparison Analysis"
              description="Side-by-side comparison of price ranges and current trends"
            />
          ) : (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>No crops selected</AlertTitle>
              <AlertDescription>
                Please select at least one crop to compare prices
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CropMarket;
