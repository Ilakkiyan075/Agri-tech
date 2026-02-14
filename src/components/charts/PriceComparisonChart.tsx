import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
import { ArrowUpDown } from "lucide-react";
import { ComparisonData } from "@/lib/data/mockTrendData";

interface PriceComparisonChartProps {
    data: ComparisonData[];
    title?: string;
    description?: string;
}

export function PriceComparisonChart({ data, title, description }: PriceComparisonChartProps) {
    const formatCurrency = (value: number) => {
        return `₹${value.toLocaleString('en-IN')}`;
    };

    // Colors for different price types
    const COLORS = {
        current: '#10b981',
        avg: '#3b82f6',
        min: '#f59e0b',
        max: '#ef4444'
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <ArrowUpDown className="h-5 w-5 text-purple-600" />
                    <CardTitle>{title || "Price Comparison"}</CardTitle>
                </div>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis
                            dataKey="crop"
                            className="text-xs"
                            angle={-45}
                            textAnchor="end"
                            height={80}
                        />
                        <YAxis
                            tickFormatter={(value) => `₹${value}`}
                            className="text-xs"
                        />
                        <Tooltip
                            formatter={(value: number) => formatCurrency(value)}
                            contentStyle={{
                                backgroundColor: 'hsl(var(--background))',
                                border: '1px solid hsl(var(--border))',
                                borderRadius: '6px'
                            }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar dataKey="minPrice" fill={COLORS.min} name="Min Price" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="avgPrice" fill={COLORS.avg} name="Avg Price" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="currentPrice" fill={COLORS.current} name="Current Price" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="maxPrice" fill={COLORS.max} name="Max Price" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {data.map((item, index) => (
                        <div key={index} className="text-center p-3 bg-muted rounded-lg">
                            <p className="font-medium text-sm truncate">{item.crop}</p>
                            <p className={`text-lg font-bold ${item.priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.priceChange >= 0 ? '↑' : '↓'} {Math.abs(item.priceChange)}%
                            </p>
                            <p className="text-xs text-muted-foreground">Price Change</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
