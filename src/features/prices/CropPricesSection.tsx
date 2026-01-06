import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TrendingUp, TrendingDown, Minus, AlertCircle, Loader2, RefreshCw, Search, Filter, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchCropPrices, getMarkets, getCrops, type CropPrice } from "@/lib/api/priceService";

export function CropPricesSection() {
  const [prices, setPrices] = useState<CropPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [marketFilter, setMarketFilter] = useState('');
  const [sortConfig, setSortConfig] = useState<{ 
    key: keyof CropPrice; 
    direction: 'asc' | 'desc' 
  } | null>(null);

  const loadPrices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCropPrices();
      setPrices(data);
    } catch (err) {
      console.error('Failed to load crop prices:', err);
      setError('Failed to load crop prices. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPrices();
  }, []);

  const markets = getMarkets(prices);
  const crops = getCrops(prices);

  const filteredPrices = prices.filter(price => {
    const matchesSearch = price.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         price.market.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMarket = !marketFilter || price.market === marketFilter;
    return matchesSearch && matchesMarket;
  });

  const sortedPrices = [...filteredPrices].sort((a, b) => {
    if (!sortConfig) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key: keyof CropPrice) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-red-500" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-green-500" />;
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const getSortIndicator = (key: keyof CropPrice) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  if (error) {
    return (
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
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <CardTitle>Today's Crop Prices</CardTitle>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search crops or markets..."
                className="pl-8 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <Select value={marketFilter} onValueChange={setMarketFilter}>
              <SelectTrigger className="w-[180px]">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span>{marketFilter || 'All Markets'}</span>
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Markets</SelectItem>
                {markets.map((market) => (
                  <SelectItem key={market} value={market}>
                    {market}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              size="icon" 
              onClick={loadPrices}
              disabled={loading}
              title="Refresh prices"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-hidden">
        <div className="h-full overflow-auto">
          {loading && prices.length === 0 ? (
            <div className="flex items-center justify-center h-32">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <span className="sr-only">Loading prices...</span>
            </div>
          ) : sortedPrices.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
              <p>No prices found</p>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setSearchTerm('');
                  setMarketFilter('');
                }}
                className="mt-2"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader className="sticky top-0 bg-background z-10">
                <TableRow>
                  <TableHead 
                    className="cursor-pointer hover:bg-accent/50"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-1">
                      Crop
                      <span className="text-xs">{getSortIndicator('name')}</span>
                    </div>
                  </TableHead>
                  <TableHead className="text-right">
                    <div 
                      className="flex items-center justify-end gap-1 cursor-pointer hover:bg-accent/50"
                      onClick={() => handleSort('price')}
                    >
                      Price
                      <span className="text-xs">{getSortIndicator('price')}</span>
                    </div>
                  </TableHead>
                  <TableHead className="text-right">
                    <div 
                      className="flex items-center justify-end gap-1 cursor-pointer hover:bg-accent/50"
                      onClick={() => handleSort('change')}
                    >
                      Change
                      <span className="text-xs">{getSortIndicator('change')}</span>
                    </div>
                  </TableHead>
                  <TableHead className="text-right">
                    <div 
                      className="flex items-center justify-end gap-1 cursor-pointer hover:bg-accent/50"
                      onClick={() => handleSort('market')}
                    >
                      Market
                      <span className="text-xs">{getSortIndicator('market')}</span>
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedPrices.map((price) => (
                  <TableRow key={price.id} className="hover:bg-accent/50">
                    <TableCell className="font-medium">{price.name}</TableCell>
                    <TableCell className="text-right">
                      <div className="font-medium">
                        {formatCurrency(price.price)}
                        <span className="text-xs text-muted-foreground ml-1">/{price.unit}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {getTrendIcon(price.change)}
                        <span className={price.change > 0 ? 'text-red-500' : price.change < 0 ? 'text-green-500' : 'text-gray-500'}>
                          {Math.abs(price.change)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {price.market}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableCaption className="text-xs text-muted-foreground text-left sticky bottom-0 bg-background border-t">
                <div className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span>
                    Showing {sortedPrices.length} of {prices.length} prices
                    {marketFilter && ` in ${marketFilter}`}
                  </span>
                  <div className="flex items-center gap-2">
                    <span>Last updated: {new Date(prices[0]?.lastUpdated || new Date()).toLocaleString('en-IN')}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-6 text-xs"
                      onClick={loadPrices}
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 className="h-3 w-3 animate-spin mr-1" />
                      ) : (
                        <RefreshCw className="h-3 w-3 mr-1" />
                      )}
                      Refresh
                    </Button>
                  </div>
                </div>
              </TableCaption>
            </Table>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
