import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { BarChart3 } from "lucide-react";
import { YieldData } from "@/lib/data/mockTrendData";

interface YieldComparisonChartProps {
    data: YieldData[];
    title?: string;
    description?: string;
}

export function YieldComparisonChart({ data, title, description }: YieldComparisonChartProps) {
    // Transform data for Recharts
    const chartData = data.map(item => ({
        crop: item.crop,
        yield: item.yield,
        region: item.region,
        season: item.season
    }));

    // Sort by yield descending
    chartData.sort((a, b) => b.yield - a.yield);

    // Take top 10 for better visualization
    const displayData = chartData.slice(0, 10);

    const formatYield = (value: number) => {
        return `${value} q/ha`;
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    <CardTitle>{title || "Yield Comparison"}</CardTitle>
                </div>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={displayData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis
                            dataKey="crop"
                            className="text-xs"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                        />
                        <YAxis
                            tickFormatter={(value) => `${value}`}
                            label={{ value: 'Quintals/Hectare', angle: -90, position: 'insideLeft' }}
                            className="text-xs"
                        />
                        <Tooltip
                            formatter={(value: number, _name: string, props: { payload: { region: string; season: string } }) => [
                                formatYield(value),
                                `${props.payload.region} - ${props.payload.season}`
                            ]}
                            labelFormatter={(label) => `Crop: ${label}`}
                            contentStyle={{
                                backgroundColor: 'hsl(var(--background))',
                                border: '1px solid hsl(var(--border))',
                                borderRadius: '6px'
                            }}
                        />
                        <Legend />
                        <Bar
                            dataKey="yield"
                            fill="#3b82f6"
                            name="Average Yield (q/ha)"
                            radius={[8, 8, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-4 text-center">
                    Average crop yields across different regions (quintals per hectare)
                </p>
            </CardContent>
        </Card>
    );
}
