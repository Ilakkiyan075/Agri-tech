import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";
import { PriceTrendPoint } from "@/lib/data/mockTrendData";

interface PriceTrendChartProps {
    data: PriceTrendPoint[];
    title?: string;
    description?: string;
}

export function PriceTrendChart({ data, title, description }: PriceTrendChartProps) {
    // Group data by crop for multi-line chart
    const cropColors: Record<string, string> = {
        default: "#10b981"
    };

    const colors = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
    const uniqueCrops = Array.from(new Set(data.map(d => d.crop)));

    uniqueCrops.forEach((crop, index) => {
        cropColors[crop] = colors[index % colors.length];
    });

    // Transform data for Recharts
    const chartData: Record<string, string | number>[] = [];
    const dateMap = new Map<string, Record<string, string | number>>();

    data.forEach(point => {
        if (!dateMap.has(point.date)) {
            dateMap.set(point.date, { date: point.date });
        }
        const entry = dateMap.get(point.date)!;
        entry[point.crop] = point.price;
    });

    dateMap.forEach(value => chartData.push(value));

    // Sort by date
    chartData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Format date for display
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    };

    const formatCurrency = (value: number) => {
        return `₹${value.toLocaleString('en-IN')}`;
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <CardTitle>{title || "Price Trends"}</CardTitle>
                </div>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            className="text-xs"
                        />
                        <YAxis
                            tickFormatter={(value) => `₹${value}`}
                            className="text-xs"
                        />
                        <Tooltip
                            formatter={(value: number) => formatCurrency(value)}
                            labelFormatter={(label) => {
                                const date = new Date(label);
                                return date.toLocaleDateString('en-IN', {
                                    month: 'long',
                                    year: 'numeric',
                                    day: 'numeric'
                                });
                            }}
                            contentStyle={{
                                backgroundColor: 'hsl(var(--background))',
                                border: '1px solid hsl(var(--border))',
                                borderRadius: '6px'
                            }}
                        />
                        <Legend />
                        {uniqueCrops.map(crop => (
                            <Line
                                key={crop}
                                type="monotone"
                                dataKey={crop}
                                stroke={cropColors[crop]}
                                strokeWidth={2}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                                name={crop}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-4 text-center">
                    Historical price data shown for the last 6 months
                </p>
            </CardContent>
        </Card>
    );
}
